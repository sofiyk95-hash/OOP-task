import Primitive from './Primitive.js';

export default class Circle extends Primitive {
    #radius;

    constructor(x, y, radius) {
        super(x, y);
        this.#radius = radius;
    }

    display() {
        console.log(`Коло з радіусом ${this.#radius} на координатах: (${this.getX()}, ${this.getY()})`);
    }
}
