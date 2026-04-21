#!/usr/bin/env node

/**
 * Script pour tester l'authentification admin
 * Exécuter avec: node test-admin-auth.js
 */

const testUsers = [
  {
    email: 'ahmed.benali@gmail.com',
    role: 'ADMIN',
    expectedAccess: true
  },
  {
    email: 'demo@ramsysmaroc.ma',
    role: 'MANAGER', 
    expectedAccess: true
  },
  {
    email: 'test@ramsysmaroc.com',
    role: 'CLIENT',
    expectedAccess: false
  },
  {
    email: 'nonexistent@test.com',
    role: null,
    expectedAccess: false
  }
];

const BASE_URL = 'http://localhost:3002';

async function testAdminAuth() {
  console.log('🔐 Test de l\'authentification admin\n');

  for (const user of testUsers) {
    console.log(`Testing: ${user.email} (${user.role || 'INCONNU'})`);
    
    try {
      const response = await fetch(`${BASE_URL}/api/auth/check-admin`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          email: user.email,
          permission: 'dashboard'
        }),
      });

      const result = await response.json();
      const hasAccess = result.success;
      
      if (hasAccess === user.expectedAccess) {
        console.log(`✅ ${hasAccess ? 'Accès autorisé' : 'Accès refusé'} (attendu)`);
        if (hasAccess && result.user) {
          console.log(`   Rôle: ${result.user.role}`);
          console.log(`   Permissions: ${result.user.permissions.join(', ')}`);
        }
      } else {
        console.log(`❌ ${hasAccess ? 'Accès autorisé' : 'Accès refusé'} (inattendu)`);
        console.log(`   Attendu: ${user.expectedAccess ? 'autorisé' : 'refusé'}`);
      }

      if (!hasAccess && result.error) {
        console.log(`   Raison: ${result.error}`);
      }
      
    } catch (error) {
      console.log(`❌ Erreur de connexion: ${error.message}`);
    }
    
    console.log('');
  }
}

async function testSpecificPermissions() {
  console.log('🔑 Test des permissions spécifiques\n');
  
  const testCases = [
    { email: 'ahmed.benali@gmail.com', permission: 'utilisateurs', shouldHave: true },
    { email: 'demo@ramsysmaroc.ma', permission: 'utilisateurs', shouldHave: false },
    { email: 'demo@ramsysmaroc.ma', permission: 'dashboard', shouldHave: true },
  ];

  for (const testCase of testCases) {
    console.log(`Testing permission '${testCase.permission}' for ${testCase.email}`);
    
    try {
      const response = await fetch(`${BASE_URL}/api/auth/check-admin`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(testCase),
      });

      const result = await response.json();
      const hasPermission = result.success;
      
      if (hasPermission === testCase.shouldHave) {
        console.log(`✅ ${hasPermission ? 'Permission accordée' : 'Permission refusée'} (attendu)`);
      } else {
        console.log(`❌ ${hasPermission ? 'Permission accordée' : 'Permission refusée'} (inattendu)`);
      }

      if (!hasPermission && result.error) {
        console.log(`   Raison: ${result.error}`);
      }
      
    } catch (error) {
      console.log(`❌ Erreur: ${error.message}`);
    }
    
    console.log('');
  }
}

async function runTests() {
  console.log('🧪 Tests d\'authentification admin RAMSYS MAROC\n');
  
  await testAdminAuth();
  await testSpecificPermissions();
  
  console.log('✨ Tests terminés');
}

// Vérifier que le serveur est accessible
fetch(`${BASE_URL}/api/users`)
  .then(() => {
    console.log('✅ Serveur accessible\n');
    runTests();
  })
  .catch(() => {
    console.log('❌ Serveur non accessible. Assurez-vous que le serveur fonctionne sur le port 3002');
    console.log('   Commande: npm run dev');
  });
