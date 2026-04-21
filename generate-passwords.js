const bcrypt = require('bcrypt');

// Fonction pour hasher un mot de passe
async function hashPassword(password) {
  const saltRounds = 12;
  const hash = await bcrypt.hash(password, saltRounds);
  return hash;
}

// Fonction pour vérifier un mot de passe
async function verifyPassword(password, hash) {
  return await bcrypt.compare(password, hash);
}

// Génération des mots de passe pour les comptes de test
async function generatePasswords() {
  console.log('🔐 Génération des mots de passe hashés...\n');
  
  const passwords = [
    { user: 'Admin (ahmed.benali@gmail.com)', password: 'admin123' },
    { user: 'Manager (demo@ramsysmaroc.ma)', password: 'manager123' },
    { user: 'Client (test@ramsysmaroc.com)', password: 'client123' }
  ];
  
  for (const item of passwords) {
    const hash = await hashPassword(item.password);
    console.log(`${item.user}:`);
    console.log(`  Mot de passe: ${item.password}`);
    console.log(`  Hash: ${hash}\n`);
  }
}

// Vérification des mots de passe existants
async function checkExistingPasswords() {
  console.log('🔍 Vérification des mots de passe existants...\n');
  
  const existingHashes = {
    'ahmed.benali@gmail.com': '$2b$12$p6/9qPzaBPDUie94FING8eeFS3wQD0/ciAIcFz72wAo4jbE/lUvZW',
    'demo@ramsysmaroc.ma': '$2b$12$Xh94uJIGcYASqXL//e5D2eIXPoLKlt1KyYEZBS0Ck7zBU19KHAabq',
    'test@ramsysmaroc.com': '$2b$12$NlRiehrm7fjNyqN.ShVt2uSUqrfeO3Vn0jnuzmxlnga99vaeipjO.'
  };
  
  const testPasswords = ['admin123', 'manager123', 'client123', 'password', '123456', 'admin', 'test'];
  
  for (const [email, hash] of Object.entries(existingHashes)) {
    console.log(`Utilisateur: ${email}`);
    for (const password of testPasswords) {
      const isValid = await verifyPassword(password, hash);
      if (isValid) {
        console.log(`  ✅ Mot de passe trouvé: ${password}`);
      }
    }
    console.log('');
  }
}

// Exécution
async function main() {
  console.log('='.repeat(60));
  console.log('    GÉNÉRATEUR DE MOTS DE PASSE RAMSYS MAROC');
  console.log('='.repeat(60));
  console.log('');
  
  await checkExistingPasswords();
  await generatePasswords();
  
  console.log('='.repeat(60));
  console.log('Pour utiliser ces mots de passe, copiez les hash générés');
  console.log('et remplacez-les dans le fichier users.json');
  console.log('='.repeat(60));
}

main().catch(console.error);
