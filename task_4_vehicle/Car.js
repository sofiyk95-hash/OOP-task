import Vehicle from "./Vehicle.js";

export default class Car extends Vehicle {
    #bodyType;
    constructor(name,maxSpeed,bodyType) {
        super(name,maxSpeed);
        this.#bodyType = bodyType;
    }
    move() {
        return `їде по шосе, шурхіт коліс кузова типу ${this.#bodyType}`;
    }
    toString() {
        return `[Автомобіль] ${this.name} -> ${this.move()} | ${this.manageCarriages()}`;
    }
}