# Documentation - Système d'Import/Export Excel

## Vue d'ensemble

Le système d'import/export Excel pour RAMSYS MAROC permet une gestion complète des stocks et produits via des fichiers Excel et CSV. Ce système comprend :

- **Import de produits** : Ajout en masse de produits depuis un fichier Excel/CSV
- **Export de produits** : Extraction des données produits avec options personnalisables
- **Rapports de stock** : Génération de rapports détaillés sur l'état des stocks
- **Gestion des mouvements** : Suivi et historique des mouvements de stock

## Fonctionnalités Implementées

### 1. Import de Produits (`/admin/produits/import-export-excel`)

**Fonctionnalités :**
- Téléchargement d'un modèle Excel/CSV pré-formaté
- Upload de fichiers Excel (.xlsx, .xls) ou CSV
- Validation en temps réel des données
- Rapport détaillé des erreurs et avertissements
- Prévisualisation des données avant import

**Colonnes supportées :**
- SKU (obligatoire)
- Nom (obligatoire)
- Description
- Prix (MAD) (obligatoire)
- Prix d'achat (MAD)
- Stock (obligatoire)
- Seuil de stock
- Catégorie (obligatoire) : computers, network-telecom, accessories
- Marque (obligatoire)
- Modèle
- Garantie
- Poids (kg)
- Dimensions (cm)
- Tags (séparés par virgule)
- Actif (true/false)
- URLs des images (1-3)
- Spécifications techniques (JSON)

**Validations :**
- Vérification des champs obligatoires
- Validation des formats de données
- Contrôle des catégories autorisées
- Détection des doublons de SKU
- Validation des prix et stocks

### 2. Export de Produits

**Options d'export :**
- Format : Excel (.xlsx) ou CSV
- Inclusion des images URLs
- Inclusion des spécifications techniques
- Inclusion de l'historique des stocks
- Filtrage par catégories
- Filtrage par période

**Données exportées :**
- Informations produits complètes
- Données de stock actuelles
- Valorisation des stocks
- Historique des mouvements (optionnel)

### 3. Rapports de Stock (`/admin/stock/rapports`)

**Types de rapports :**
- **Rapport Complet** : Vue d'ensemble avec statistiques
- **Alertes Stock** : Produits en rupture ou à stock faible
- **Inventaire Détaillé** : Liste complète avec valorisation
- **Rapport Personnalisé** : Filtres avancés

**Filtres disponibles :**
- Catégories de produits
- Statut du stock (en stock, rupture, stock faible)
- Plage de dates
- Marques
- Fourchettes de prix

### 4. Gestion des Mouvements de Stock

**Types de mouvements :**
- **Entrées** : Réapprovisionnement, retours
- **Sorties** : Ventes, consommations
- **Ajustements** : Corrections d'inventaire

**Suivi :**
- Historique complet des mouvements
- Références des documents (bons, factures)
- Utilisateur responsable
- Raisons des mouvements
- État avant/après

## Architecture Technique

### Structure des fichiers

```
src/
├── app/
│   ├── admin/
│   │   ├── produits/
│   │   │   └── import-export-excel/
│   │   │       └── page.tsx
│   │   └── stock/
│   │       └── rapports/
│   │           └── page.tsx
│   └── api/
│       └── admin/
│           ├── produits/
│           │   ├── import-simple/
│           │   │   └── route.ts
│           │   └── export-simple/
│           │       └── route.ts
│           └── stock/
│               └── rapports-simple/
│                   └── route.ts
├── components/
│   └── admin/
│       └── StockMovementManager.tsx
├── lib/
│   ├── excelUtils.ts
│   └── stockReportUtils.ts
└── types/
    └── index.ts
```

### Technologies utilisées

- **Next.js 15** : Framework React avec App Router
- **TypeScript** : Typage statique
- **Tailwind CSS** : Styles et responsive design
- **XLSX** : Manipulation des fichiers Excel
- **API Routes** : Endpoints backend intégrés

### Routes API

#### Import/Export Produits
- `GET /api/admin/produits/import-simple` : Télécharge le modèle d'import
- `POST /api/admin/produits/import-simple` : Traite l'import des produits
- `GET /api/admin/produits/export-simple` : Statistiques d'export
- `POST /api/admin/produits/export-simple` : Génère l'export personnalisé

#### Rapports de Stock
- `GET /api/admin/stock/rapports-simple?type=TYPE` : Génère un rapport prédéfini
- `POST /api/admin/stock/rapports-simple` : Génère un rapport personnalisé

## Utilisation

### Import de Produits

1. **Télécharger le modèle** :
   - Cliquer sur "Télécharger le modèle"
   - Ouvrir le fichier CSV avec Excel ou un éditeur de texte

2. **Remplir les données** :
   - Respecter les colonnes obligatoires
   - Utiliser les catégories autorisées
   - Vérifier les formats de données

3. **Importer** :
   - Sélectionner le fichier rempli
   - Cliquer sur "Importer les produits"
   - Vérifier le rapport de résultats

### Export de Produits

1. **Configurer les options** :
   - Choisir le format (CSV recommandé)
   - Sélectionner les données à inclure
   - Définir les filtres si nécessaire

2. **Générer l'export** :
   - Cliquer sur "Exporter les produits"
   - Le fichier se télécharge automatiquement

### Rapports de Stock

1. **Rapports prédéfinis** :
   - Choisir le type de rapport
   - Cliquer sur "Télécharger"

2. **Rapport personnalisé** :
   - Définir les filtres
   - Sélectionner la période
   - Générer le rapport

## Bonnes Pratiques

### Import
- Toujours tester avec un petit échantillon d'abord
- Vérifier les SKU pour éviter les doublons
- Sauvegarder les données existantes avant import massif
- Valider les catégories et formats

### Export
- Exporter régulièrement pour sauvegardes
- Utiliser les filtres pour des exports ciblés
- Documenter les exports pour traçabilité

### Rapports
- Générer des rapports réguliers pour le suivi
- Utiliser les alertes pour la gestion proactive
- Archiver les rapports pour l'historique

## Sécurité

- Accès restreint aux administrateurs
- Validation côté serveur de tous les uploads
- Limitation des types de fichiers acceptés
- Logs des opérations d'import/export
- Vérification des permissions avant traitement

## Performance

- Traitement par lots pour les gros imports
- Pagination des exports volumineux
- Cache des rapports fréquemment utilisés
- Compression des fichiers de téléchargement

## Maintenance

- Nettoyage régulier des fichiers temporaires
- Archivage des anciens rapports
- Mise à jour des modèles selon les besoins
- Monitoring des performances d'import/export

## Support

Pour toute question ou problème :
1. Vérifier la documentation
2. Consulter les exemples dans les modèles
3. Contacter l'équipe technique
4. Signaler les bugs via le système de tickets
