/**
 * Script de test pour vérifier l'affichage du lien admin dans le header
 * Ce script doit être exécuté dans la console du navigateur sur une page du site
 */

console.log('🧪 Test du lien admin dans le header');

// Fonction pour attendre qu'un élément soit présent
function waitForElement(selector, timeout = 5000) {
  return new Promise((resolve, reject) => {
    const startTime = Date.now();
    
    function check() {
      const element = document.querySelector(selector);
      if (element) {
        resolve(element);
      } else if (Date.now() - startTime > timeout) {
        reject(new Error(`Élément ${selector} non trouvé après ${timeout}ms`));
      } else {
        setTimeout(check, 100);
      }
    }
    
    check();
  });
}

// Test 1: Vérifier la présence du header
async function testHeaderPresence() {
  try {
    const header = await waitForElement('header');
    console.log('✅ Header trouvé:', header);
    return true;
  } catch (error) {
    console.error('❌ Header non trouvé:', error.message);
    return false;
  }
}

// Test 2: Vérifier le statut de session
function testSessionStatus() {
  // Vérifier si NextAuth est disponible
  if (window.__NEXT_DATA__ && window.__NEXT_DATA__.props) {
    console.log('✅ NextAuth session data disponible');
    return true;
  } else {
    console.log('⚠️  NextAuth session data non disponible - normal si pas connecté');
    return false;
  }
}

// Test 3: Vérifier la présence/absence du lien admin
async function testAdminLink() {
  try {
    // Chercher le lien admin dans la barre de contact
    const adminLinkContact = document.querySelector('a[href="/admin"]');
    
    if (adminLinkContact) {
      console.log('✅ Lien admin trouvé dans la barre de contact:', adminLinkContact);
      console.log('   Texte:', adminLinkContact.textContent.trim());
      console.log('   Classes:', adminLinkContact.className);
      return true;
    } else {
      console.log('ℹ️  Lien admin non visible - normal si utilisateur non-admin');
      return false;
    }
  } catch (error) {
    console.error('❌ Erreur lors de la recherche du lien admin:', error);
    return false;
  }
}

// Test 4: Vérifier le lien admin mobile
function testMobileAdminLink() {
  const mobileAdminLink = document.querySelector('nav a[href="/admin"]');
  
  if (mobileAdminLink) {
    console.log('✅ Lien admin mobile trouvé:', mobileAdminLink);
    return true;
  } else {
    console.log('ℹ️  Lien admin mobile non visible - normal si utilisateur non-admin ou menu fermé');
    return false;
  }
}

// Test 5: Simuler une vérification d'API admin
async function testAdminAPI() {
  try {
    const response = await fetch('/api/auth/check-admin', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: 'test@example.com',
        requiredPermission: 'admin_dashboard'
      }),
    });

    if (response.ok) {
      const data = await response.json();
      console.log('✅ API check-admin disponible:', data);
      return true;
    } else {
      console.log('⚠️  API check-admin retourne une erreur:', response.status);
      return false;
    }
  } catch (error) {
    console.error('❌ Erreur API check-admin:', error.message);
    return false;
  }
}

// Exécuter tous les tests
async function runAllTests() {
  console.log('\n🚀 Début des tests du header admin...\n');
  
  const results = {
    header: await testHeaderPresence(),
    session: testSessionStatus(),
    adminLink: await testAdminLink(),
    mobileAdminLink: testMobileAdminLink(),
    adminAPI: await testAdminAPI()
  };
  
  console.log('\n📊 Résultats des tests:');
  console.table(results);
  
  const passedTests = Object.values(results).filter(Boolean).length;
  const totalTests = Object.keys(results).length;
  
  console.log(`\n🎯 Score: ${passedTests}/${totalTests} tests réussis`);
  
  if (passedTests === totalTests) {
    console.log('🎉 Tous les tests sont passés !');
  } else {
    console.log('⚠️  Certains tests ont échoué - vérifiez votre configuration');
  }
  
  return results;
}

// Instructions d'utilisation
console.log(`
📋 Instructions d'utilisation:
1. Ouvrez cette page dans un navigateur
2. Ouvrez les outils de développeur (F12)
3. Collez ce script dans la console
4. Exécutez: runAllTests()

Pour tester avec un utilisateur admin:
1. Connectez-vous avec un compte admin
2. Rechargez la page
3. Relancez: runAllTests()
`);

// Exporter pour utilisation dans la console
if (typeof window !== 'undefined') {
  window.testHeaderAdmin = {
    runAllTests,
    testHeaderPresence,
    testSessionStatus,
    testAdminLink,
    testMobileAdminLink,
    testAdminAPI
  };
}
