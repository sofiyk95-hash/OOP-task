
import { Engine } from './Engine.js';

export class InternalCombustionEngine extends Engine {
    #cylinderCount;
    #fuelType;

    constructor(power, efficiency, cylinderCount, fuelType = 'petrol') {
        super(power, efficiency);
        this.#cylinderCount = cylinderCount;
        this.#fuelType = fuelType;
    }
    get cylinderCount() { return this.#cylinderCount; }
    get fuelType() { return this.#fuelType; }

    calculateFuelConsumptionPerHour(workload = 1) {
        const FUEL_CONSUMPTION_PER_KW = 0.25;
        const baseConsumption = (this.power * FUEL_CONSUMPTION_PER_KW) / this.efficiency;
        return Number((baseConsumption * workload).toFixed(2));
    }
    getDescription() {
        return `${super.getDescription()}, Циліндрів: ${this.cylinderCount}, Тип палива: ${this.fuelType}`;
    }

}