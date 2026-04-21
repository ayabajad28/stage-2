// Script de test pour l'authentification
const fetch = require('node-fetch');

const BASE_URL = 'http://localhost:3001';

async function testRegistration() {
  console.log('🧪 Test d\'inscription...');
  
  const userData = {
    email: 'test@ramsysmaroc.com',
    password: 'Test123!',
    nom: 'Test User',
    telephone: '+212612345678',
    entreprise: 'Test Corp',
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
      console.log('✅ Inscription réussie:', data);
      return userData;
    } else {
      console.log('❌ Erreur d\'inscription:', data);
      return null;
    }
  } catch (error) {
    console.error('❌ Erreur réseau:', error);
    return null;
  }
}

async function testLogin(email, password) {
  console.log('🧪 Test de connexion...');
  
  try {
    const response = await fetch(`${BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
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

async function testGetUsers() {
  console.log('🧪 Test de récupération des utilisateurs...');
  
  try {
    const response = await fetch(`${BASE_URL}/api/users`);
    const data = await response.json();
    
    if (response.ok) {
      console.log('✅ Utilisateurs récupérés:', data);
      return data;
    } else {
      console.log('❌ Erreur récupération utilisateurs:', data);
      return null;
    }
  } catch (error) {
    console.error('❌ Erreur réseau:', error);
    return null;
  }
}

async function runTests() {
  console.log('🚀 Démarrage des tests d\'authentification...\n');
  
  // Test 1: Récupération des utilisateurs existants
  await testGetUsers();
  console.log('\n---\n');
  
  // Test 2: Inscription d'un nouvel utilisateur
  const newUser = await testRegistration();
  console.log('\n---\n');
  
  // Test 3: Connexion avec le nouvel utilisateur
  if (newUser) {
    await testLogin(newUser.email, newUser.password);
  }
  console.log('\n---\n');
  
  // Test 4: Vérification finale des utilisateurs
  await testGetUsers();
  
  console.log('\n✨ Tests terminés !');
}

// Exécuter les tests
runTests().catch(console.error);
