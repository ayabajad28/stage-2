// Créer un utilisateur de démonstration français
const fetch = require('node-fetch');

const BASE_URL = 'http://localhost:3001';

async function createDemoUser() {
  console.log('🇫🇷 Création d\'un utilisateur de démonstration français...');
  
  const userData = {
    email: 'demo@ramsysmaroc.ma',
    password: 'Demo2025!',
    nom: 'Youssef Benali',
    telephone: '+212524123456',
    entreprise: 'RAMSYS MAROC SARL',
    secteur: 'informatique'
  };

  try {
    const response = await fetch(`${BASE_URL}/api/auth/register-mock`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });

    const data = await response.json();
    
    if (response.ok) {
      console.log('✅ Utilisateur démo créé avec succès !');
      console.log('📧 Email: demo@ramsysmaroc.ma');
      console.log('🔑 Mot de passe: Demo2025!');
      console.log('');
      console.log('🚀 Vous pouvez maintenant tester la connexion sur :');
      console.log('   http://localhost:3001/connexion');
      console.log('');
      return userData;
    } else {
      if (data.error && data.error.includes('existe déjà')) {
        console.log('ℹ️  L\'utilisateur démo existe déjà');
        console.log('📧 Email: demo@ramsysmaroc.ma');
        console.log('🔑 Mot de passe: Demo2025!');
      } else {
        console.log('❌ Erreur:', data.error);
      }
      return null;
    }
  } catch (error) {
    console.error('❌ Erreur réseau:', error);
    return null;
  }
}

createDemoUser().catch(console.error);
