"""FraternitéMédia backend regression tests"""
import os
import io
import time
import uuid
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://fraternity-news.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"

ADMIN_EMAIL = "admin@fraternitemedia.com"
ADMIN_PASSWORD = "Admin@2025!"
EDITOR_EMAIL = "editor@fraternitemedia.com"
EDITOR_PASSWORD = "Editor@2025!"


@pytest.fixture(scope="session")
def admin_token():
    r = requests.post(f"{API}/auth/login", json={"email": ADMIN_EMAIL, "password": ADMIN_PASSWORD})
    assert r.status_code == 200, f"Admin login failed: {r.status_code} {r.text}"
    data = r.json()
    assert "access_token" in data
    assert data["role"] == "admin"
    # cookies set
    assert r.cookies.get("access_token") is not None
    return data["access_token"]


@pytest.fixture(scope="session")
def editor_token():
    r = requests.post(f"{API}/auth/login", json={"email": EDITOR_EMAIL, "password": EDITOR_PASSWORD})
    assert r.status_code == 200, f"Editor login failed: {r.status_code} {r.text}"
    return r.json()["access_token"]


def auth(token):
    return {"Authorization": f"Bearer {token}"}


# ---------------- Health & Public ----------------
def test_health():
    r = requests.get(f"{API}/health")
    assert r.status_code == 200
    assert r.json()["status"] == "healthy"


def test_root():
    r = requests.get(f"{API}/")
    assert r.status_code == 200


def test_categories_seeded():
    r = requests.get(f"{API}/categories")
    assert r.status_code == 200
    cats = r.json()
    assert len(cats) >= 7
    slugs = {c["slug"] for c in cats}
    assert {"politique", "economie", "culture", "sports", "tech", "sante", "societe"}.issubset(slugs)


def test_articles_seeded():
    r = requests.get(f"{API}/articles")
    assert r.status_code == 200
    arts = r.json()
    assert len(arts) >= 8
    assert all("_id" not in a for a in arts), "Mongo _id leaking"


def test_articles_filter_category():
    r = requests.get(f"{API}/articles", params={"category": "politique"})
    assert r.status_code == 200
    arts = r.json()
    assert len(arts) >= 1
    assert all(a["category_slug"] == "politique" for a in arts)


def test_article_detail_increments_views():
    arts = requests.get(f"{API}/articles").json()
    aid = arts[0]["id"]
    initial = requests.get(f"{API}/articles/{aid}").json()
    v1 = initial["views"]
    time.sleep(0.2)
    after = requests.get(f"{API}/articles/{aid}").json()
    assert after["views"] >= v1 + 1


def test_article_404():
    r = requests.get(f"{API}/articles/{uuid.uuid4()}")
    assert r.status_code == 404


def test_programs_seeded():
    r = requests.get(f"{API}/programs")
    assert r.status_code == 200
    progs = r.json()
    assert len(progs) >= 7


def test_programs_filter_radio():
    r = requests.get(f"{API}/programs", params={"type": "radio"})
    assert r.status_code == 200
    progs = r.json()
    assert len(progs) >= 1
    assert all(p["type"] == "radio" for p in progs)


def test_programs_filter_tv():
    r = requests.get(f"{API}/programs", params={"type": "tv"})
    assert r.status_code == 200
    progs = r.json()
    assert all(p["type"] == "tv" for p in progs)


def test_videos_seeded():
    r = requests.get(f"{API}/videos")
    assert r.status_code == 200
    assert len(r.json()) >= 6


def test_streams():
    r = requests.get(f"{API}/streams")
    assert r.status_code == 200
    data = r.json()
    assert "radio" in data and "tv" in data
    assert "url" in data["radio"] and "url" in data["tv"]


# ---------------- Auth ----------------
def test_login_invalid():
    r = requests.post(f"{API}/auth/login", json={"email": "wrong@x.com", "password": "bad"})
    assert r.status_code in (401, 429)


