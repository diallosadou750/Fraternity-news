"""Seed initial data: users, categories, articles, programs, videos."""
import os
import uuid
from datetime import datetime, timezone, timedelta
from auth_utils import hash_password, verify_password


CATEGORIES = [
    {"slug": "politique", "name": "Politique", "description": "Actualité politique africaine et internationale"},
    {"slug": "economie", "name": "Économie", "description": "Économie, marchés et entreprises"},
    {"slug": "culture", "name": "Culture", "description": "Arts, musique et patrimoine"},
    {"slug": "sports", "name": "Sports", "description": "Football, CAN et événements sportifs"},
    {"slug": "tech", "name": "Tech", "description": "Innovation et technologie en Afrique"},
    {"slug": "sante", "name": "Santé", "description": "Santé publique et médecine"},
    {"slug": "societe", "name": "Société", "description": "Société, éducation et diaspora"},
]

ARTICLES_SEED = [
    {
        "title": "Sommet de l'Union Africaine 2026 : les dirigeants s'engagent pour l'intégration économique",
        "category": "politique",
        "excerpt": "Les chefs d'État africains réunis à Addis-Abeba ont adopté une feuille de route ambitieuse pour accélérer la zone de libre-échange continentale.",
        "image": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=1200&h=675&fit=crop",
        "author": "Marie Konaté",
        "tag": "EN DIRECT",
        "tag_color": "live",
        "featured": True,
        "body": "## Une feuille de route panafricaine\n\nLes 54 chefs d'État de l'Union Africaine se sont réunis cette semaine à Addis-Abeba pour le sommet annuel de l'organisation. Au cœur des discussions : l'intégration économique du continent et la mise en œuvre effective de la **Zone de libre-échange continentale africaine (ZLECAf)**.\n\n### Les engagements clés\n\n- Réduction de **90 %** des barrières tarifaires d'ici 2027\n- Création d'un fonds panafricain pour les infrastructures de **50 milliards $**\n- Harmonisation des normes douanières\n\n> « L'Afrique de demain se construit aujourd'hui par notre unité économique. » — Discours d'ouverture\n\nLes observateurs saluent une avancée historique pour le commerce intra-africain.",
    },
    {
        "title": "Énergies renouvelables : le Sénégal inaugure la plus grande centrale solaire d'Afrique de l'Ouest",
        "category": "economie",
        "excerpt": "Avec 200 MW de capacité, la centrale alimentera plus de 500 000 foyers et marque un tournant dans la transition énergétique régionale.",
        "image": "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1200&h=675&fit=crop",
        "author": "Amadou Diallo",
        "body": "## Un projet d'envergure régionale\n\nLe Sénégal vient d'inaugurer **Bokhol Solaire**, la plus grande centrale photovoltaïque d'Afrique de l'Ouest. Ce projet de 200 MW alimentera 500 000 foyers et réduira de 250 000 tonnes les émissions annuelles de CO₂.\n\n### Financement et partenariats\n\nLe projet a été cofinancé par la Banque africaine de développement et plusieurs investisseurs européens.",
    },
    {
        "title": "Festival Panafricain du Cinéma : Ouagadougou célèbre le 7ème art africain",
        "category": "culture",
        "excerpt": "La 29ème édition du FESPACO réunit cinéastes et passionnés autour de 200 films venus de tout le continent.",
        "image": "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1200&h=675&fit=crop",
        "author": "Fatou Sow",
        "tag": "Événement",
        "body": "## Le rendez-vous incontournable du cinéma africain\n\nLe **FESPACO** ouvre ses portes à Ouagadougou avec une sélection exceptionnelle de 200 films. La compétition officielle réunit 20 longs-métrages en lice pour l'Étalon d'or de Yennenga.",
    },
    {
        "title": "Innovation : une startup kényane révolutionne l'accès à l'eau potable",
        "category": "tech",
        "excerpt": "MajiTech déploie des kiosques solaires intelligents qui purifient l'eau en temps réel grâce à l'IoT.",
        "image": "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1200&h=675&fit=crop",
        "author": "John Mwangi",
        "body": "## Une innovation made in Africa\n\nLa startup **MajiTech**, basée à Nairobi, déploie des kiosques solaires connectés qui purifient l'eau en temps réel et permettent un paiement mobile via M-Pesa. Plus de 50 000 personnes ont déjà accès à de l'eau potable grâce à ce système.",
    },
    {
        "title": "CAN 2026 : la Côte d'Ivoire confirme son statut de favori face au Ghana",
        "category": "sports",
        "excerpt": "Victoire 2-0 des Éléphants en match d'ouverture, dominant un Ghana pourtant ambitieux.",
        "image": "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1200&h=675&fit=crop",
        "author": "Ibrahim Touré",
        "tag": "Match",
        "body": "## Une entrée en matière maîtrisée\n\nLes Éléphants de Côte d'Ivoire ont parfaitement débuté leur Coupe d'Afrique des Nations en s'imposant 2-0 face au Ghana au stade Félix Houphouët-Boigny. Doublé du capitaine et solide prestation collective.",
    },
    {
        "title": "Santé : nouveau vaccin contre le paludisme déployé dans 12 pays africains",
        "category": "sante",
        "excerpt": "L'OMS lance la plus vaste campagne de vaccination du continent, ciblant 30 millions d'enfants.",
        "image": "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=1200&h=675&fit=crop",
        "author": "Dr. Aïcha Bah",
        "body": "## Une avancée majeure pour la santé publique\n\nL'**Organisation Mondiale de la Santé** déploie le vaccin **R21/Matrix-M** dans 12 pays africains. Objectif : protéger 30 millions d'enfants et réduire la mortalité infantile de 70 % dans les zones endémiques.",
    },
    {
        "title": "Éducation : le Rwanda atteint 95% de taux d'alphabétisation",
        "category": "societe",
        "excerpt": "Une réussite saluée par l'UNESCO, fruit de deux décennies d'investissements massifs dans l'éducation.",
        "image": "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=1200&h=675&fit=crop",
        "author": "Claire Uwimana",
        "body": "## Le modèle rwandais salué internationalement\n\nLe Rwanda atteint un taux d'alphabétisation de **95 %**, plaçant le pays parmi les leaders africains en matière d'éducation. Une réussite construite sur 20 ans d'investissements dans les infrastructures scolaires et la formation des enseignants.",
    },
    {
        "title": "Diaspora : les transferts de fonds atteignent un record historique",
        "category": "economie",
        "excerpt": "Plus de 100 milliards $ envoyés en 2025, un soutien essentiel aux économies locales.",
        "image": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=1200&h=675&fit=crop",
        "author": "Paul Essomba",
        "body": "## Un soutien vital aux économies\n\nLes transferts de fonds de la diaspora africaine vers le continent ont atteint **100,3 milliards $** en 2025, dépassant pour la première fois les investissements directs étrangers.",
    },
]

