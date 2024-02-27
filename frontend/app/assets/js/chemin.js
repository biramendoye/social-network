
const nomFichier = 'plyr.js';
const cheminActuel = process.cwd();
console.log(cheminActuel)
const cheminFichier = path.resolve(cheminActuel, nomFichier);

console.log("Chemin absolu du fichier:", cheminFichier);
