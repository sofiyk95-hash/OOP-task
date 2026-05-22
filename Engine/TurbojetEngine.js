import {Engine} from './Engine.js';

export class TurbojetEngine extends Engine {
    #thrust;
    #bypassRatio;

    constructor(power, efficiency, thrust, bypassRatio = 0) {
        super(power, efficiency);
        this.#thrust = thrust;
        this.#bypassRatio = bypassRatio;
    }

    get thrust() {
        return this.#thrust;
    }

    get bypassRatio() {
        return this.#bypassRatio;
    }

    calculateFuelConsumptionPerHour(workload = 1) {
        const TURBINE_CONSUMPTION_PER_KW = 0.18;
        const baseConsumption = (this.power * TURBINE_CONSUMPTION_PER_KW) / this.efficiency;
        return Number((baseConsumption * workload).toFixed(2));
    }


    getDescription() {
        return `${super.getDescription()}, Тяга: ${this.thrust} кН, Двоконтурність: ${this.bypassRatio}`;
    }
}