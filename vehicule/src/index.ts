
// Définition de l'interface Véhicule
interface Véhicule {
  make: string;
  model: string;
  year: number;
  start(): void;
}

// Classe Voiture qui implémente Véhicule
class Voiture implements Véhicule {
  make: string;
  model: string;
  year: number;

  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  start(): void {
    console.log("Car engine started");
  }
}

// Création d’une instance
const maVoiture = new Voiture("Peugeot", "208", 2023);

// Appel de la méthode
maVoiture.start(); // Affichera "Car engine started"
console.log(`Ma voiture est une ${maVoiture.make} ${maVoiture.model} de l'année ${maVoiture.year}.`);
// Affichera "Ma voiture est une Peugeot 208 de l'année 2023."
// Fin du code