# Test Credentials - Radio Fraternité FM Mamou

## ⚠️ IMPORTANT : Ne partagez jamais ce fichier

## Admin Account (niveau max)
- **Email** : admin@fraternitemedia.com
- **Password** : `!Aue!02!UgjiQhRznNvDbRcN`
- **Role** : admin (accès à tout, gestion utilisateurs, logs de sécurité)

## Editor Account (rédaction)
- **Email** : editor@fraternitemedia.com
- **Password** : `483_#zJmvae*L&CrK3qkwpBz`
- **Role** : editor (publication articles, gestion médias/programmes/vidéos)

## URLs d'accès
- Login admin : `/admin/login` (lien masqué du site public)
- Dashboard : `/admin`
- Journal de sécurité : `/admin/security` (admin uniquement)

## Sécurité en place
- Bcrypt hashing (coût 12)
- JWT 24h access + 7j refresh (cookies httpOnly + Bearer fallback)
- Brute force : 5 essais / 15 min blocage
- Journal de connexions : toutes tentatives (succès/échec/bloqué) tracées
- Liens admin masqués du site public

## À venir (phase 2)
- 2FA WhatsApp (nécessite Twilio Account SID + Auth Token + from number)
- IP whitelist optionnelle
