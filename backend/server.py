from dotenv import load_dotenv
load_dotenv()

import os
import uuid
import logging
from datetime import datetime, timezone
from typing import List, Optional

from fastapi import FastAPI, APIRouter, HTTPException, Request, Response, Depends, UploadFile, File, Header, Query
from fastapi.responses import Response as FastApiResponse
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, Field, EmailStr

from auth_utils import (
    hash_password, verify_password, create_access_token, create_refresh_token,
    decode_token, set_auth_cookies, clear_auth_cookies, extract_token,
    require_role, ROLES,
)
from storage_utils import init_storage, put_object, get_object
from seed_data import seed_all

# Logging
logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(name)s - %(levelname)s - %(message)s")
logger = logging.getLogger(__name__)

# MongoDB
client = AsyncIOMotorClient(os.environ["MONGO_URL"])
db = client[os.environ["DB_NAME"]]

APP_NAME = os.environ.get("APP_NAME", "fraternitemedia")

app = FastAPI(title="FraternitéMédia API")
api = APIRouter(prefix="/api")


# =========================
# Models
# =========================
def _now() -> str:
    return datetime.now(timezone.utc).isoformat()


class UserPublic(BaseModel):
    id: str
    email: EmailStr
    name: str
    role: str
    created_at: str


class LoginIn(BaseModel):
    email: EmailStr
    password: str


class RegisterIn(BaseModel):
    email: EmailStr
    password: str
    name: str


class UserCreateIn(BaseModel):
    email: EmailStr
    password: str
    name: str
    role: str = "reader"


class UserUpdateIn(BaseModel):
    name: Optional[str] = None
    role: Optional[str] = None
    password: Optional[str] = None


class CategoryIn(BaseModel):
    slug: str
    name: str
    description: Optional[str] = ""


class ArticleIn(BaseModel):
    title: str
    category_slug: str
    excerpt: str
    body: str
    image: Optional[str] = ""
    author: Optional[str] = "Rédaction"
    tag: Optional[str] = None
    tag_color: Optional[str] = None
    featured: bool = False
    published: bool = True
    read_time: Optional[str] = "5 min"


class ProgramIn(BaseModel):
    title: str
    type: str  # 'radio' or 'tv'
    description: str
    time_start: str
    time_end: str
    host: Optional[str] = ""
    image: Optional[str] = ""
    is_live: bool = False


class VideoIn(BaseModel):
    title: str
    duration: str
    views: int = 0
    thumbnail: str
    category: str
    video_url: str


# =========================
# Auth dependency
# =========================
async def current_user(request: Request) -> dict:
    token = extract_token(request)
    if not token:
        raise HTTPException(status_code=401, detail="Non authentifié")
    try:
        payload = decode_token(token)
        if payload.get("type") != "access":
            raise HTTPException(status_code=401, detail="Type de token invalide")
        user = await db.users.find_one({"id": payload["sub"]}, {"_id": 0, "password_hash": 0})
        if not user:
            raise HTTPException(status_code=401, detail="Utilisateur introuvable")
        return user
    except HTTPException:
        raise
    except Exception:
        raise HTTPException(status_code=401, detail="Token invalide")


def admin_required(user: dict = Depends(current_user)):
    require_role(user, "admin")
    return user


def editor_required(user: dict = Depends(current_user)):
    require_role(user, "editor")
    return user


# =========================
# Health
# =========================
@api.get("/")
async def root():
    return {"message": "FraternitéMédia API", "status": "ok"}


@api.get("/health")
async def health():
    return {"status": "healthy", "time": _now()}


# =========================
# Auth routes
# =========================
@api.post("/auth/register")
async def register(payload: RegisterIn, response: Response):
    email = payload.email.lower().strip()
    existing = await db.users.find_one({"email": email})
    if existing:
        raise HTTPException(status_code=400, detail="Email déjà utilisé")
    user_id = str(uuid.uuid4())
    user_doc = {
        "id": user_id,
        "email": email,
        "password_hash": hash_password(payload.password),
        "name": payload.name,
        "role": "reader",
        "created_at": _now(),
    }
    await db.users.insert_one(user_doc)
    access = create_access_token(user_id, email, "reader")
    refresh = create_refresh_token(user_id)
    set_auth_cookies(response, access, refresh)
    user_doc.pop("password_hash", None)
    user_doc.pop("_id", None)
    return user_doc


