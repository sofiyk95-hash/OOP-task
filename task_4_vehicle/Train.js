import Vehicle from "./Vehicle.js";

export default class Train extends Vehicle {
    #carriagesCount;
    constructor(name, maxSpeed,carriagesCount) {
        super(name, maxSpeed);
       this.#carriagesCount = carriagesCount;
    }
    get carriagesCount() {
        return this.#carriagesCount;
    }
    move() {
        return `стукає колесами по рейках`;
    }
    manageCarriages() {
        return `дозволяє відчепити або додати вагони (зараз у складі: ${this.#carriagesCount})`;
    }
    toString() {
        return `[Потяг] ${this.name} -> ${this.move()} | ${this.manageCarriages()}`;
    }
}
