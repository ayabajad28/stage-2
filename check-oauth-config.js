// Vérification simple de la configuration OAuth
const fs = require('fs');

console.log('🔍 Vérification de la configuration OAuth...\n');

// Lire le fichier .env
try {
  const envContent = fs.readFileSync('.env', 'utf8');
  const lines = envContent.split('\n');
  
  let config = {};
  lines.forEach(line => {
    if (line.includes('=') && !line.startsWith('#')) {
      const [key, value] = line.split('=');
      config[key] = value.replace(/"/g, '');
    }
  });

  console.log('📋 Configuration actuelle :');
  console.log('├── NEXTAUTH_URL:', config.NEXTAUTH_URL);
  console.log('├── NEXTAUTH_SECRET:', config.NEXTAUTH_SECRET ? '✅ Défini' : '❌ Manquant');
  console.log('├── GOOGLE_CLIENT_ID:', config.GOOGLE_CLIENT_ID === 'votre_google_client_id' ? '⚠️  Placeholder' : (config.GOOGLE_CLIENT_ID ? '✅ Défini' : '❌ Manquant'));
  console.log('├── GOOGLE_CLIENT_SECRET:', config.GOOGLE_CLIENT_SECRET === 'votre_google_client_secret' ? '⚠️  Placeholder' : (config.GOOGLE_CLIENT_SECRET ? '✅ Défini' : '❌ Manquant'));
  console.log('├── FACEBOOK_CLIENT_ID:', config.FACEBOOK_CLIENT_ID === 'votre_facebook_app_id' ? '⚠️  Placeholder' : (config.FACEBOOK_CLIENT_ID ? '✅ Défini' : '❌ Manquant'));
  console.log('└── FACEBOOK_CLIENT_SECRET:', config.FACEBOOK_CLIENT_SECRET === 'votre_facebook_app_secret' ? '⚠️  Placeholder' : (config.FACEBOOK_CLIENT_SECRET ? '✅ Défini' : '❌ Manquant'));

  console.log('\n🔗 URLs de callback nécessaires :');
  console.log('├── Google : ' + config.NEXTAUTH_URL + '/api/auth/callback/google');
  console.log('└── Facebook : ' + config.NEXTAUTH_URL + '/api/auth/callback/facebook');

  console.log('\n📝 État OAuth :');

  // Google OAuth
  if (config.GOOGLE_CLIENT_ID && config.GOOGLE_CLIENT_ID !== 'votre_google_client_id') {
    console.log('✅ Google OAuth : Configuré et prêt');
  } else {
    console.log('⚠️  Google OAuth : Nécessite configuration');
    console.log('   👉 Voir GOOGLE_OAUTH_SETUP.md pour les instructions');
  }

  // Facebook OAuth
  if (config.FACEBOOK_CLIENT_ID && config.FACEBOOK_CLIENT_ID !== 'votre_facebook_app_id') {
    console.log('✅ Facebook OAuth : Configuré et prêt');
  } else {
    console.log('⚠️  Facebook OAuth : Nécessite configuration');
    console.log('   👉 Voir OAUTH_SETUP.md pour les instructions');
  }

  console.log('\n🚀 Pour configurer Google OAuth :');
  console.log('1. Suivez le guide GOOGLE_OAUTH_SETUP.md');
  console.log('2. Remplacez les valeurs dans .env :');
  console.log('   GOOGLE_CLIENT_ID="123456789-abc.apps.googleusercontent.com"');
  console.log('   GOOGLE_CLIENT_SECRET="GOCSPX-votre_secret"');
  console.log('3. Redémarrez le serveur avec npm run dev');
  console.log('4. Testez sur http://localhost:3001/connexion');

} catch (error) {
  console.error('❌ Erreur lors de la lecture du fichier .env:', error.message);
}

console.log('\n✨ Vérification terminée !');