@api.post("/auth/login")
async def login(payload: LoginIn, response: Response, request: Request):
    email = payload.email.lower().strip()
    identifier = email  # email-only key, resilient behind proxy
    ip = request.headers.get("x-forwarded-for", "").split(",")[0].strip() or (request.client.host if request.client else "unknown")
    user_agent = request.headers.get("user-agent", "")[:200]

    # Brute force check
    attempt = await db.login_attempts.find_one({"identifier": identifier})
    if attempt and attempt.get("count", 0) >= 5:
        locked_until = attempt.get("locked_until")
        if locked_until and isinstance(locked_until, str) and locked_until > _now():
            await db.login_logs.insert_one({
                "id": str(uuid.uuid4()),
                "email": email,
                "ip": ip,
                "user_agent": user_agent,
                "success": False,
                "reason": "locked",
                "created_at": _now(),
            })
            raise HTTPException(status_code=429, detail="Trop de tentatives. Réessayez plus tard.")

    user = await db.users.find_one({"email": email})
    if not user or not verify_password(payload.password, user["password_hash"]):
        from datetime import timedelta as _td
        lock_iso = (datetime.now(timezone.utc) + _td(seconds=900)).isoformat()
        await db.login_attempts.update_one(
            {"identifier": identifier},
            {"$inc": {"count": 1}, "$set": {"locked_until": lock_iso}},
            upsert=True,
        )
        await db.login_logs.insert_one({
            "id": str(uuid.uuid4()),
            "email": email,
            "ip": ip,
            "user_agent": user_agent,
            "success": False,
            "reason": "bad_credentials",
            "created_at": _now(),
        })
        raise HTTPException(status_code=401, detail="Email ou mot de passe incorrect")

    await db.login_attempts.delete_one({"identifier": identifier})
    await db.login_logs.insert_one({
        "id": str(uuid.uuid4()),
        "email": email,
        "ip": ip,
        "user_agent": user_agent,
        "success": True,
        "reason": "ok",
        "created_at": _now(),
    })
    access = create_access_token(user["id"], user["email"], user["role"])
    refresh = create_refresh_token(user["id"])
    set_auth_cookies(response, access, refresh)
    return {
        "id": user["id"],
        "email": user["email"],
        "name": user["name"],
        "role": user["role"],
        "created_at": user["created_at"],
        "access_token": access,
    }


@api.post("/auth/logout")
async def logout(response: Response):
    clear_auth_cookies(response)
    return {"ok": True}


@api.get("/auth/me")
async def me(user: dict = Depends(current_user)):
    return user


# =========================
# Public: Categories
# =========================
@api.get("/categories")
async def list_categories():
    items = await db.categories.find({}, {"_id": 0}).to_list(100)
    return items


@api.post("/categories")
async def create_category(payload: CategoryIn, _: dict = Depends(admin_required)):
    existing = await db.categories.find_one({"slug": payload.slug})
    if existing:
        raise HTTPException(status_code=400, detail="Slug déjà utilisé")
    doc = {"id": str(uuid.uuid4()), **payload.model_dump(), "created_at": _now()}
    await db.categories.insert_one(doc)
    doc.pop("_id", None)
    return doc


# =========================
# Public: Articles
# =========================
@api.get("/articles")
async def list_articles(category: Optional[str] = None, featured: Optional[bool] = None, limit: int = 50, q: Optional[str] = None):
    query = {"published": True}
    if category:
        query["category_slug"] = category
    if featured is not None:
        query["featured"] = featured
    if q:
        query["$or"] = [
            {"title": {"$regex": q, "$options": "i"}},
            {"excerpt": {"$regex": q, "$options": "i"}},
        ]
    items = await db.articles.find(query, {"_id": 0}).sort("created_at", -1).to_list(limit)
    return items


@api.get("/articles/{article_id}")
async def get_article(article_id: str):
    art = await db.articles.find_one({"id": article_id, "published": True}, {"_id": 0})
    if not art:
        raise HTTPException(status_code=404, detail="Article introuvable")
    await db.articles.update_one({"id": article_id}, {"$inc": {"views": 1}})
    return art


