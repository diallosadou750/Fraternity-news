# FraternitéMédia — Product Requirements Document

## Original Problem Statement
Construire **FraternitéMédia**, une plateforme média panafricaine moderne avec :
- Site public : Actualités, Radio en direct, TV/HLS streaming, Vidéos à la demande, Programmes, Contact.
- Dashboard Admin : Authentification sécurisée, RBAC multi-rôles, CRUD complet (articles, programmes, vidéos, utilisateurs, médiathèque).
- Contenu authentique africain, interface en français, identité visuelle moderne.

## Stack (contrainte plateforme)
- **Frontend**: React 19 + React Router 7 + TailwindCSS + Shadcn UI + Lucide + react-markdown
- **Backend**: FastAPI + Motor (MongoDB async) + PyJWT + bcrypt
- **Database**: MongoDB
- **Storage**: Emergent Object Storage (uploads médias)
- **Auth**: JWT custom (cookies httpOnly + Bearer fallback via localStorage)

## Fonctionnalités implémentées (2026-02)

### Site public
- `/` — Homepage avec article à la une, widgets live radio/TV, dernières actualités, grille catégories, vidéos, programmes du jour.
- `/actualites` et `/category/:slug` — Liste d'articles filtrable, vue grille/liste.
- `/article/:id` — Article complet avec Markdown, articles similaires.
- `/radio` — Lecteur audio avec streaming live + programmes radio.
- `/tv` — Lecteur vidéo HLS (test-streams.mux.dev) + programmes TV.
- `/videos` — Grille vidéos avec lecteur intégré + filtres par catégorie.
- `/programmes` — Grille complète radio+TV.
- `/contact` — Formulaire de contact (front-end uniquement).

### Authentification & RBAC
- JWT custom (access 24h + refresh 7j) avec cookies httpOnly + Bearer fallback.
- Brute-force protection (5 essais / 15 min, keyé par email — proxy-safe).
- 4 rôles : `admin` > `editor` > `journalist` > `reader`.
- Admin seeding idempotent au startup.
- Endpoints : register, login, logout, me.

### Dashboard Admin (`/admin`)
- Login (`/admin/login`).
- Dashboard avec stats (articles, users, programmes, vidéos, fichiers).
- CRUD articles avec **éditeur Markdown + aperçu live**.
- CRUD programmes (radio/TV, horaires, animateurs).
- CRUD vidéos (URL HLS/MP4).
- CRUD utilisateurs (admin uniquement) avec gestion de rôles.
- Médiathèque : upload/liste/suppression (Emergent Object Storage).

### Backend API `/api`
- Auth : `/auth/{register,login,logout,me}`
- Public : `/articles`, `/articles/{id}`, `/categories`, `/programs`, `/videos`, `/streams`
- Admin : `/admin/articles`, `/admin/stats`, `/users`, `/uploads`, `/files`
- CRUD : `/articles`, `/programs`, `/videos`, `/users` (PUT/DELETE/POST)

### Seed data
- 2 users (admin + editor), 7 catégories, 8 articles longs (Markdown), 7 programmes, 6 vidéos.

## Credentials de test
Voir `/app/memory/test_credentials.md` :
- **Admin** : admin@fraternitemedia.com / Admin@2025!
- **Editor** : editor@fraternitemedia.com / Editor@2025!

## Status
- **Backend tests** : 32/32 ✅ (brute-force fix validé)
- **Frontend tests** : 100% ✅ (tous les flux publics + admin + RBAC)

## Roadmap / Backlog
- **P1** : Support i18n (EN/ES/PT/AR) — actuellement FR uniquement.
- **P1** : Commentaires utilisateurs sur articles (reader role).
- **P1** : Push notifications pour breaking news.
- **P2** : WYSIWYG (TipTap) en alternative au Markdown.
- **P2** : Dashboard analytics (vues, durée lecture, top articles).
- **P2** : Mode podcast (replay radio par émission).
- **P2** : Sticky player audio persistant entre pages.
- **P3** : Mobile app (React Native) partageant l'API.
- **P3** : Intégration SSO Google/Facebook.
- **P3** : Paiement abonnement premium (Stripe) pour contenu exclusif.

## Fichiers clés
- `/app/backend/server.py` — toutes les routes API
- `/app/backend/auth_utils.py` — JWT + bcrypt + RBAC
- `/app/backend/storage_utils.py` — Emergent Object Storage
- `/app/backend/seed_data.py` — données initiales
- `/app/frontend/src/App.js` — routing + ProtectedRoute
- `/app/frontend/src/contexts/AuthContext.jsx`
- `/app/frontend/src/lib/api.js` — axios + Bearer fallback
- `/app/frontend/src/pages/fraternite/*` — pages publiques
- `/app/frontend/src/pages/admin/*` — pages admin
- `/app/frontend/src/components/fraternite/*` — composants média
