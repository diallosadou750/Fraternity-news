# Radio Fraternité FM Mamou — Product Requirements Document

## Identité
- **Nom** : Radio Fraternité FM Mamou · **94.9 MHz**
- **Ville** : Mamou, République de Guinée (Moyenne-Guinée)
- **Stream** : Zeno.fm (`https://stream.zeno.fm/z951m76tyc9uv`)
- **Équipe** : PDG Sidi Diallo · DG Sadou Diallo · Rédacteur Lougmane Diallo · Resp. Technique Fatoumata Binta Keita
- **WhatsApp** : +224 629 020 259 / +224 610 532 824
- **Email** : contact@fraternitefm-mamou.com

## Stack
React 19 + React Router 7 + Tailwind + Shadcn + react-markdown + react-helmet-async · FastAPI + Motor (MongoDB) + PyJWT + bcrypt · Emergent Object Storage + Emergent LLM (Claude Sonnet) + Stripe

## Fonctionnalités livrées (2026-02)

### Site public
- `/` Accueil (featured + live widgets + catégories)
- `/actualites` + `/category/:slug` liste filtrable
- `/article/:id` **article complet avec TTS (lire à voix haute), favoris, partage, commentaires**
- `/radio` lecteur live Zeno.fm + programmes (**player global persistant**)
- `/tv` HLS + programmes TV
- `/videos` grille avec lecteur
- `/programmes` grille complète
- `/equipe` présentation + 4 membres
- `/sponsors` Bronze/Argent/Or (GNF) + CTA WhatsApp
- `/dons` Orange Money + MTN + **Stripe (diaspora EUR)**
- `/favoris` articles sauvegardés (localStorage)
- `/contact` form → MongoDB + WhatsApp auto

### Composants transverses
- **🔴 Sticky audio player global** : reste en bas de l'écran, continuité totale Zeno.fm entre pages
- **🚨 Breaking news banner** : activable par l'admin
- **📰 Newsletter** : inscription depuis le footer → stockée en MongoDB, export CSV admin
- **📡 RSS feed** (`/api/rss`)
- **📱 PWA manifest** : installable sur mobile
- **🔗 Open Graph / SEO** sur articles

### Dashboard Admin
- Login JWT, dashboard avec stats
- CRUD articles avec **IA rédacteur (Claude Sonnet via Emergent LLM)** + **IA résumé automatique** + Markdown editor + preview
- CRUD programmes, vidéos, utilisateurs, médiathèque
- **Messages auditeurs** : lecture, marquage, réponse WhatsApp/email en 1 clic
- **Flash info & Stats** : activation bandeau rouge + top 10 articles + répartition par catégorie + vues totales + non-lus
- **Newsletter** (admin only) : liste abonnés + export CSV
- **Commentaires** : modération depuis l'admin

### Nouveaux endpoints API
- `POST /api/ai/assist` — génère article complet en Markdown (Claude)
- `POST /api/ai/summarize` — résume un article
- `GET/POST/DELETE /api/articles/{id}/comments`
- `GET/PUT /api/breaking` — flash info banner config
- `POST /api/newsletter` + `GET /api/admin/newsletter`
- `POST /api/messages` + `GET /api/admin/messages` + `PUT .../{id}/read` + `DELETE`
- `POST /api/donations/stripe/checkout` + `GET /api/admin/donations`
- `GET /api/rss` (XML RSS 2.0)
- `GET /api/admin/stats/detailed` (top articles, par catégorie)
- `GET /api/station` + `GET /api/team` + `GET /api/streams`

## Credentials
- Admin : admin@fraternitemedia.com / Admin@2025!
- Editor : editor@fraternitemedia.com / Editor@2025!

## ⚠️ À noter
- **Budget Emergent LLM épuisé** — les endpoints `/api/ai/*` répondent 500 "Résumé IA indisponible". Recharger le budget via Profile → Universal Key → Add Balance.
- Stripe en mode **TEST** (`sk_test_emergent`) — passer en mode live quand prêt.

## Backlog (futur)
- **P0** : OneSignal push notifications (attend `appId` utilisateur)
- **P0** : Recharger budget Emergent LLM pour activer l'IA rédacteur
- **P1** : Vraies URLs Facebook Live + YouTube Live
- **P1** : Couleurs Guinée 🇬🇳 (rouge/jaune/vert) en thème alternatif
- **P1** : Podcasts / Replay des émissions passées
- **P1** : Multilingue FR + Pular + EN
- **P2** : Sondages en direct, heatmap géographique auditeurs, webhook Stripe signature validation
- **P3** : App mobile React Native

## Fichiers clés
Backend : `server.py`, `auth_utils.py`, `storage_utils.py`, `ai_utils.py`, `seed_data.py`
Frontend : `App.js`, `contexts/{Auth,AudioPlayer}Context.jsx`, `lib/api.js`, `pages/fraternite/*`, `pages/admin/*`, `components/fraternite/*`
