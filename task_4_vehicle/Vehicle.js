export default class Vehicle {
    #name;
    #maxSpeed;

    constructor(name, maxSpeed) {
        this.#name = name;
        this.#maxSpeed = maxSpeed;
    }

    get name() {
        return this.#name
    }

    get maxSpeed() {
        return this.#maxSpeed;
    }

    move() {
        return ` рухається зі швидкістю до ${this.#maxSpeed} км/год`;
    }
    manageCarriages() {
        return `має цілісну незмінну конструкцію`;
    }

    toString() {
        return `[Транспорт] ${this.#name} -> ${this.move()} | ${this.manageCarriages()}`;
    }
}