PROGRAMS_SEED = [
    {"title": "Le Grand Journal", "type": "radio", "description": "L'actualité africaine et internationale décryptée par nos experts", "time_start": "07:00", "time_end": "09:00", "host": "Mariama Diallo", "image": "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=600&h=600&fit=crop", "is_live": True},
    {"title": "Afrique Économie", "type": "radio", "description": "Analyses et tendances des marchés africains", "time_start": "09:00", "time_end": "10:00", "host": "Moussa Koné", "image": "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&h=600&fit=crop", "is_live": False},
    {"title": "Culture & Vous", "type": "radio", "description": "Musique, arts et patrimoine du continent", "time_start": "14:00", "time_end": "16:00", "host": "Amina Traoré", "image": "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=600&fit=crop", "is_live": False},
    {"title": "Sport Africa", "type": "radio", "description": "Toute l'actualité sportive du continent", "time_start": "18:00", "time_end": "19:00", "host": "Didier Mensah", "image": "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600&h=600&fit=crop", "is_live": False},
    {"title": "JT 20H", "type": "tv", "description": "Le journal télévisé de FraternitéMédia", "time_start": "20:00", "time_end": "20:45", "host": "Présentation rotative", "image": "https://images.unsplash.com/photo-1495020689067-958852a7765e?w=600&h=340&fit=crop", "is_live": False},
    {"title": "Débat Panafricain", "type": "tv", "description": "Les grands enjeux du continent débattus par des experts", "time_start": "21:00", "time_end": "22:00", "host": "Aboubakar Sissoko", "image": "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=340&fit=crop", "is_live": True},
    {"title": "Documentaire", "type": "tv", "description": "Découverte des richesses culturelles africaines", "time_start": "22:00", "time_end": "23:00", "host": "Production interne", "image": "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=600&h=340&fit=crop", "is_live": False},
]

