// Test de connexion avec un utilisateur existant
const fetch = require('node-fetch');

const BASE_URL = 'http://localhost:3001';

async function testExistingUserLogin() {
  console.log('🧪 Test de connexion avec utilisateur existant...');
  
  try {
    const response = await fetch(`${BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: 'test@ramsysmaroc.com',
        password: 'Test123!'
      }),
    });

    const data = await response.json();
    
    if (response.ok) {
      console.log('✅ Connexion réussie:', data);
      return data;
    } else {
      console.log('❌ Erreur de connexion:', data);
      return null;
    }
  } catch (error) {
    console.error('❌ Erreur réseau:', error);
    return null;
  }
}

// Test avec un mauvais mot de passe
async function testBadPassword() {
  console.log('🧪 Test de connexion avec mauvais mot de passe...');
  
  try {
    const response = await fetch(`${BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: 'test@ramsysmaroc.com',
        password: 'MauvaisMotDePasse'
      }),
    });

    const data = await response.json();
    
    if (response.ok) {
      console.log('❌ Connexion devrait avoir échoué:', data);
    } else {
      console.log('✅ Rejet correct:', data);
    }
  } catch (error) {
    console.error('❌ Erreur réseau:', error);
  }
}

async function runLoginTests() {
  console.log('🚀 Tests de connexion...\n');
  
  await testExistingUserLogin();
  console.log('\n---\n');
  
  await testBadPassword();
  
  console.log('\n✨ Tests de connexion terminés !');
}

runLoginTests().catch(console.error);
