// Étape 1 : Définition de l'interface Vehicle
interface Vehicle {
  make: string;
  model: string;
  year: number;
  start(): void;
}

// Étape 2 : Implémentation de la classe Car
class Car implements Vehicle {
  make: string;
  model: string;
  year: number;

  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  start(): void {
    console.log("Moteur de la voiture démarré");
  }
}

// Étape 3 : Création d'une instance de Car
const maCar = new Car("Toyota", "Corolla", 2023);

// Étape 4 : Appel de la méthode start
maCar.start();
