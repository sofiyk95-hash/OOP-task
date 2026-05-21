export default class Primitive {
    #x
    #y

    constructor(x, y) {
        this.#x = x;
        this.#y = y;
    }

    move(NewX, NewY) {
        this.#x = NewX;
        this.#y = NewY;
        console.log(`[Переміщення] Фігкра перемісттилась на коорінати : (${this.#x}, ${this.#y})`);
    }

    hide() {
        console.log(`[Приховування] Фігура приховалась з екрану `);
    }

    display() {
        console.log(`Якийсь примітив на координатах : (${this.#x}, ${this.#y})`);
    }

    getX() {
        return this.#x;
    }

    getY() {
        return this.#y;
    }


}


