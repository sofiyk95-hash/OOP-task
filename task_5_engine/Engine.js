export class Engine {
    #power;
    #efficiency;

    constructor(power, efficiency) {
        this.#power = power;
        this.#efficiency = efficiency;
    }

    get power() {
        return this.#power;
    }


    get efficiency() {
        return this.#efficiency;
    }

    calculateFuelConsumptionPerHour(workload = 1) {
        return 0;
    }
    getDescription() {
        return `Потужність: ${this.power} кВт, Ефективність: ${this.efficiency * 100}%`;
    }
}