# ✅ Checklist - Configuration Google OAuth

## 🎯 Objectif
Résoudre l'erreur "invalid_client" en configurant Google OAuth.

## 📋 Checklist étape par étape

### ☐ 1. Accéder à Google Cloud Console
- [ ] Aller sur [console.cloud.google.com](https://console.cloud.google.com/)
- [ ] Se connecter avec votre compte Google

### ☐ 2. Créer/Sélectionner un projet
- [ ] Cliquer sur le sélecteur de projet (en haut)
- [ ] Créer un nouveau projet : `RAMSYS-MAROC-Auth`
- [ ] Attendre que le projet soit créé

### ☐ 3. Activer l'API Google Identity
- [ ] Menu → "API et services" → "Bibliothèque"
- [ ] Rechercher "Google Identity"
- [ ] Cliquer et "Activer"

### ☐ 4. Configurer l'écran de consentement
- [ ] Menu → "API et services" → "Écran de consentement OAuth"
- [ ] Choisir "Externe"
- [ ] Nom de l'app : `RAMSYS MAROC`
- [ ] Email d'assistance : votre email
- [ ] Email de contact : votre email
- [ ] Cliquer "Enregistrer et continuer" (×3)

### ☐ 5. Créer les identifiants OAuth
- [ ] Menu → "API et services" → "Identifiants"
- [ ] "+ CRÉER DES IDENTIFIANTS"
- [ ] "ID client OAuth 2.0"
- [ ] Type : "Application Web"
- [ ] Nom : `RAMSYS Client`
- [ ] URI de redirection : `http://localhost:3001/api/auth/callback/google`
- [ ] Cliquer "Créer"

### ☐ 6. Copier les clés
- [ ] Noter l'ID client (123456789-abc.apps.googleusercontent.com)
- [ ] Noter le Secret client (GOCSPX-abc123...)

### ☐ 7. Configurer l'application
- [ ] Ouvrir le fichier `.env`
- [ ] Remplacer `GOOGLE_CLIENT_ID="votre_google_client_id"`
- [ ] Remplacer `GOOGLE_CLIENT_SECRET="votre_google_client_secret"`

### ☐ 8. Redémarrer le serveur
- [ ] Arrêter le serveur (Ctrl+C)
- [ ] Relancer : `npm run dev`

### ☐ 9. Tester la configuration
- [ ] Exécuter : `node check-oauth-config.js`
- [ ] Vérifier que Google OAuth est "✅ Configuré"

### ☐ 10. Tester la connexion Google
- [ ] Aller sur `http://localhost:3001/connexion`
- [ ] Cliquer "Se connecter avec Google"
- [ ] Vérifier : plus d'erreur "invalid_client"
- [ ] Vérifier : redirection vers Google
- [ ] Vérifier : retour automatique après connexion

## 🎉 Résultat attendu

**Avant** :
```
❌ Erreur 401: invalid_client
❌ The OAuth client was not found
```

**Après** :
```
✅ Redirection vers Google
✅ Connexion avec votre compte Google
✅ Retour automatique sur votre site
✅ Connexion réussie !
```

## 🆘 En cas de problème

### Erreur "redirect_uri_mismatch"
- Vérifiez l'URI : `http://localhost:3001/api/auth/callback/google`
- Vérifiez le port (3001)

### Erreur "access_denied"
- Ajoutez votre email dans "Utilisateurs de test"

### Les clés ne fonctionnent pas
- Vérifiez qu'elles sont entre guillemets dans `.env`
- Redémarrez le serveur

## 📞 Support

- **Guide détaillé** : `FIX_GOOGLE_ERROR.md`
- **Vérification** : `node check-oauth-config.js`
- **Test** : `http://localhost:3001/connexion`

---

**⏱️ Temps estimé : 10 minutes**
**🔧 Difficulté : Facile (configuration)**
