# RAMSYS MAROC - Site E-commerce

Site e-commerce moderne pour RAMSYS MAROC, spécialisé dans les solutions informatiques et réseaux à Marrakech.

## 🌟 Fonctionnalités

### Pages Principales
- **Page d'accueil** : Bannière professionnelle, catégories de produits, témoignages
- **Catalogue produits** : Ordinateurs, Réseau & Télécom, Accessoires & fournitures
- **Pages produit** : Images HD, fiches techniques, prix, disponibilité
- **Panier et commande** : Multiples méthodes de paiement et livraison
- **Espace client** : Historique commandes, suivi livraison, SAV
- **Dashboard admin** : Gestion produits, commandes, statistiques

### Fonctionnalités Spéciales
- 🇲🇦 **Adapté au marché marocain** : Dirham (MAD), livraison Marrakech
- 💬 **Support WhatsApp** : Intégration directe pour le support client
- 💳 **Paiements locaux** : CMI, PayPal, virement, paiement à la livraison
- 🎁 **Promotions** : -10% première commande, livraison gratuite >999 DH
- 📱 **Design responsive** : Optimisé mobile, tablette et desktop

## 🛠️ Technologies

- **Framework** : Next.js 15 avec App Router
- **Language** : TypeScript
- **Styling** : Tailwind CSS
- **Icons** : Lucide React
- **UI Components** : Headless UI
- **Package Manager** : npm

## 🚀 Installation et Développement

### Prérequis
- Node.js 18+ 
- npm ou yarn

### Installation
```bash
# Cloner le projet
git clone [URL_DU_REPO]
cd ramsys-maroc-ecommerce

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

Le site sera accessible sur [http://localhost:3000](http://localhost:3000)

### Scripts disponibles
```bash
npm run dev          # Serveur de développement
npm run build        # Build de production
npm run start        # Serveur de production
npm run lint         # Linter ESLint
```

## 📁 Structure du Projet

```
src/
├── app/                 # Pages Next.js App Router
│   ├── layout.tsx      # Layout principal
│   └── page.tsx        # Page d'accueil
├── components/         # Composants React
│   ├── Header.tsx      # En-tête du site
│   ├── Footer.tsx      # Pied de page
│   ├── HeroSection.tsx # Section bannière
│   ├── CategoriesSection.tsx # Catégories produits
│   └── TestimonialsSection.tsx # Témoignages
├── lib/                # Utilitaires et helpers
│   ├── utils.ts        # Fonctions utilitaires
│   └── data.ts         # Données d'exemple
├── types/              # Types TypeScript
│   └── index.ts        # Définitions des types
└── styles/             # Styles globaux
    └── globals.css     # CSS global

public/
├── images/             # Images statiques
│   └── products/       # Images des produits
└── ...                 # Autres assets
```

## 🎨 Design System

### Couleurs Principales
- **Bleu primaire** : `blue-600` - Identité RAMSYS
- **Vert** : `green-500` - WhatsApp, succès, livraison
- **Rouge** : `red-500` - Promotions, alertes
- **Gris** : `gray-xxx` - Textes, backgrounds

### Typographie
- **Titres** : Font Geist Sans, bold
- **Corps de texte** : Font Geist Sans, regular
- **Code** : Font Geist Mono

## 📱 Pages à Implémenter

### Phase 1 (Actuelle)
- [x] Page d'accueil avec sections principales
- [x] Header avec navigation et recherche
- [x] Footer avec informations contact
- [x] Sections : Hero, Catégories, Témoignages

### Phase 2 (Prochaine)
- [ ] Pages catalogue par catégorie
- [ ] Pages détail produit
- [ ] Système de panier
- [ ] Pages de checkout
- [ ] Espace client
- [ ] Dashboard admin

### Phase 3 (Future)
- [ ] Système de recherche avancée
- [ ] Système de filtres
- [ ] Notifications en temps réel
- [ ] Optimisations SEO avancées
- [ ] PWA (Progressive Web App)

## 🌍 Internationalisation

Le site est conçu pour le marché marocain :
- **Langue** : Français (fr-FR)
- **Devise** : Dirham marocain (MAD)
- **Formats** : Dates et nombres selon les standards français
- **Localisation** : Marrakech, Maroc

## 📞 Support et Contact

Pour toute question technique ou commerciale :
- **Email** : contact@ramsysmaroc.ma
- **Téléphone** : +212 524 XX XX XX
- **WhatsApp** : Intégré dans le site
- **Adresse** : Marrakech, Maroc

## 📄 Licence

© 2024 RAMSYS MAROC. Tous droits réservés.
