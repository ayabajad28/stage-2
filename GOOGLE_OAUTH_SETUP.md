# 🔑 Configuration Google OAuth - Guide Complet

## 🎯 Objectif
Configurer l'authentification Google pour permettre aux utilisateurs de se connecter avec leur compte Google.

## 📋 Étapes détaillées

### Étape 1: Accéder à Google Cloud Console
1. Allez sur [Google Cloud Console](https://console.cloud.google.com/)
2. Connectez-vous avec votre compte Google

### Étape 2: Créer ou sélectionner un projet
1. Cliquez sur la liste déroulante des projets (en haut à gauche)
2. Cliquez sur "Nouveau projet"
3. Nom du projet : `RAMSYS-MAROC-Auth`
4. Cliquez sur "Créer"

### Étape 3: Activer l'API Google+
1. Dans le menu de gauche, allez dans "API et services" > "Bibliothèque"
2. Recherchez "Google+ API" ou "Google Identity"
3. Cliquez sur "Google Identity" puis "Activer"

### Étape 4: Configurer l'écran de consentement OAuth
1. Allez dans "API et services" > "Écran de consentement OAuth"
2. Choisissez "Externe" (pour tester avec n'importe quel compte Google)
3. Remplissez les informations requises :
   - **Nom de l'application** : `RAMSYS MAROC E-commerce`
   - **Email d'assistance utilisateur** : votre email
   - **Logo de l'application** : (optionnel)
   - **Domaine de l'application** : `localhost` (pour le développement)
   - **Email de contact du développeur** : votre email
4. Cliquez sur "Enregistrer et continuer"
5. **Portées** : Laissez par défaut et cliquez "Enregistrer et continuer"
6. **Utilisateurs de test** : Ajoutez votre email pour les tests
7. Cliquez sur "Enregistrer et continuer"

### Étape 5: Créer les identifiants OAuth
1. Allez dans "API et services" > "Identifiants"
2. Cliquez sur "+ CRÉER DES IDENTIFIANTS" > "ID client OAuth 2.0"
3. Type d'application : **Application Web**
4. Nom : `RAMSYS MAROC Client`
5. **URI de redirection autorisés** (IMPORTANT) :
   ```
   http://localhost:3000/api/auth/callback/google
   http://localhost:3001/api/auth/callback/google
   ```
6. Cliquez sur "Créer"

### Étape 6: Récupérer les clés
Une popup apparaîtra avec :
- **ID client** : quelque chose comme `123456789-abcdefgh.apps.googleusercontent.com`
- **Secret client** : quelque chose comme `GOCSPX-abcd1234...`

## 🔧 Configuration dans votre projet

### Mettre à jour le fichier .env
Remplacez les valeurs dans votre `.env` :

```bash
# Configuration OAuth Google
GOOGLE_CLIENT_ID="votre_vrai_client_id_ici"
GOOGLE_CLIENT_SECRET="votre_vrai_secret_ici"

# Important : Vérifiez aussi l'URL
NEXTAUTH_URL="http://localhost:3001"
```

### Redémarrer le serveur
```bash
npm run dev
```

## 🧪 Test

1. Allez sur `http://localhost:3001/connexion`
2. Cliquez sur "Se connecter avec Google"
3. Vous devriez être redirigé vers Google
4. Connectez-vous avec votre compte Google
5. Vous devriez revenir sur votre site, connecté !

## ⚠️ Points importants

### URLs de callback
Les URLs de callback doivent être EXACTES :
- Développement : `http://localhost:3001/api/auth/callback/google`
- Production : `https://votredomaine.com/api/auth/callback/google`

### Domaines autorisés
Pour la production, ajoutez votre vrai domaine dans :
1. L'écran de consentement OAuth
2. Les origines JavaScript autorisées
3. Les URI de redirection

### Mode de publication
- **En test** : Seulement les emails ajoutés dans "Utilisateurs de test" peuvent se connecter
- **En production** : Demande de vérification Google (peut prendre quelques jours)

## 🔄 Si ça ne marche pas

### Erreur "invalid_client"
- Vérifiez que `GOOGLE_CLIENT_ID` et `GOOGLE_CLIENT_SECRET` sont corrects
- Vérifiez que `NEXTAUTH_URL` correspond à votre port actuel

### Erreur "redirect_uri_mismatch"
- Vérifiez que l'URI de callback est exactement : `http://localhost:3001/api/auth/callback/google`
- Assurez-vous que le port correspond (3000 ou 3001)

### Erreur "access_denied"
- Ajoutez votre email dans "Utilisateurs de test"
- Vérifiez que l'écran de consentement est configuré

## 📞 Support

Si vous avez des problèmes :
1. Vérifiez les logs dans la console du navigateur
2. Vérifiez les logs du serveur Next.js
3. Assurez-vous que toutes les URLs sont cohérentes

Une fois configuré, l'authentification Google fonctionnera parfaitement avec votre système existant !
