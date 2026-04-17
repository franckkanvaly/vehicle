"use strict";
// Étape 2 : Implémentation de la classe Car
class Car {
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    start() {
        console.log("Moteur de la voiture démarré");
    }
}
// Étape 3 : Création d'une instance de Car
const maCar = new Car("Toyota", "Corolla", 2023);
// Étape 4 : Appel de la méthode start
maCar.start();
