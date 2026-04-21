# Configuration MySQL pour RAMSYS MAROC E-commerce

## 🗄️ Configuration de la Base de Données

### Étape 1: Créer la base de données dans phpMyAdmin

1. **Ouvrez phpMyAdmin** dans votre navigateur : `http://localhost/phpmyadmin/`

2. **Connectez-vous** avec vos identifiants (généralement `root` sans mot de passe pour XAMPP)

3. **Créez la base de données** :
   - Cliquez sur l'onglet "Bases de données"
   - Dans le champ "Créer une base de données", entrez : `ramsys_maroc_ecommerce`
   - Sélectionnez "Interclassement" : `utf8mb4_unicode_ci`
   - Cliquez sur "Créer"

4. **Alternative via SQL** :
   - Cliquez sur l'onglet "SQL" dans phpMyAdmin
   - Copiez et collez le contenu du fichier `database/create_database.sql`
   - Cliquez sur "Exécuter"

### Étape 2: Configuration des variables d'environnement

Le fichier `.env` est déjà configuré pour XAMPP avec les paramètres :
```
DATABASE_URL="mysql://root@localhost:3306/ramsys_maroc_ecommerce"
```

**Si vous avez un mot de passe root**, modifiez cette ligne :
```
DATABASE_URL="mysql://root:votre_mot_de_passe@localhost:3306/ramsys_maroc_ecommerce"
```

### Étape 3: Exécuter les migrations Prisma

Une fois la base de données créée, exécutez ces commandes dans le terminal :

```bash
# 1. Créer et appliquer la première migration
npx prisma migrate dev --name init

# 2. Peupler la base avec des données d'exemple
npm run db:seed
```

### Étape 4: Vérification

Vérifiez que tout fonctionne :

```bash
# Ouvrir Prisma Studio pour explorer la base de données
npx prisma studio
```

Cela ouvrira une interface web à `http://localhost:5555` pour explorer vos données.

## 📊 Structure de la Base de Données

La base de données contient les tables suivantes :

### Tables Principales
- **users** - Utilisateurs et administrateurs
- **produits** - Catalogue des produits
- **categories** - Catégories et sous-catégories
- **commandes** - Commandes clients
- **commande_items** - Articles des commandes

### Tables de Relations
- **adresses_users** - Adresses de livraison/facturation
- **panier_items** - Panier d'achat
- **favoris** - Liste de souhaits
- **avis** - Avis clients sur les produits

### Tables Marketing
- **promotions** - Codes promo et réductions
- **promotion_produits** - Produits en promotion
- **promotion_commandes** - Promotions appliquées

### Tables Configuration
- **configurations** - Paramètres du site
- **pages** - Pages statiques (CGV, À propos, etc.)
- **articles** - Articles de blog
- **action_logs** - Logs d'activité

## 🔧 Scripts NPM Disponibles

```bash
# Migration et base de données
npm run db:migrate      # Créer et appliquer une migration
npm run db:generate     # Générer le client Prisma
npm run db:seed         # Peupler avec des données d'exemple
npm run db:reset        # Reset complet + seed
npm run db:studio       # Ouvrir Prisma Studio

# Développement
npm run dev             # Démarrer le serveur de développement
npm run build           # Build de production
```

## 👤 Comptes Utilisateurs Créés

Après le seed, ces comptes seront disponibles :

### Administrateur
- **Email** : `admin@ramsysmaroc.com`
- **Mot de passe** : `admin123`
- **Rôle** : ADMIN

### Clients de test
- **Email** : `mohammed.alami@email.com` / `admin123`
- **Email** : `fatima.benali@email.com` / `admin123`
- **Email** : `ahmed.tazi@email.com` / `admin123`

## 🏷️ Données d'Exemple Créées

- **Catégories** : Ordinateurs, Réseaux & Télécom, Accessoires
- **Produits** : MacBook Pro M3, Dell OptiPlex, Router Cisco, etc.
- **Commandes** : Commandes d'exemple avec différents statuts
- **Promotions** : Code promo "PREMIERE10" (-10%)
- **Configuration** : Paramètres de base du site

## 🔍 Dépannage

### Erreur de connexion MySQL
1. Vérifiez que XAMPP/WAMP est démarré
2. Vérifiez que MySQL est en cours d'exécution
3. Testez la connexion dans phpMyAdmin

### Erreur de permissions
1. Vérifiez les droits sur la base de données
2. Essayez de créer un utilisateur dédié :
```sql
CREATE USER 'ramsys_user'@'localhost' IDENTIFIED BY 'mot_de_passe';
GRANT ALL PRIVILEGES ON ramsys_maroc_ecommerce.* TO 'ramsys_user'@'localhost';
FLUSH PRIVILEGES;
```

### Problème de migration
1. Supprimez le dossier `prisma/migrations`
2. Relancez `npx prisma migrate dev --name init`

## 📈 Prochaines Étapes

1. **Testez l'interface admin** : `http://localhost:3001/admin`
2. **Explorez les données** : `npx prisma studio`
3. **Développez les API** : Créez des routes API pour connecter le frontend
4. **Intégrez l'authentification** : NextAuth.js ou solution custom
5. **Ajoutez les paiements** : CMI (Maroc) et PayPal

## 🎯 Migration vers Production

Pour déployer en production :

1. **Créez une base MySQL de production**
2. **Modifiez DATABASE_URL** avec les credentials de production
3. **Exécutez les migrations** : `npx prisma migrate deploy`
4. **Seedez si nécessaire** : `npm run db:seed`

La structure est maintenant prête pour une utilisation complète avec des données réelles !
