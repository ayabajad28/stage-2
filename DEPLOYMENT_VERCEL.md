# Déploiement sur Vercel

Ce projet Next.js 15 (App Router, TypeScript, Tailwind) est prêt pour un déploiement Vercel.

## Pré-requis
- Compte Vercel (gratuit)
- Repo Git (GitHub, GitLab ou Bitbucket)

## Étapes rapides
1. Pousser le code sur votre repo
2. Aller sur https://vercel.com > New Project > Importer le repo
3. Cadre: Next.js (auto)
4. Variables d’environnement (Production):
   - `READ_ONLY=true` (recommandé sans DB/Storage)
   - `NEXTAUTH_URL=https://votre-domaine.vercel.app` (si Auth active)
   - `NEXTAUTH_SECRET` (générer une valeur secrète si Auth active)
   - `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` (si OAuth Google)
5. Lancer le déploiement

### Déploiement auto via GitHub Actions (optionnel)
Un workflow est inclus: `.github/workflows/vercel-deploy.yml`.

Configurer les Secrets du repo GitHub:
- `VERCEL_TOKEN`: token perso depuis https://vercel.com/account/tokens
- (optionnel) `READ_ONLY` = `true`
- (optionnel, si Auth) `NEXTAUTH_URL`, `NEXTAUTH_SECRET`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`

Sur chaque push vers `master`, l’action:
1) récupère la config d’env Vercel, 2) build, 3) déploie en prod avec `vercel deploy --prebuilt`.

## Important: stockage
- Le projet utilise des fichiers JSON et un upload local pour le dev.
- En hébergement Vercel, le système de fichiers est éphémère (pas de persistance).
- D’où `READ_ONLY=true` pour empêcher la création/modif/suppression et l’upload.

## Activer le mode édition en prod (optionnel)
Si vous voulez créer/modifier des produits en production:
- Base de données managée (ex: PlanetScale, Supabase, Neon)
- Stockage d’images (ex: S3, R2, Vercel Blob)
- Adapter les routes API pour lire/écrire dans la DB et envoyer les fichiers dans le storage

## Vérifications après déploiement
- Ouvrir `/status/buttons` pour vérifier les liens
- Tester `/catalogue`, `/produit/:id`, `/promotions`, `/faq`, `/retours`
- Vérifier les images (remotePatterns dans `next.config.js`)

## Dépannage
- Erreurs CSP/NextAuth: ajuster `next.config.js` et les variables d’environnement
- 403 sur POST/PUT/DELETE/Upload: normal avec `READ_ONLY=true` (mode démo)
