import * as XLSX from 'xlsx';
import { writeFileSync } from 'fs';
import { join } from 'path';

// Test simple de création d'un fichier Excel de test
const testData = [
  {
    sku: 'TEST-001',
    nom: 'Produit de test 1',
    description: 'Description du produit de test 1',
    prix: 100.50,
    prixAchat: 80.00,
    stock: 10,
    seuilStock: 5,
    categorie: 'computers',
    marque: 'TestBrand',
    modele: 'TestModel1',
    garantie: '2 ans',
    poids: 1.5,
    dimensions: '30x20x5',
    tags: 'test,produit,exemple',
    actif: true
  },
  {
    sku: 'TEST-002',
    nom: 'Produit de test 2',
    description: 'Description du produit de test 2',
    prix: 250.75,
    prixAchat: 200.00,
    stock: 5,
    seuilStock: 2,
    categorie: 'network-telecom',
    marque: 'TestBrand',
    modele: 'TestModel2',
    garantie: '1 an',
    poids: 2.0,
    dimensions: '40x30x8',
    tags: 'test,réseau,équipement',
    actif: true
  }
];

// Générer un fichier Excel de test
const generateTestFile = () => {
  const workbook = XLSX.utils.book_new();
  
  // Créer les en-têtes
  const headers = [
    'SKU',
    'Nom',
    'Description',
    'Prix (MAD)',
    'Prix d\'achat (MAD)',
    'Stock',
    'Seuil de stock',
    'Catégorie',
    'Marque',
    'Modèle',
    'Garantie',
    'Poids (kg)',
    'Dimensions (LxHxP cm)',
    'Tags (séparés par virgule)',
    'Actif (true/false)'
  ];

  // Créer les données
  const rows = testData.map(item => [
    item.sku,
    item.nom,
    item.description,
    item.prix,
    item.prixAchat,
    item.stock,
    item.seuilStock,
    item.categorie,
    item.marque,
    item.modele,
    item.garantie,
    item.poids,
    item.dimensions,
    item.tags,
    item.actif
  ]);

  // Combiner en-têtes et données
  const wsData = [headers, ...rows];
  
  // Créer la feuille
  const worksheet = XLSX.utils.aoa_to_sheet(wsData);
  
  // Ajouter la feuille au classeur
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Produits');
  
  // Générer le fichier
  const buffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'buffer' });
  
  return buffer;
};

// Exporter le fichier de test
const buffer = generateTestFile();

// Sauvegarder le fichier de test
const outputPath = join(process.cwd(), 'test-import-products.xlsx');
writeFileSync(outputPath, buffer);

console.log('Fichier Excel de test généré avec succès:', outputPath);
