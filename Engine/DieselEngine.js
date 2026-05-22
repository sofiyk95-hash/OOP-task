import {InternalCombustionEngine} from './InternalCombustionEngine.js';

export class DieselEngine extends InternalCombustionEngine {
    #injectionPressure

    constructor(power, efficiency, cylinderCount, injectionPressure) {
        super(power, efficiency, cylinderCount, 'diesel');
        this.#injectionPressure = injectionPressure;
    }
    calculateFuelConsumptionPerHour(workload = 1) {
        const DIESEL_CONSUMPTION_PER_KW = 0.21; // Коэффициент дизеля менее прожорлив

        const baseConsumption = (this.power * DIESEL_CONSUMPTION_PER_KW) / this.efficiency;
        return Number((baseConsumption * workload).toFixed(2));
    }
    get injectionPressure() {
        return this.#injectionPressure;
    }
    getDescription() {
        return `${super.getDescription()}, Тиск впорскування: ${this.injectionPressure} бар`;
    }
}