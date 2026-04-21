# 🚨 SOLUTION - Erreur Google OAuth "invalid_client"

## ✅ Cette erreur est NORMALE !

L'erreur que vous voyez :
```
Erreur 401 : invalid_client
The OAuth client was not found
```

Est **exactement** ce qui était attendu car Google OAuth n'est pas encore configuré.

## 🔧 SOLUTION IMMÉDIATE (10 minutes)

### Étape 1 : Aller sur Google Cloud Console
👉 **Ouvrez** : [console.cloud.google.com](https://console.cloud.google.com/)

### Étape 2 : Créer un projet (si nécessaire)
- Cliquez sur "Sélectionner un projet" en haut
- "Nouveau projet"
- Nom : `RAMSYS-MAROC-Auth`
- Cliquez "Créer"

### Étape 3 : Activer l'API Google Identity
- Menu gauche → "API et services" → "Bibliothèque"
- Recherchez "Google Identity"
- Cliquez dessus et "Activer"

### Étape 4 : Configurer l'écran de consentement
- Menu gauche → "API et services" → "Écran de consentement OAuth"
- Choisissez **"Externe"**
- Remplissez :
  - Nom de l'application : `RAMSYS MAROC`
  - Email d'assistance : votre email
  - Email de contact : votre email
- Cliquez "Enregistrer et continuer" pour toutes les étapes

### Étape 5 : Créer les identifiants OAuth
- Menu gauche → "API et services" → "Identifiants"
- Cliquez "+ CRÉER DES IDENTIFIANTS"
- Choisissez "ID client OAuth 2.0"
- Type d'application : **Application Web**
- Nom : `RAMSYS Client`
- **IMPORTANT** - URI de redirection autorisés :
  ```
  http://localhost:3001/api/auth/callback/google
  ```

### Étape 6 : Copier les clés
Une popup apparaîtra avec vos clés. Copiez :
- **ID client** (ressemble à : `123456789-abc.apps.googleusercontent.com`)
- **Secret client** (ressemble à : `GOCSPX-abcd1234...`)

### Étape 7 : Configurer votre application
Ouvrez le fichier `.env` et remplacez :

```bash
# AVANT (ne fonctionne pas)
GOOGLE_CLIENT_ID="votre_google_client_id"
GOOGLE_CLIENT_SECRET="votre_google_client_secret"

# APRÈS (avec vos vraies clés)
GOOGLE_CLIENT_ID="123456789-abc.apps.googleusercontent.com"
GOOGLE_CLIENT_SECRET="GOCSPX-abcd1234..."
```

### Étape 8 : Redémarrer le serveur
```bash
npm run dev
```

## ✅ RÉSULTAT ATTENDU

Après configuration :
1. ✅ Plus d'erreur "invalid_client"
2. ✅ Redirection vers Google pour connexion
3. ✅ Retour automatique sur votre site
4. ✅ Connexion réussie !

## 🔍 VÉRIFICATION

Testez votre configuration :
```bash
node check-oauth-config.js
```

## 🎯 QUE SE PASSE-T-IL ?

**Avant configuration** :
- Google ne reconnaît pas votre application
- Erreur "invalid_client"

**Après configuration** :
- Google reconnaît votre application
- Processus OAuth fonctionnel
- Connexion automatique

## 🆘 EN CAS DE PROBLÈME

### Erreur "redirect_uri_mismatch"
- Vérifiez que l'URI est exactement : `http://localhost:3001/api/auth/callback/google`
- Vérifiez le port (3001, pas 3000)

### Erreur "access_denied"
- Ajoutez votre email dans "Utilisateurs de test" sur Google Cloud

### L'application ne démarre pas
- Vérifiez que les clés sont entre guillemets dans `.env`
- Redémarrez avec `npm run dev`

## 📞 SUPPORT

Si vous avez des difficultés :
1. Suivez exactement les étapes ci-dessus
2. Vérifiez que l'URI de callback est correct
3. Testez avec `node check-oauth-config.js`

---

**🎉 Une fois configuré, Google OAuth fonctionnera parfaitement !**
