// Test simple pour vérifier la redirection admin
console.log('🧪 Test de redirection admin...');

// Simuler une connexion admin
async function testAdminRedirect() {
  try {
    console.log('1. Test de l\'API check-admin...');
    
    const response = await fetch('/api/auth/check-admin', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: 'ahmed.benali@gmail.com',
        permission: 'dashboard'
      }),
    });

    const result = await response.json();
    console.log('Résultat API:', result);

    if (result.success) {
      console.log('✅ API check-admin fonctionne');
      console.log('✅ Utilisateur admin détecté:', result.user.nom);
      console.log('✅ Permissions:', result.user.permissions);
      
      // Test de redirection
      console.log('2. Test de redirection vers /admin...');
      window.location.href = '/admin';
    } else {
      console.log('❌ Échec de vérification admin:', result.error);
    }
  } catch (error) {
    console.log('❌ Erreur:', error);
  }
}

// Exporter pour utilisation dans la console
window.testAdminRedirect = testAdminRedirect;

console.log('Pour tester, tapez: testAdminRedirect()');
