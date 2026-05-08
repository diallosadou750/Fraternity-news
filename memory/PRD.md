# Radio Fraternité FM Mamou — Product Requirements Document

## Identité de la station (officielle)
- **Nom** : Radio Fraternité FM Mamou
- **Fréquence** : 94.9 MHz
- **Ville** : Mamou, République de Guinée
- **Type** : Radio communautaire
- **Stream online** : Zeno.fm (`https://stream.zeno.fm/z951m76tyc9uv`)

## Équipe
| Poste | Nom |
|-------|-----|
| PDG | M. Sidi Diallo |
| Directeur Général | M. Sadou Diallo |
| Rédacteur en Chef | M. Lougmane Diallo |
| Responsable Technique | Mme Fatoumata Binta Keita |

## Contacts
- WhatsApp : +224 629 020 259 / +224 610 532 824
- Email : contact@fraternitefm-mamou.com
- Localisation : Mamou, Moyenne-Guinée

## Stack (contrainte plateforme)
- **Frontend** : React 19 + React Router 7 + Tailwind + Shadcn UI + react-markdown
- **Backend** : FastAPI + Motor (MongoDB async) + PyJWT + bcrypt
- **Database** : MongoDB
- **Storage** : Emergent Object Storage

## Fonctionnalités en production (2026-02)

### Site public
- `/` — Accueil (article à la une, widgets live radio/TV, grille catégories, vidéos, CTA écoute/don)
- `/actualites` & `/category/:slug` — Liste articles filtrable
- `/article/:id` — Article complet Markdown
- `/radio` — Lecteur audio Zeno.fm + programmes radio
- `/tv` — Lecteur vidéo HLS + programmes TV
- `/videos` — Grille vidéos avec lecteur intégré
- `/programmes` — Grille complète radio + TV
- `/equipe` — Présentation station + équipe (4 membres)
- `/sponsors` — 3 formules (Bronze / Argent / Or) + CTA WhatsApp
- `/dons` — Mobile Money (Orange / MTN) avec instructions USSD + confirmation WhatsApp
- `/contact` — Formulaire envoyant vers WhatsApp +224 629 020 259

### Auth & Admin (inchangé)
- JWT custom (24h access + 7j refresh)
- 4 rôles : admin / editor / journalist / reader
- Dashboard CMS : CRUD articles (Markdown), programmes, vidéos, users, médiathèque

## Credentials test (`/app/memory/test_credentials.md`)
- Admin : admin@fraternitemedia.com / Admin@2025!
- Editor : editor@fraternitemedia.com / Editor@2025!

## Nouveaux endpoints backend
- `GET /api/station` — infos de la station
- `GET /api/team` — liste des membres
- `GET /api/streams` — URLs streaming (Zeno.fm)

## Backlog (itération progressive)
- **P0** : Mettre à jour les articles seed avec du contenu guinéen local (Mamou, Moyenne-Guinée)
- **P0** : Migrer les emails admin vers `@fraternitefm-mamou.com`
- **P0** : Intégrer **OneSignal** (clés user à obtenir)
- **P1** : Intégrer vrais embeds Facebook Live + YouTube Live (URLs user à obtenir)
- **P1** : Couleurs Guinée en option (rouge #CE1126 / jaune #FCD116 / vert #009460)
- **P1** : Sticky audio player persistant entre pages
- **P2** : Upload logos sponsors via médiathèque + affichage dynamique
- **P2** : Page "Podcasts / Replay" (émissions rediffusables)
- **P2** : Analytics d'écoute (durée moyenne, pic d'audience)
- **P3** : App mobile React Native

## Fichiers clés
- Backend : `/app/backend/server.py`, `auth_utils.py`, `storage_utils.py`, `seed_data.py`
- Frontend routing : `/app/frontend/src/App.js`
- Pages publiques : `/app/frontend/src/pages/fraternite/*`
- Pages admin : `/app/frontend/src/pages/admin/*`
- Composants : `/app/frontend/src/components/fraternite/*`
