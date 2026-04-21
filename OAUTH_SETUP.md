# Configuration OAuth - Google et Facebook

## 🚀 Instructions pour configurer l'authentification OAuth

Actuellement, les boutons Google et Facebook sont visibles mais nécessitent une configuration pour fonctionner. Voici comment les configurer :

## 1. Configuration Google OAuth

### Étape 1 : Créer un projet Google Cloud
1. Allez sur [Google Cloud Console](https://console.cloud.google.com/)
2. Créez un nouveau projet ou sélectionnez un projet existant
3. Activez l'API "Google+ API" dans la bibliothèque d'APIs

### Étape 2 : Configurer les identifiants OAuth
1. Allez dans "Identifiants" → "Créer des identifiants" → "ID client OAuth 2.0"
2. Type d'application : "Application Web"
3. Nom : "RAMSYS MAROC Auth"
4. URI de redirection autorisés :
   - `http://localhost:3000/api/auth/callback/google`
   - `https://votre-domaine.com/api/auth/callback/google` (pour la production)

### Étape 3 : Récupérer les clés
- Copiez l'**ID client** et le **Secret client**
- Mettez à jour votre fichier `.env` :

```bash
GOOGLE_CLIENT_ID="votre_google_client_id_ici"
GOOGLE_CLIENT_SECRET="votre_google_client_secret_ici"
```

## 2. Configuration Facebook OAuth

### Étape 1 : Créer une application Facebook
1. Allez sur [Facebook Developers](https://developers.facebook.com/)
2. Créez une nouvelle application → "Consommateur"
3. Ajoutez le produit "Connexion Facebook"

### Étape 2 : Configurer l'application
1. Dans "Connexion Facebook" → "Paramètres"
2. URI de redirection OAuth valides :
   - `http://localhost:3000/api/auth/callback/facebook`
   - `https://votre-domaine.com/api/auth/callback/facebook` (pour la production)

### Étape 3 : Récupérer les clés
- Allez dans "Paramètres" → "De base"
- Copiez l'**ID de l'app** et le **Clé secrète de l'app**
- Mettez à jour votre fichier `.env` :

```bash
FACEBOOK_CLIENT_ID="votre_facebook_app_id_ici"
FACEBOOK_CLIENT_SECRET="votre_facebook_app_secret_ici"
```

## 3. Configuration actuelle (pour tests)

En attendant la configuration OAuth, l'application fonctionne avec :
- ✅ **Création de compte classique** (email/mot de passe)
- ✅ **Sauvegarde locale** dans `users.json`
- ✅ **Validation des données**
- ✅ **Hashage des mots de passe**

Les boutons Google et Facebook sont affichés mais afficheront une erreur jusqu'à ce que les clés OAuth soient configurées.

## 4. Test de l'interface

Vous pouvez tester l'interface dès maintenant sur :
`http://localhost:3000/connexion`

Les boutons OAuth sont visuellement intégrés et prêts à fonctionner dès que vous aurez les clés de configuration.
