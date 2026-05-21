import Primitive from './Primitive.js';

export default class Rectangle extends Primitive {
    #width
    #height
    constructor(x, y, width, height) {
        super(x,y);
        this.#width = width;
        this.#height = height;
    }
    display() {
        console.log(`[Відображення] прямокутник розміром : ${this.#width}*${this.#height}  в координатах (${this.getX()}, ${this.getY()})`);
    }
}