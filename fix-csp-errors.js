#!/usr/bin/env node

/**
 * Script pour diagnostiquer et corriger les erreurs CSP
 * Exécuter avec: node fix-csp-errors.js
 */

const fs = require('fs');
const path = require('path');

console.log('🔍 Diagnostic des erreurs CSP...\n');

// 1. Vérifier la configuration Next.js
const nextConfigPath = path.join(__dirname, 'next.config.js');
if (fs.existsSync(nextConfigPath)) {
  console.log('✅ next.config.js trouvé');
  const content = fs.readFileSync(nextConfigPath, 'utf8');
  
  if (content.includes('Content-Security-Policy')) {
    console.log('✅ CSP configuré dans next.config.js');
  } else {
    console.log('❌ CSP non configuré dans next.config.js');
  }
  
  if (content.includes('NODE_ENV === \'development\'')) {
    console.log('✅ Configuration différentielle dev/prod détectée');
  } else {
    console.log('⚠️  Configuration CSP identique pour dev et prod');
  }
} else {
  console.log('❌ next.config.js non trouvé');
}

// 2. Vérifier les variables d'environnement
const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
  console.log('✅ .env trouvé');
  const envContent = fs.readFileSync(envPath, 'utf8');
  
  if (envContent.includes('NODE_ENV')) {
    console.log('✅ NODE_ENV configuré');
  } else {
    console.log('⚠️  NODE_ENV non configuré dans .env');
  }
} else {
  console.log('⚠️  .env non trouvé');
}

// 3. Vérifier le package.json pour les scripts
const packagePath = path.join(__dirname, 'package.json');
if (fs.existsSync(packagePath)) {
  console.log('✅ package.json trouvé');
  const packageContent = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
  
  if (packageContent.scripts) {
    console.log('Scripts disponibles:');
    Object.keys(packageContent.scripts).forEach(script => {
      console.log(`  - ${script}: ${packageContent.scripts[script]}`);
    });
  }
}

console.log('\n🔧 Solutions recommandées:');
console.log('1. Redémarrer le serveur de développement:');
console.log('   npm run dev');
console.log('\n2. Si les erreurs persistent, nettoyer le cache:');
console.log('   rm -rf .next');
console.log('   npm run dev');
console.log('\n3. Pour désactiver temporairement CSP en développement,');
console.log('   commenter la section headers() dans next.config.js');
console.log('\n4. Vérifier la console du navigateur pour des erreurs spécifiques');

console.log('\n📋 Informations de débogage:');
console.log(`Node.js version: ${process.version}`);
console.log(`Plateforme: ${process.platform}`);
console.log(`Architecture: ${process.arch}`);
console.log(`Répertoire de travail: ${process.cwd()}`);