@api.post("/articles")
async def create_article(payload: ArticleIn, user: dict = Depends(editor_required)):
    doc = {
        "id": str(uuid.uuid4()),
        **payload.model_dump(),
        "slug": payload.title.lower().replace(" ", "-")[:60],
        "views": 0,
        "author": payload.author or user["name"],
        "created_at": _now(),
        "updated_at": _now(),
    }
    await db.articles.insert_one(doc)
    doc.pop("_id", None)
    return doc


@api.put("/articles/{article_id}")
async def update_article(article_id: str, payload: ArticleIn, _: dict = Depends(editor_required)):
    update = payload.model_dump()
    update["updated_at"] = _now()
    result = await db.articles.update_one({"id": article_id}, {"$set": update})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Article introuvable")
    art = await db.articles.find_one({"id": article_id}, {"_id": 0})
    return art


@api.delete("/articles/{article_id}")
async def delete_article(article_id: str, _: dict = Depends(editor_required)):
    result = await db.articles.delete_one({"id": article_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Article introuvable")
    return {"ok": True}


@api.get("/admin/articles")
async def admin_list_articles(_: dict = Depends(editor_required), limit: int = 200):
    items = await db.articles.find({}, {"_id": 0}).sort("created_at", -1).to_list(limit)
    return items


# =========================
# Public: Programs
# =========================
@api.get("/programs")
async def list_programs(type_: Optional[str] = Query(None, alias="type")):
    query = {}
    if type_:
        query["type"] = type_
    items = await db.programs.find(query, {"_id": 0}).to_list(100)
    items.sort(key=lambda p: p.get("time_start", ""))
    return items


@api.post("/programs")
async def create_program(payload: ProgramIn, _: dict = Depends(editor_required)):
    doc = {"id": str(uuid.uuid4()), **payload.model_dump(), "created_at": _now()}
    await db.programs.insert_one(doc)
    doc.pop("_id", None)
    return doc


@api.put("/programs/{program_id}")
async def update_program(program_id: str, payload: ProgramIn, _: dict = Depends(editor_required)):
    result = await db.programs.update_one({"id": program_id}, {"$set": payload.model_dump()})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Programme introuvable")
    return await db.programs.find_one({"id": program_id}, {"_id": 0})


@api.delete("/programs/{program_id}")
async def delete_program(program_id: str, _: dict = Depends(editor_required)):
    result = await db.programs.delete_one({"id": program_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Programme introuvable")
    return {"ok": True}


# =========================
# Public: Videos
# =========================
@api.get("/videos")
async def list_videos(category: Optional[str] = None, limit: int = 50):
    query = {}
    if category:
        query["category"] = category
    items = await db.videos.find(query, {"_id": 0}).sort("created_at", -1).to_list(limit)
    return items


@api.get("/videos/{video_id}")
async def get_video(video_id: str):
    v = await db.videos.find_one({"id": video_id}, {"_id": 0})
    if not v:
        raise HTTPException(status_code=404, detail="Vidéo introuvable")
    return v


@api.post("/videos")
async def create_video(payload: VideoIn, _: dict = Depends(editor_required)):
    doc = {"id": str(uuid.uuid4()), **payload.model_dump(), "created_at": _now()}
    await db.videos.insert_one(doc)
    doc.pop("_id", None)
    return doc


@api.delete("/videos/{video_id}")
async def delete_video(video_id: str, _: dict = Depends(editor_required)):
    result = await db.videos.delete_one({"id": video_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Vidéo introuvable")
    return {"ok": True}


# =========================
# Live streams config
# =========================
@api.get("/streams")
async def get_streams():
    config = await db.config.find_one({"key": "streams"}, {"_id": 0})
    if not config:
        return {
            "radio": {
                "url": "https://stream.zeno.fm/z951m76tyc9uv",
                "name": "Radio Fraternité FM Mamou",
                "frequency": "94.9 MHz",
                "current_show": "Le Grand Journal",
                "host": "Rédaction",
            },
            "tv": {
                "url": "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8",
                "name": "Fraternité FM Live",
                "current_show": "Direct studio",
                "is_live": True,
            },
        }
    return config["value"]


@api.get("/team")
async def get_team():
    return [
        {"id": "pdg", "name": "M. Sidi Diallo", "role": "Président Directeur Général", "bio": "Président fondateur de Radio Fraternité FM Mamou.", "image": "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&h=600&fit=crop"},
        {"id": "dg", "name": "M. Sadou Diallo", "role": "Directeur Général", "bio": "Pilote la stratégie éditoriale et le développement de la station.", "image": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop"},
        {"id": "redac", "name": "M. Lougmane Diallo", "role": "Rédacteur en Chef", "bio": "Responsable de l'information et de la ligne éditoriale.", "image": "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&h=600&fit=crop"},
        {"id": "tech", "name": "Mme Fatoumata Binta Keita", "role": "Responsable Technique", "bio": "Supervise l'antenne, le streaming et l'infrastructure technique.", "image": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=600&fit=crop"},
    ]


@api.get("/station")
async def get_station():
    return {
        "name": "Radio Fraternité FM Mamou",
        "short_name": "Fraternité FM",
        "frequency": "94.9 MHz",
        "city": "Mamou",
        "country": "Guinée",
        "type": "Radio communautaire",
        "about": "Radio Fraternité FM Mamou est une radio communautaire émettant sur 94.9 MHz depuis Mamou en Guinée. Nous informons, éduquons et divertissons nos auditeurs dans le respect des valeurs de fraternité et de cohésion sociale.",
        "phones": ["+224 629 020 259", "+224 610 532 824"],
        "whatsapp": ["+224 629 020 259", "+224 610 532 824"],
        "email": "contact@fraternitefm-mamou.com",
        "address": "Mamou, République de Guinée",
        "social": {
            "facebook": "https://facebook.com/",
            "youtube": "https://youtube.com/",
            "whatsapp": "https://wa.me/224629020259",
        },
        "streaming": {
            "zeno": "https://stream.zeno.fm/z951m76tyc9uv",
        },
    }


# =========================
# Admin: Users
# =========================
@api.get("/users")
async def list_users(_: dict = Depends(admin_required)):
    users = await db.users.find({}, {"_id": 0, "password_hash": 0}).to_list(200)
    return users


@api.post("/users")
async def create_user(payload: UserCreateIn, _: dict = Depends(admin_required)):
    if payload.role not in ROLES:
        raise HTTPException(status_code=400, detail="Rôle invalide")
    email = payload.email.lower().strip()
    existing = await db.users.find_one({"email": email})
    if existing:
        raise HTTPException(status_code=400, detail="Email déjà utilisé")
    doc = {
        "id": str(uuid.uuid4()),
        "email": email,
        "password_hash": hash_password(payload.password),
        "name": payload.name,
        "role": payload.role,
        "created_at": _now(),
    }
    await db.users.insert_one(doc)
    doc.pop("password_hash", None)
    doc.pop("_id", None)
    return doc


@api.put("/users/{user_id}")
async def update_user(user_id: str, payload: UserUpdateIn, _: dict = Depends(admin_required)):
    update = {}
    if payload.name:
        update["name"] = payload.name
    if payload.role:
        if payload.role not in ROLES:
            raise HTTPException(status_code=400, detail="Rôle invalide")
        update["role"] = payload.role
    if payload.password:
        update["password_hash"] = hash_password(payload.password)
    if not update:
        raise HTTPException(status_code=400, detail="Rien à mettre à jour")
    result = await db.users.update_one({"id": user_id}, {"$set": update})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Utilisateur introuvable")
    return await db.users.find_one({"id": user_id}, {"_id": 0, "password_hash": 0})


@api.delete("/users/{user_id}")
async def delete_user(user_id: str, admin: dict = Depends(admin_required)):
    if user_id == admin["id"]:
        raise HTTPException(status_code=400, detail="Impossible de se supprimer soi-même")
    result = await db.users.delete_one({"id": user_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Utilisateur introuvable")
    return {"ok": True}


# =========================
# Media uploads (object storage)
# =========================
@api.post("/uploads")
async def upload_file(file: UploadFile = File(...), user: dict = Depends(editor_required)):
    ext = file.filename.split(".")[-1].lower() if "." in (file.filename or "") else "bin"
    file_id = str(uuid.uuid4())
    path = f"{APP_NAME}/uploads/{user['id']}/{file_id}.{ext}"
    data = await file.read()
    if len(data) > 50 * 1024 * 1024:
        raise HTTPException(status_code=413, detail="Fichier trop volumineux (max 50MB)")
    try:
        result = put_object(path, data, file.content_type or "application/octet-stream")
    except Exception as e:
        logger.error(f"Upload failed: {e}")
        raise HTTPException(status_code=500, detail="Échec de l'upload")
    record = {
        "id": file_id,
        "storage_path": result["path"],
        "original_filename": file.filename,
        "content_type": file.content_type,
        "size": result.get("size", len(data)),
        "uploaded_by": user["id"],
        "is_deleted": False,
        "created_at": _now(),
    }
    await db.files.insert_one(record)
    record.pop("_id", None)
    record["url"] = f"/api/files/{file_id}"
    return record


@api.get("/files/{file_id}")
async def download_file(file_id: str):
    record = await db.files.find_one({"id": file_id, "is_deleted": False}, {"_id": 0})
    if not record:
        raise HTTPException(status_code=404, detail="Fichier introuvable")
    try:
        data, ct = get_object(record["storage_path"])
    except Exception as e:
        logger.error(f"Download failed: {e}")
        raise HTTPException(status_code=500, detail="Échec du téléchargement")
    return FastApiResponse(content=data, media_type=record.get("content_type") or ct)


@api.get("/files")
async def list_files(_: dict = Depends(editor_required)):
    items = await db.files.find({"is_deleted": False}, {"_id": 0}).sort("created_at", -1).to_list(500)
    for f in items:
        f["url"] = f"/api/files/{f['id']}"
    return items


@api.delete("/files/{file_id}")
async def delete_file(file_id: str, _: dict = Depends(editor_required)):
    result = await db.files.update_one({"id": file_id}, {"$set": {"is_deleted": True}})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Fichier introuvable")
    return {"ok": True}


# =========================
# Admin stats
# =========================
@api.get("/admin/stats")
async def admin_stats(_: dict = Depends(editor_required)):
    return {
        "articles": await db.articles.count_documents({}),
        "published": await db.articles.count_documents({"published": True}),
        "users": await db.users.count_documents({}),
        "programs": await db.programs.count_documents({}),
        "videos": await db.videos.count_documents({}),
        "files": await db.files.count_documents({"is_deleted": False}),
    }


# =========================
# AI assist (Emergent LLM)
# =========================
class AiAssistIn(BaseModel):
    prompt: str


class AiSummarizeIn(BaseModel):
    body: str


@api.post("/ai/assist")
async def ai_assist(payload: AiAssistIn, _: dict = Depends(editor_required)):
    from ai_utils import generate_article_draft
    try:
        text = await generate_article_draft(payload.prompt)
        return {"draft": text}
    except Exception as e:
        logger.error(f"AI assist failed: {e}")
        raise HTTPException(status_code=500, detail="Génération IA indisponible")


@api.post("/ai/summarize")
async def ai_summarize(payload: AiSummarizeIn, _: dict = Depends(editor_required)):
    from ai_utils import summarize_article
    try:
        return {"summary": await summarize_article(payload.body)}
    except Exception as e:
        logger.error(f"AI summarize failed: {e}")
        raise HTTPException(status_code=500, detail="Résumé IA indisponible")


# =========================
# Comments (on articles)
# =========================
class CommentIn(BaseModel):
    author: str
    content: str


@api.get("/articles/{article_id}/comments")
async def list_comments(article_id: str):
    items = await db.comments.find(
        {"article_id": article_id, "approved": True}, {"_id": 0}
    ).sort("created_at", -1).to_list(500)
    return items


@api.post("/articles/{article_id}/comments")
async def create_comment(article_id: str, payload: CommentIn):
    art = await db.articles.find_one({"id": article_id}, {"_id": 0, "id": 1})
    if not art:
        raise HTTPException(status_code=404, detail="Article introuvable")
    doc = {
        "id": str(uuid.uuid4()),
        "article_id": article_id,
        "author": payload.author[:80],
        "content": payload.content[:2000],
        "approved": True,
        "created_at": _now(),
    }
    await db.comments.insert_one(doc)
    doc.pop("_id", None)
    return doc


@api.get("/admin/comments")
async def admin_list_comments(_: dict = Depends(editor_required)):
    items = await db.comments.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    return items


@api.delete("/comments/{comment_id}")
async def delete_comment(comment_id: str, _: dict = Depends(editor_required)):
    result = await db.comments.delete_one({"id": comment_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Introuvable")
    return {"ok": True}


# =========================
# Newsletter
# =========================
class NewsletterIn(BaseModel):
    email: EmailStr


@api.post("/newsletter")
async def newsletter_subscribe(payload: NewsletterIn):
    email = payload.email.lower().strip()
    existing = await db.newsletter.find_one({"email": email})
    if existing:
        return {"ok": True, "already": True}
    await db.newsletter.insert_one({
        "id": str(uuid.uuid4()),
        "email": email,
        "created_at": _now(),
    })
    return {"ok": True}


@api.get("/admin/newsletter")
async def admin_list_newsletter(_: dict = Depends(admin_required)):
    items = await db.newsletter.find({}, {"_id": 0}).sort("created_at", -1).to_list(5000)
    return items


# =========================
# Listener messages
# =========================
class MessageIn(BaseModel):
    name: str
    email: Optional[str] = None
    phone: Optional[str] = None
    subject: str
    content: str


@api.post("/messages")
async def create_message(payload: MessageIn):
    doc = {
        "id": str(uuid.uuid4()),
        **payload.model_dump(),
        "read": False,
        "created_at": _now(),
    }
    await db.messages.insert_one(doc)
    doc.pop("_id", None)
    return {"ok": True, "id": doc["id"]}


@api.get("/admin/messages")
async def admin_list_messages(_: dict = Depends(editor_required)):
    items = await db.messages.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    return items


@api.put("/admin/messages/{mid}/read")
async def mark_message_read(mid: str, _: dict = Depends(editor_required)):
    await db.messages.update_one({"id": mid}, {"$set": {"read": True}})
    return {"ok": True}


@api.delete("/admin/messages/{mid}")
async def delete_message(mid: str, _: dict = Depends(editor_required)):
    await db.messages.delete_one({"id": mid})
    return {"ok": True}


# =========================
# Breaking news banner (config)
# =========================
class BreakingIn(BaseModel):
    active: bool
    text: Optional[str] = ""
    link: Optional[str] = ""


@api.get("/breaking")
async def get_breaking():
    doc = await db.config.find_one({"key": "breaking"}, {"_id": 0})
    if not doc:
        return {"active": False, "text": "", "link": ""}
    return doc.get("value", {"active": False, "text": "", "link": ""})


@api.put("/breaking")
async def set_breaking(payload: BreakingIn, _: dict = Depends(editor_required)):
    await db.config.update_one(
        {"key": "breaking"},
        {"$set": {"key": "breaking", "value": payload.model_dump()}},
        upsert=True,
    )
    return payload.model_dump()


# =========================
# Stripe donations (diaspora)
# =========================
class DonationIn(BaseModel):
    amount_eur: float
    name: Optional[str] = "Donateur anonyme"


@api.post("/donations/stripe/checkout")
async def stripe_checkout(payload: DonationIn, request: Request):
    import stripe as stripe_lib
    stripe_lib.api_key = os.environ.get("STRIPE_API_KEY", "")
    if not stripe_lib.api_key:
        raise HTTPException(status_code=500, detail="Stripe non configuré")
    if payload.amount_eur < 1:
        raise HTTPException(status_code=400, detail="Montant minimum 1 €")
    frontend = os.environ.get("FRONTEND_URL", "http://localhost:3000")
    try:
        session = stripe_lib.checkout.Session.create(
            mode="payment",
            line_items=[{
                "price_data": {
                    "currency": "eur",
                    "product_data": {"name": "Don à Radio Fraternité FM Mamou"},
                    "unit_amount": int(payload.amount_eur * 100),
                },
                "quantity": 1,
            }],
            success_url=f"{frontend}/dons?success=1",
            cancel_url=f"{frontend}/dons?canceled=1",
            metadata={"donor_name": payload.name or ""},
        )
        await db.donations.insert_one({
            "id": str(uuid.uuid4()),
            "stripe_session_id": session.id,
            "amount_eur": payload.amount_eur,
            "name": payload.name,
            "status": "pending",
            "created_at": _now(),
        })
        return {"url": session.url, "session_id": session.id}
    except Exception as e:
        logger.error(f"Stripe checkout failed: {e}")
        raise HTTPException(status_code=500, detail=f"Erreur Stripe: {str(e)[:120]}")


@api.get("/admin/donations")
async def admin_list_donations(_: dict = Depends(admin_required)):
    items = await db.donations.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    return items


# =========================
# RSS feed
# =========================
@api.get("/rss")
async def rss_feed():
    articles = await db.articles.find(
        {"published": True}, {"_id": 0}
    ).sort("created_at", -1).to_list(50)
    frontend = os.environ.get("FRONTEND_URL", "")
    items_xml = ""
    for a in articles:
        link = f"{frontend}/article/{a['id']}"
        items_xml += f"""
    <item>
      <title><![CDATA[{a['title']}]]></title>
      <link>{link}</link>
      <guid>{a['id']}</guid>
      <description><![CDATA[{a.get('excerpt','')}]]></description>
      <pubDate>{a.get('created_at','')}</pubDate>
      <category>{a.get('category_slug','')}</category>
    </item>"""
    xml = f"""<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
  <channel>
    <title>Radio Fraternité FM Mamou</title>
    <link>{frontend}</link>
    <description>Actualités de Mamou et Moyenne-Guinée, diffusées sur 94.9 MHz.</description>
    <language>fr</language>{items_xml}
  </channel>
</rss>"""
    return FastApiResponse(content=xml, media_type="application/rss+xml")


# =========================
# Enhanced admin stats
# =========================
# =========================
# Admin: login logs & detailed stats
# =========================
@api.get("/admin/login-logs")
async def admin_login_logs(limit: int = 100, _: dict = Depends(admin_required)):
    items = await db.login_logs.find({}, {"_id": 0}).sort("created_at", -1).to_list(limit)
    return items


@api.get("/admin/stats/detailed")
async def admin_stats_detailed(_: dict = Depends(editor_required)):
    total_views = 0
    top_articles = []
    arts = await db.articles.find({"published": True}, {"_id": 0, "id": 1, "title": 1, "views": 1, "category_slug": 1}).sort("views", -1).to_list(10)
    top_articles = arts
    for a in arts:
        total_views += a.get("views", 0)
    # category counts
    by_cat = {}
    all_arts = await db.articles.find({}, {"_id": 0, "category_slug": 1, "views": 1}).to_list(5000)
    for a in all_arts:
        c = a.get("category_slug", "autre")
        by_cat.setdefault(c, {"count": 0, "views": 0})
        by_cat[c]["count"] += 1
        by_cat[c]["views"] += a.get("views", 0)
    return {
        "top_articles": top_articles,
        "total_views": sum(a.get("views", 0) for a in all_arts),
        "by_category": [{"slug": k, **v} for k, v in by_cat.items()],
        "newsletter_subs": await db.newsletter.count_documents({}),
        "unread_messages": await db.messages.count_documents({"read": False}),
        "comments": await db.comments.count_documents({}),
    }


# =========================
# Wiring
# =========================
app.include_router(api)

frontend_url = os.environ.get("FRONTEND_URL", "")
allow_origins = [frontend_url] if frontend_url else ["*"]
# Allow both with and without trailing slash, plus localhost for dev
if frontend_url:
    allow_origins.extend(["http://localhost:3000", "http://127.0.0.1:3000"])

app.add_middleware(
    CORSMiddleware,
    allow_origins=allow_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
async def on_startup():
    # Indexes
    try:
        await db.users.create_index("email", unique=True)
        await db.users.create_index("id", unique=True)
        await db.articles.create_index("id", unique=True)
        await db.articles.create_index("category_slug")
        await db.categories.create_index("slug", unique=True)
        await db.programs.create_index("id", unique=True)
        await db.videos.create_index("id", unique=True)
        await db.files.create_index("id", unique=True)
        await db.login_attempts.create_index("identifier", unique=True)
    except Exception as e:
        logger.warning(f"Index creation: {e}")
    # Seed
    try:
        await seed_all(db)
        logger.info("Seed complete")
    except Exception as e:
        logger.error(f"Seed failed: {e}")
    # Storage
    try:
        init_storage()
    except Exception as e:
        logger.warning(f"Storage init: {e}")


@app.on_event("shutdown")
async def on_shutdown():
    client.close()
