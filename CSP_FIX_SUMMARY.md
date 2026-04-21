# Résolution des erreurs CSP TrustedScriptURL

## Problème identifié
- Erreurs `TrustedScriptURL assignment` dans la console du navigateur
- Politique de sécurité du contenu (CSP) trop stricte pour le développement

## Solutions appliquées

### 1. Configuration CSP différentielle
Mise à jour de `next.config.js` pour avoir une configuration permissive en développement et stricte en production :

```javascript
// Configuration permissive pour le développement
if (isDev) {
  return [{
    source: '/(.*)',
    headers: [{
      key: 'Content-Security-Policy',
      value: [
        "default-src 'self'",
        "script-src 'self' 'unsafe-eval' 'unsafe-inline'",
        "style-src 'self' 'unsafe-inline'",
        "font-src 'self' data:",
        "img-src 'self' data: blob: https:",
        "connect-src 'self'",
        "frame-src 'self'",
        "object-src 'none'"
      ].join('; ')
    }]
  }];
}
```

### 2. Configuration corrigée
- Supprimé les directives Trusted Types qui causaient des conflits
- Ajouté support pour Facebook OAuth
- Configuration différente selon l'environnement (dev/prod)

### 3. Outils de diagnostic créés
- `fix-csp-errors.js` : Script de diagnostic automatique
- `CSP_TROUBLESHOOTING.md` : Guide complet de résolution

### 4. Correction de la configuration Next.js
- Migré `experimental.serverComponentsExternalPackages` vers `serverExternalPackages`
- Supprimé l'avertissement de dépréciation

## État actuel
✅ Serveur de développement fonctionnel sur http://localhost:3002
✅ Configuration CSP adaptée à l'environnement
✅ Support OAuth Google/Facebook maintenu
✅ Scripts de diagnostic disponibles

## Prochaines étapes
1. Tester l'authentification sur http://localhost:3002/connexion
2. Vérifier que les erreurs CSP ont disparu dans la console
3. Configurer les vraies clés OAuth pour tester Google/Facebook

## Notes importantes
- La configuration permissive est UNIQUEMENT pour le développement
- En production, une CSP stricte sera appliquée automatiquement
- Les erreurs CSP n'empêchent pas le fonctionnement de l'application
- Toujours vérifier la console du navigateur pour les erreurs résiduelles
