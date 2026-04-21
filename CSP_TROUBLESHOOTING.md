# Guide de résolution des erreurs CSP (Content Security Policy)

## Erreurs courantes et solutions

### Erreur: `TrustedScriptURL assignment`

Cette erreur se produit quand le navigateur applique des politiques de types de confiance (Trusted Types) et que Next.js essaie d'injecter des scripts dynamiquement.

#### Solutions:

1. **Configuration CSP permissive pour le développement** (recommandé)
   ```javascript
   // Dans next.config.js
   const isDev = process.env.NODE_ENV === 'development';
   
   if (isDev) {
     // CSP très permissive pour le développement
     return [{
       source: '/(.*)',
       headers: [{
         key: 'Content-Security-Policy',
         value: "default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline'; style-src 'self' 'unsafe-inline';"
       }]
     }];
   }
   ```

2. **Désactiver temporairement CSP**
   ```javascript
   // Commenter la section headers() dans next.config.js
   // async headers() { ... }
   ```

3. **Redémarrer le serveur**
   ```bash
   # Arrêter le serveur (Ctrl+C)
   # Nettoyer le cache
   rm -rf .next
   # Redémarrer
   npm run dev
   ```

### Erreur: `Refused to load the script`

#### Solutions:
1. Ajouter les domaines nécessaires au CSP
2. Vérifier que les URLs sont correctes
3. S'assurer que les ressources externes sont accessibles

### Erreur: `Refused to apply inline style`

#### Solution:
Ajouter `'unsafe-inline'` à `style-src` dans le CSP

### Commandes de débogage

```bash
# Vérifier la configuration
node fix-csp-errors.js

# Nettoyer et redémarrer
rm -rf .next
npm run dev

# Vérifier les logs du serveur
npm run dev -- --turbo=false
```

### Configuration recommandée par environnement

#### Développement (permissive)
```javascript
"default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https:;"
```

#### Production (stricte)
```javascript
"default-src 'self'; script-src 'self' https://accounts.google.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; img-src 'self' data: https:;"
```

### Outils de débogage

1. **Console du navigateur** - F12 > Console
2. **Onglet Sécurité** - F12 > Security
3. **Onglet Réseau** - F12 > Network (pour voir les requêtes bloquées)

### Notes importantes

- Les erreurs CSP n'empêchent généralement pas le fonctionnement de l'application
- En développement, une configuration permissive est acceptable
- En production, utiliser une configuration plus stricte
- Toujours tester en mode production avant le déploiement

### Liens utiles

- [Documentation Next.js CSP](https://nextjs.org/docs/advanced-features/security-headers)
- [Guide MDN CSP](https://developer.mozilla.org/fr/docs/Web/HTTP/CSP)
- [Générateur CSP](https://www.cspisawesome.com/)
