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
        "title": "Mamou : le nouveau marché central inauguré après deux ans de travaux",
        "category": "societe",
        "excerpt": "Plus de 800 commerçants vont bénéficier du nouveau marché moderne de Mamou, équipé d'eau courante, d'électricité et de zones dédiées aux vivriers.",
        "image": "https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=1200&h=675&fit=crop",
        "author": "Lougmane Diallo",
        "tag": "MAMOU",
        "tag_color": "live",
        "featured": True,
        "body": "## Un équipement structurant pour la ville carrefour\n\nAprès deux années de travaux, le **nouveau marché central de Mamou** a ouvert ses portes ce week-end. L'infrastructure, financée conjointement par l'État guinéen et des partenaires techniques, accueillera plus de **800 commerçants** répartis dans des halles dédiées aux vivriers, aux produits manufacturés et à la restauration locale.\n\n### Ce qui change pour les commerçants\n\n- Raccordement à l'**eau courante** et à l'**électricité** dans chaque halle\n- Zones de stockage frigorifiques pour les denrées périssables\n- **Sanitaires publics** et points d'eau potable\n- Espaces de stationnement pour camions et taxi-brousses\n\n> « C'est un rêve qui devient réalité pour nous. Nous pouvons enfin travailler dans la dignité. » — Hadja Kadiatou Bah, présidente de l'association des commerçantes\n\nLes autorités préfectorales ont annoncé la création d'un **comité de gestion paritaire** composé de commerçants et de représentants de la mairie pour assurer l'entretien du site. Les premières transactions ont démarré dès l'ouverture, avec une affluence record.\n\nMamou, surnommée la **« ville carrefour »** de la Guinée, confirme ainsi son rôle stratégique dans les échanges entre la Basse-Guinée, la Haute-Guinée et la Guinée forestière.",
    },
    {
        "title": "Élevage en Moyenne-Guinée : les éleveurs peulhs s'organisent face à la sécheresse",
        "category": "economie",
        "excerpt": "Face à la raréfaction des pâturages, les éleveurs de la région de Mamou créent des coopératives pour sécuriser l'alimentation du bétail.",
        "image": "https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?w=1200&h=675&fit=crop",
        "author": "Sadou Diallo",
        "body": "## L'élevage, pilier de l'économie locale\n\nL'élevage bovin représente une part essentielle de l'économie rurale en **Moyenne-Guinée**. Dans la région de Mamou, les éleveurs peulhs font face depuis plusieurs saisons à une raréfaction inquiétante des pâturages et à des difficultés d'abreuvement.\n\n### Une réponse collective\n\nPlus de **45 éleveurs** des sous-préfectures de Ouré-Kaba, Kégnéko et Saramoussaya se sont regroupés en **coopérative** pour :\n\n- Mutualiser l'achat d'**aliments pour bétail**\n- Créer des **points d'eau** pérennes\n- Organiser la **transhumance** de manière coordonnée\n- Accéder au **microcrédit** pour les petits éleveurs\n\n### L'appui des autorités\n\nLa direction régionale de l'élevage a annoncé un programme de **vaccination gratuite** contre la péripneumonie bovine, qui concernera plus de 12 000 têtes de bétail dans les prochaines semaines.\n\nUn signal fort pour un secteur qui nourrit des milliers de familles et approvisionne les grands marchés de Mamou, Labé et Conakry.",
    },
    {
        "title": "Santé communautaire : campagne de vaccination gratuite lancée dans les écoles de Mamou",
        "category": "sante",
        "excerpt": "Plus de 25 000 enfants scolarisés seront vaccinés contre la rougeole et la méningite dans la préfecture de Mamou.",
        "image": "https://images.unsplash.com/photo-1584515933487-779824d29309?w=1200&h=675&fit=crop",
        "author": "Fatoumata Binta Keita",
        "body": "## Une campagne d'envergure préfectorale\n\nLa Direction Préfectorale de la Santé de Mamou, en partenariat avec l'**OMS** et l'**UNICEF**, lance une vaste campagne de vaccination dans les écoles primaires et secondaires de la préfecture. Au total, **25 000 enfants** de 5 à 15 ans sont concernés.\n\n### Les vaccins proposés\n\n- **Rougeole** (rappel)\n- **Méningite A** (zone à risque saisonnier)\n- **Tétanos** pour les adolescentes\n\n### Comment ça se passe\n\nLes équipes mobiles se déploient dans **178 établissements scolaires** de la ville et des sous-préfectures. Les parents sont invités à se rapprocher des directeurs d'école pour signer les autorisations parentales.\n\n> « La vaccination reste le moyen le plus efficace de prévenir les épidémies. Nous appelons tous les parents à ne pas rater cette opportunité. » — Dr Mamadou Diallo, DPS Mamou\n\nDes **points d'écoute** sont également mis en place dans chaque école pour répondre aux questions des familles et dissiper les rumeurs qui circulent parfois autour des vaccins.",
    },
    {
        "title": "Culture : le Festival des Arts de Mamou annonce sa 7ème édition en avril",
        "category": "culture",
        "excerpt": "Trois jours de musique, danse et artisanat pour célébrer la richesse culturelle de la Moyenne-Guinée.",
        "image": "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=1200&h=675&fit=crop",
        "author": "Lougmane Diallo",
        "tag": "Événement",
        "body": "## Le rendez-vous culturel de la Moyenne-Guinée\n\nLa 7ème édition du **Festival des Arts de Mamou (FESTAM)** se tiendra du **18 au 20 avril** sur l'esplanade de la Préfecture. Trois jours de festivités qui mettront à l'honneur les traditions et la création contemporaine de la Moyenne-Guinée.\n\n### Au programme\n\n- **Concerts** avec des artistes guinéens de renom et des jeunes talents locaux\n- **Danses traditionnelles** peulhes, malinké et soussou\n- **Expositions d'artisanat** : tissage, cuir, poterie, bijouterie\n- **Soirée contes** animée par les griots de la région\n- **Concours de jeunes talents** (slam, rap, afrobeat)\n\n### Un festival participatif\n\nL'entrée est **gratuite** pour le grand public. Les artistes et artisans souhaitant exposer peuvent s'inscrire auprès du comité d'organisation jusqu'au 5 avril.\n\nRadio Fraternité FM 94.9 est **partenaire média officiel** du FESTAM 2026 et retransmettra les temps forts en direct sur les ondes et sur Zeno.fm.",
    },
    {
        "title": "Route Mamou-Faranah : les travaux de réhabilitation avancent",
        "category": "politique",
        "excerpt": "Les 218 kilomètres de l'axe stratégique reliant la Moyenne-Guinée à la Haute-Guinée sont en cours de bitumage.",
        "image": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=675&fit=crop",
        "author": "Sidi Diallo",
        "body": "## Un axe stratégique pour l'économie nationale\n\nLes travaux de réhabilitation de la **route Mamou-Faranah**, longue de 218 kilomètres, progressent selon le calendrier annoncé par le Ministère des Travaux Publics. Cet axe relie la Moyenne-Guinée à la Haute-Guinée et constitue un corridor essentiel pour le transport de marchandises.\n\n### L'avancement des travaux\n\n- **68 %** du tracé bitumé à ce jour\n- **12 ponts** rénovés ou reconstruits\n- **Ouvrages de drainage** modernisés pour résister aux pluies diluviennes\n- Livraison complète prévue **fin 2026**\n\n### Impact attendu\n\nUne fois livrée, la route permettra de **réduire de moitié** le temps de trajet entre Mamou et Faranah, avec un impact direct sur :\n\n- Le **coût du transport** des vivriers et du bétail\n- L'**accès aux soins** pour les villages enclavés\n- Les **échanges commerciaux** avec le Mali voisin via Kankan\n\nLes usagers de la route attendent avec impatience la fin des travaux, qui devraient transformer durablement l'économie de la région.",
    },
    {
        "title": "Éducation : les lycées de Mamou préparent le baccalauréat 2026 avec des cours de soutien",
        "category": "societe",
        "excerpt": "Des professeurs bénévoles organisent des séances de révision gratuites pour plus de 2 400 candidats de la préfecture.",
        "image": "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=1200&h=675&fit=crop",
        "author": "Lougmane Diallo",
        "body": "## Mobilisation des enseignants de Mamou\n\nÀ trois mois du **baccalauréat 2026**, les lycées de la préfecture de Mamou organisent un vaste programme de **cours de soutien gratuits** pour les élèves de Terminale. Plus de **2 400 candidats** sont concernés.\n\n### Les matières renforcées\n\n- Mathématiques et Sciences physiques\n- Philosophie et Français\n- Histoire-Géographie\n- Anglais\n\n### Un effort collectif\n\nLes cours se tiennent les **samedis matin** dans les quatre principaux lycées de la ville. Des enseignants retraités et des étudiants en master à l'Université de Conakry viennent renforcer les équipes locales.\n\n> « Notre objectif est de dépasser les 75 % de réussite cette année. Les élèves sont motivés, les familles suivent. » — M. Oumar Bah, proviseur du Lycée 1er Mars\n\nDes manuels scolaires sont également mis à disposition gratuitement grâce au soutien de la diaspora guinéenne de Mamou, très active dans le financement de l'éducation.",
    },
    {
        "title": "Sport : le Horoya FC de Mamou en finale de la Coupe régionale",
        "category": "sports",
        "excerpt": "L'équipe fanion de la ville affrontera le Wakirya de Labé le 15 mars pour le titre régional.",
        "image": "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1200&h=675&fit=crop",
        "author": "Sadou Diallo",
        "tag": "Sport",
        "body": "## Une finale très attendue\n\nLe **Horoya FC de Mamou** s'est qualifié brillamment pour la finale de la Coupe Régionale de Moyenne-Guinée après une victoire 2-1 en demi-finale face au Milo FC de Dalaba.\n\n### Le chemin jusqu'en finale\n\n- **1/8** : victoire 3-0 face à l'AS Pita\n- **1/4** : victoire 1-0 face au Dinguiraye FC\n- **1/2** : victoire 2-1 face au Milo FC\n\n### Rendez-vous le 15 mars\n\nLa finale opposera le Horoya de Mamou au **Wakirya FC de Labé** au stade régional. Les supporters sont attendus en nombre pour soutenir leur équipe.\n\nRadio Fraternité FM 94.9 diffusera la rencontre en **direct intégral** avec les commentaires de notre équipe sportive. Coup d'envoi prévu à **16h00** précises.",
    },
    {
        "title": "Agriculture : la campagne rizicole 2026 démarre dans la plaine de Timbo",
        "category": "economie",
        "excerpt": "Plus de 1 200 hectares de bas-fonds rizicoles seront mis en valeur cette saison grâce à un nouveau programme d'appui.",
        "image": "https://images.unsplash.com/photo-1560493676-04071c5f467b?w=1200&h=675&fit=crop",
        "author": "Fatoumata Binta Keita",
        "body": "## Vers l'autosuffisance rizicole locale\n\nLa **campagne rizicole 2026** démarre officiellement dans la plaine de **Timbo**, sous-préfecture historique de Mamou. Cette année, **1 200 hectares** de bas-fonds seront aménagés et cultivés, soit une augmentation de 30 % par rapport à la saison précédente.\n\n### Un appui renforcé aux producteurs\n\nLe programme d'appui comprend :\n\n- Distribution de **semences améliorées** de riz NERICA\n- Fourniture d'**engrais** à prix subventionné\n- Mise à disposition de **motopompes** pour l'irrigation\n- **Formation technique** des groupements féminins\n\n### Les femmes en première ligne\n\nPlus de **60 %** des exploitantes sont des femmes regroupées en coopératives. Elles jouent un rôle central dans la transformation et la commercialisation du riz local, vendu sur les marchés de Mamou, Dalaba et Pita.\n\nL'objectif affiché par les autorités : réduire la dépendance aux importations et faire de la Moyenne-Guinée un **grenier à riz** pour le pays.",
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