VIDEOS_SEED = [
    {"title": "Reportage : l'essor de la tech africaine", "duration": "15:32", "views": 125000, "thumbnail": "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&h=340&fit=crop", "category": "tech", "video_url": "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8"},
    {"title": "Interview exclusive : Président de l'UA", "duration": "28:45", "views": 89000, "thumbnail": "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&h=340&fit=crop", "category": "politique", "video_url": "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8"},
    {"title": "CAN 2026 : résumé des matchs", "duration": "12:18", "views": 234000, "thumbnail": "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&h=340&fit=crop", "category": "sports", "video_url": "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8"},
    {"title": "Cuisine africaine : recettes traditionnelles", "duration": "22:10", "views": 67000, "thumbnail": "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=600&h=340&fit=crop", "category": "culture", "video_url": "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8"},
    {"title": "Musique : concert live de Youssou N'Dour", "duration": "45:00", "views": 312000, "thumbnail": "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=340&fit=crop", "category": "culture", "video_url": "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8"},
    {"title": "Environnement : la Grande Muraille Verte", "duration": "18:25", "views": 98000, "thumbnail": "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&h=340&fit=crop", "category": "societe", "video_url": "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8"},
]


async def seed_users(db):
    admin_email = os.environ["ADMIN_EMAIL"]
    admin_password = os.environ["ADMIN_PASSWORD"]
    editor_email = os.environ["EDITOR_EMAIL"]
    editor_password = os.environ["EDITOR_PASSWORD"]

    for email, password, name, role in [
        (admin_email, admin_password, "Administrateur", "admin"),
        (editor_email, editor_password, "Éditeur Principal", "editor"),
    ]:
        existing = await db.users.find_one({"email": email})
        if existing is None:
            await db.users.insert_one({
                "id": str(uuid.uuid4()),
                "email": email,
                "password_hash": hash_password(password),
                "name": name,
                "role": role,
                "created_at": datetime.now(timezone.utc).isoformat(),
            })
        elif not verify_password(password, existing["password_hash"]):
            await db.users.update_one(
                {"email": email},
                {"$set": {"password_hash": hash_password(password)}},
            )


async def seed_categories(db):
    for cat in CATEGORIES:
        existing = await db.categories.find_one({"slug": cat["slug"]})
        if existing is None:
            await db.categories.insert_one({
                "id": str(uuid.uuid4()),
                **cat,
                "created_at": datetime.now(timezone.utc).isoformat(),
            })


async def seed_articles(db):
    count = await db.articles.count_documents({})
    if count > 0:
        return
    base_date = datetime.now(timezone.utc)
    for i, art in enumerate(ARTICLES_SEED):
        await db.articles.insert_one({
            "id": str(uuid.uuid4()),
            "title": art["title"],
            "slug": art["title"].lower().replace(" ", "-")[:60],
            "category_slug": art["category"],
            "excerpt": art["excerpt"],
            "body": art["body"],
            "image": art["image"],
            "author": art["author"],
            "tag": art.get("tag"),
            "tag_color": art.get("tag_color"),
            "featured": art.get("featured", False),
            "published": True,
            "read_time": f"{4 + (i % 5)} min",
            "views": 1000 + i * 432,
            "created_at": (base_date - timedelta(hours=i * 6)).isoformat(),
            "updated_at": (base_date - timedelta(hours=i * 6)).isoformat(),
        })


async def seed_programs(db):
    count = await db.programs.count_documents({})
    if count > 0:
        return
    for p in PROGRAMS_SEED:
        await db.programs.insert_one({
            "id": str(uuid.uuid4()),
            **p,
            "created_at": datetime.now(timezone.utc).isoformat(),
        })


async def seed_videos(db):
    count = await db.videos.count_documents({})
    if count > 0:
        return
    base_date = datetime.now(timezone.utc)
    for i, v in enumerate(VIDEOS_SEED):
        await db.videos.insert_one({
            "id": str(uuid.uuid4()),
            **v,
            "created_at": (base_date - timedelta(days=i)).isoformat(),
        })


async def seed_all(db):
    await seed_users(db)
    await seed_categories(db)
    await seed_articles(db)
    await seed_programs(db)
    await seed_videos(db)