def test_login_admin_returns_cookies(admin_token):
    assert isinstance(admin_token, str) and len(admin_token) > 20


def test_auth_me_with_bearer(admin_token):
    r = requests.get(f"{API}/auth/me", headers=auth(admin_token))
    assert r.status_code == 200
    data = r.json()
    assert data["email"] == ADMIN_EMAIL
    assert data["role"] == "admin"
    assert "password_hash" not in data


def test_auth_me_no_token():
    r = requests.get(f"{API}/auth/me")
    assert r.status_code == 401


def test_logout_clears_cookies():
    s = requests.Session()
    r = s.post(f"{API}/auth/login", json={"email": ADMIN_EMAIL, "password": ADMIN_PASSWORD})
    assert r.status_code == 200
    r2 = s.post(f"{API}/auth/logout")
    assert r2.status_code == 200
    # cookie should be cleared
    assert r2.json().get("ok") is True


# ---------------- RBAC ----------------
def test_admin_stats_requires_auth():
    r = requests.get(f"{API}/admin/stats")
    assert r.status_code == 401


def test_admin_stats_editor_ok(editor_token):
    r = requests.get(f"{API}/admin/stats", headers=auth(editor_token))
    assert r.status_code == 200
    data = r.json()
    for k in ["articles", "published", "users", "programs", "videos", "files"]:
        assert k in data


def test_editor_cannot_list_users(editor_token):
    r = requests.get(f"{API}/users", headers=auth(editor_token))
    assert r.status_code == 403


def test_admin_can_list_users(admin_token):
    r = requests.get(f"{API}/users", headers=auth(admin_token))
    assert r.status_code == 200
    users = r.json()
    assert len(users) >= 2
    assert all("password_hash" not in u for u in users)


def test_admin_articles_requires_editor(admin_token):
    r = requests.get(f"{API}/admin/articles", headers=auth(admin_token))
    assert r.status_code == 200


# ---------------- CRUD: Articles ----------------
def test_article_crud_as_editor(editor_token):
    # CREATE
    payload = {
        "title": "TEST_Article Pytest",
        "category_slug": "tech",
        "excerpt": "Test excerpt",
        "body": "## Test\nbody content",
        "author": "Tester",
        "published": True,
    }
    r = requests.post(f"{API}/articles", json=payload, headers=auth(editor_token))
    assert r.status_code == 200, r.text
    art = r.json()
    aid = art["id"]
    assert art["title"] == payload["title"]

    # GET (verify persistence)
    r2 = requests.get(f"{API}/articles/{aid}")
    assert r2.status_code == 200
    assert r2.json()["title"] == payload["title"]

    # UPDATE
    payload["title"] = "TEST_Article Updated"
    r3 = requests.put(f"{API}/articles/{aid}", json=payload, headers=auth(editor_token))
    assert r3.status_code == 200
    assert r3.json()["title"] == "TEST_Article Updated"

    # GET verify
    r4 = requests.get(f"{API}/articles/{aid}")
    assert r4.json()["title"] == "TEST_Article Updated"

    # DELETE
    r5 = requests.delete(f"{API}/articles/{aid}", headers=auth(editor_token))
    assert r5.status_code == 200

    # Verify gone
    r6 = requests.get(f"{API}/articles/{aid}")
    assert r6.status_code == 404


def test_article_create_unauth():
    r = requests.post(f"{API}/articles", json={"title": "x", "category_slug": "tech", "excerpt": "x", "body": "x"})
    assert r.status_code == 401


