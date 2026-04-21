// Test simple de redirection admin - Sans erreurs d'hydratation
console.log('🔧 Test de redirection admin simplifié...');

// Test rapide de l'API
async function quickAdminTest() {
  console.log('1. Test API check-admin...');
  
  try {
    const response = await fetch('/api/auth/check-admin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'ahmed.benali@gmail.com',
        permission: 'dashboard'
      })
    });
    
    const result = await response.json();
    console.log('Résultat:', result);
    
    if (result.success) {
      console.log('✅ API fonctionne - Redirection vers /admin...');
      window.location.href = '/admin';
    } else {
      console.log('❌ Accès refusé:', result.error);
    }
  } catch (error) {
    console.log('❌ Erreur:', error);
  }
}

// Test de la session NextAuth
function checkSession() {
  console.log('2. Vérification session NextAuth...');
  
  // Essayer d'obtenir la session depuis l'objet global
  if (window.__NEXT_DATA__) {
    console.log('Next.js data:', window.__NEXT_DATA__.props);
  }
  
  // Vérifier les cookies de session
  const cookies = document.cookie;
  console.log('Cookies:', cookies.includes('next-auth') ? 'Session NextAuth trouvée' : 'Pas de session NextAuth');
}

// Test complet
async function testRedirection() {
  console.log('🚀 Test complet de redirection admin...\n');
  
  checkSession();
  await quickAdminTest();
}

// Fonction pour forcer la redirection
function forceRedirect() {
  console.log('🔄 Redirection forcée vers /admin...');
  window.location.href = '/admin';
}

// Export global
window.testRedirection = testRedirection;
window.forceRedirect = forceRedirect;
window.quickAdminTest = quickAdminTest;

console.log('Commandes disponibles:');
console.log('- testRedirection() : Test complet');
console.log('- quickAdminTest() : Test API seulement'); 
console.log('- forceRedirect() : Redirection forcée');
