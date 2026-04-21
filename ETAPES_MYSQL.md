# 🗄️ GUIDE D'INSTALLATION BASE DE DONNÉES MYSQL

## ✅ État Actuel
- ✅ Dépendances MySQL installées (mysql2, prisma, bcryptjs)
- ✅ Schéma Prisma configuré pour MySQL
- ✅ Fichier .env configuré pour XAMPP
- ✅ Script de seed prêt avec données d'exemple
- ✅ Client Prisma généré

## 🚀 Étapes à Suivre

### 1. Vérifiez XAMPP/WAMP
1. **Démarrez XAMPP Control Panel**
2. **Démarrez Apache et MySQL**
3. **Vérifiez phpMyAdmin** : `http://localhost/phpmyadmin/`

### 2. Créez la Base de Données
Dans phpMyAdmin :
1. Cliquez sur "Bases de données"
2. Nom : `ramsys_maroc_ecommerce`
3. Interclassement : `utf8mb4_unicode_ci`
4. Cliquez "Créer"

### 3. Testez la Connexion
Exécutez dans le terminal PowerShell :
```powershell
cd "c:\Users\lenovo\ramsys maroc\ramsys-maroc-ecommerce"
npx tsx scripts/test-mysql.ts
```

### 4. Créez les Tables
Si la connexion fonctionne :
```powershell
npx prisma migrate dev --name init
```

### 5. Peuplez avec des Données
```powershell
npx tsx prisma/seed.ts
```

### 6. Explorez la Base de Données
```powershell
npx prisma studio
```

## 🔧 En cas de Problème

### Si MySQL ne se connecte pas :
1. Vérifiez que MySQL est démarré dans XAMPP
2. Testez avec phpMyAdmin
3. Vérifiez le port 3306

### Si erreur de permissions :
Modifiez dans `.env` :
```
DATABASE_URL="mysql://root:votre_mot_de_passe@localhost:3306/ramsys_maroc_ecommerce"
```

### Si la base n'existe pas :
Créez-la manuellement dans phpMyAdmin ou via SQL :
```sql
CREATE DATABASE ramsys_maroc_ecommerce CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

## 📊 Données Créées Après le Seed

- **👤 Admin** : admin@ramsysmaroc.com / admin123
- **🛒 5 Produits** : MacBook Pro, Dell OptiPlex, Router Cisco, etc.
- **🏷️ 7 Catégories** : Ordinateurs, Réseaux, Accessoires + sous-catégories
- **📦 1 Commande** : Exemple avec MacBook Pro
- **🎯 1 Promotion** : Code "PREMIERE10" (-10%)
- **⚙️ Configuration** : Paramètres de base du site

## 🎯 Résultat Final

Une fois terminé, vous aurez :
- Une base MySQL complète avec toutes les tables
- Des données d'exemple réalistes
- Un compte admin fonctionnel
- Interface d'administration connectée à la vraie base de données

## 📈 Prochaines Étapes

1. **Tester l'admin** : `http://localhost:3001/admin`
2. **Créer les API routes** pour connecter le frontend
3. **Ajouter l'authentification** NextAuth.js
4. **Intégrer les paiements** CMI/PayPal

La base de données MySQL est maintenant prête à remplacer les données simulées de l'interface d'administration !
