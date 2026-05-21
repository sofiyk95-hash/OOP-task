import Train from "./Train.js";

export default class ExpressTrain extends Train {
    #trainClass;

    constructor(name, maxSpeed, carriagesCount, trainClass) {

        super(name, maxSpeed, carriagesCount);
        this.#trainClass = trainClass;
    }

    move() {
        return `швидкісно мчить між містами`;
    }


    manageCarriages() {
        return `має фіксовані ${this.carriagesCount} вагонів класу "${this.#trainClass}" без можливості розчеплення в дорозі`;
    }

    toString() {
        return `[Експрес] ${this.name} -> ${this.move()} | ${this.manageCarriages()}`;
    }
}