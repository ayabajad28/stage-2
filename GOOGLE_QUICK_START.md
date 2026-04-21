# 🚀 Raccourcis - Configuration Google OAuth

## 🎯 L'erreur que vous avez vue est normale !

L'erreur **"The OAuth client was not found"** signifie simplement que Google OAuth n'est pas encore configuré. C'est attendu !

## ⚡ Configuration rapide (5 minutes)

### 1. Allez sur Google Cloud Console
👉 [console.cloud.google.com](https://console.cloud.google.com/)

### 2. Créez un projet
- Nom : `RAMSYS-MAROC-Auth`

### 3. Activez l'API
- Recherchez "Google Identity" et activez

### 4. Configurez OAuth
- Écran de consentement → Externe
- App name : `RAMSYS MAROC E-commerce`

### 5. Créez les clés
- Identifiants → ID client OAuth 2.0
- Application Web
- **URI de redirection** : `http://localhost:3001/api/auth/callback/google`

### 6. Copiez les clés dans .env
```bash
GOOGLE_CLIENT_ID="123456789-abcdef.apps.googleusercontent.com"
GOOGLE_CLIENT_SECRET="GOCSPX-abcd1234efgh"
```

### 7. Redémarrez
```bash
npm run dev
```

## ✅ Après configuration

- ✅ Le bouton Google fonctionnera
- ✅ Connexion automatique avec compte Google
- ✅ Création automatique d'utilisateur dans users.json
- ✅ Redirection vers /compte

## 🔍 Vérification

Testez avec :
```bash
node check-oauth-config.js
```

## 📞 Si problème

1. Vérifiez que l'URI de callback est exactement : `http://localhost:3001/api/auth/callback/google`
2. Vérifiez que le port est 3001 (pas 3000)
3. Ajoutez votre email dans "Utilisateurs de test" sur Google Cloud

## 🎉 Résultat attendu

Au lieu de l'erreur, vous verrez :
1. Redirection vers Google
2. Connexion avec votre compte Google
3. Retour sur votre site, connecté !

---

**Guide détaillé** : `GOOGLE_OAUTH_SETUP.md`
**Vérification** : `node check-oauth-config.js`