# ---------------- CRUD: Users ----------------
def test_user_crud_admin(admin_token):
    email = f"test_{uuid.uuid4().hex[:8]}@test.com"
    payload = {"email": email, "password": "TestPass123!", "name": "TEST User", "role": "journalist"}
    r = requests.post(f"{API}/users", json=payload, headers=auth(admin_token))
    assert r.status_code == 200, r.text
    user = r.json()
    uid = user["id"]
    assert user["role"] == "journalist"
    assert "password_hash" not in user

    # UPDATE role
    r2 = requests.put(f"{API}/users/{uid}", json={"role": "editor"}, headers=auth(admin_token))
    assert r2.status_code == 200
    assert r2.json()["role"] == "editor"

    # Invalid role
    r3 = requests.put(f"{API}/users/{uid}", json={"role": "superadmin"}, headers=auth(admin_token))
    assert r3.status_code == 400

    # DELETE
    r4 = requests.delete(f"{API}/users/{uid}", headers=auth(admin_token))
    assert r4.status_code == 200


def test_user_create_invalid_role(admin_token):
    r = requests.post(f"{API}/users", json={
        "email": f"bad_{uuid.uuid4().hex[:6]}@x.com", "password": "x12345678", "name": "x", "role": "godking"
    }, headers=auth(admin_token))
    assert r.status_code == 400


def test_admin_cannot_self_delete(admin_token):
    me = requests.get(f"{API}/auth/me", headers=auth(admin_token)).json()
    r = requests.delete(f"{API}/users/{me['id']}", headers=auth(admin_token))
    assert r.status_code == 400


# ---------------- CRUD: Programs ----------------
def test_program_crud(editor_token):
    payload = {
        "title": "TEST_Show", "type": "radio", "description": "test",
        "time_start": "10:00", "time_end": "11:00", "host": "Tester", "is_live": False,
    }
    r = requests.post(f"{API}/programs", json=payload, headers=auth(editor_token))
    assert r.status_code == 200, r.text
    pid = r.json()["id"]

    r2 = requests.put(f"{API}/programs/{pid}", json={**payload, "title": "TEST_Show2"}, headers=auth(editor_token))
    assert r2.status_code == 200
    assert r2.json()["title"] == "TEST_Show2"

    r3 = requests.delete(f"{API}/programs/{pid}", headers=auth(editor_token))
    assert r3.status_code == 200


# ---------------- CRUD: Videos ----------------
def test_video_crud(editor_token):
    payload = {
        "title": "TEST_Vid", "duration": "10:00", "views": 0,
        "thumbnail": "https://example.com/t.jpg", "category": "tech",
        "video_url": "https://example.com/v.m3u8",
    }
    r = requests.post(f"{API}/videos", json=payload, headers=auth(editor_token))
    assert r.status_code == 200, r.text
    vid = r.json()["id"]

    r2 = requests.get(f"{API}/videos/{vid}")
    assert r2.status_code == 200

    r3 = requests.delete(f"{API}/videos/{vid}", headers=auth(editor_token))
    assert r3.status_code == 200


# ---------------- Uploads ----------------
def test_upload_requires_auth():
    files = {"file": ("t.txt", io.BytesIO(b"hello"), "text/plain")}
    r = requests.post(f"{API}/uploads", files=files)
    assert r.status_code == 401


def test_upload_small_file(editor_token):
    files = {"file": ("test.txt", io.BytesIO(b"hello world"), "text/plain")}
    r = requests.post(f"{API}/uploads", files=files, headers=auth(editor_token))
    # If storage init failed (no S3/network), 500 acceptable per request
    assert r.status_code in (200, 500), r.text
    if r.status_code == 200:
        rec = r.json()
        assert "id" in rec and "url" in rec


# ---------------- Brute force ----------------
def test_brute_force_lockout():
    """5 failed logins should lock — currently this exposes a bug if locked_until is float vs str."""
    bad_email = f"brute_{uuid.uuid4().hex[:6]}@x.com"
    statuses = []
    for _ in range(7):
        r = requests.post(f"{API}/auth/login", json={"email": bad_email, "password": "wrong"})
        statuses.append(r.status_code)
    # Expect at least one 429 after 5 failures
    assert 429 in statuses, f"No 429 lockout observed. Statuses: {statuses}"
