// Test rapide de redirection admin - Sans CSP
console.log('🚀 Test de redirection admin sans CSP...');

// Test direct de redirection
function testDirectRedirect() {
    console.log('1. Test redirection directe vers /admin...');
    window.location.href = '/admin';
}

// Test avec page de connexion
function testLoginRedirect() {
    console.log('2. Test redirection via page de connexion...');
    window.location.href = '/connexion?redirect=/admin';
}

// Test de l'API admin
async function testAdminAPI() {
    console.log('3. Test API admin...');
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
        console.log('Résultat API:', result);
        
        if (result.success) {
            console.log('✅ API fonctionne - Utilisateur admin confirmé');
            return true;
        } else {
            console.log('❌ Accès refusé:', result.error);
            return false;
        }
    } catch (error) {
        console.log('❌ Erreur API:', error);
        return false;
    }
}

// Test complet
async function runFullTest() {
    console.log('🧪 Test complet de l\'authentification admin...\n');
    
    // Test API
    const apiWorking = await testAdminAPI();
    
    if (apiWorking) {
        console.log('✅ API admin fonctionne');
        console.log('🔄 Lancement de la redirection vers /admin...');
        setTimeout(() => {
            window.location.href = '/admin';
        }, 2000);
    } else {
        console.log('❌ Problème avec l\'API admin');
        console.log('🔄 Redirection vers page de connexion...');
        setTimeout(() => {
            window.location.href = '/connexion?redirect=/admin';
        }, 2000);
    }
}

// Export des fonctions
window.testDirectRedirect = testDirectRedirect;
window.testLoginRedirect = testLoginRedirect;
window.testAdminAPI = testAdminAPI;
window.runFullTest = runFullTest;

console.log('Commandes disponibles:');
console.log('- runFullTest() : Test complet avec redirection');
console.log('- testDirectRedirect() : Redirection directe vers /admin');
console.log('- testLoginRedirect() : Redirection vers connexion admin');
console.log('- testAdminAPI() : Test API seulement');

// Lancer automatiquement le test complet après 3 secondes
setTimeout(() => {
    console.log('🔄 Lancement automatique du test dans 3 secondes...');
    console.log('Pour annuler, tapez: clearTimeout()');
}, 1000);

const autoTest = setTimeout(() => {
    runFullTest();
}, 3000);

window.cancelAutoTest = () => clearTimeout(autoTest);
