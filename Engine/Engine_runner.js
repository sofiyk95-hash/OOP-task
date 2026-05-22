
import { Engine } from './Engine.js';
import { InternalCombustionEngine } from './InternalCombustionEngine.js';
import { DieselEngine } from './DieselEngine.js';
import { TurbojetEngine } from './TurbojetEngine.js';

// 1. Создаем базовый двигатель (параметры: мощность кВт, эффективность 0-1)
const genericEngine = new Engine(100, 0.85);

// 2. Создаем ДВС (мощность, эффективность, количество цилиндров, тип топлива)
const petrolEngine = new InternalCombustionEngine(150, 0.40, 4, 'petrol');

// 3. Создаем Дизельный двигатель (мощность, efficiency, цилиндры, давление впрыска в бар)
const dieselEngine = new DieselEngine(200, 0.45, 6, 2000);

// 4. Создаем Турбореактивный двигатель (мощность, efficiency, тяга в кН, двухконтурность)
const turbojetEngine = new TurbojetEngine(5000, 0.35, 80, 0.8);

console.log('====== ТЕСТ ПАСПОРТІВ ДВИГУНІВ (getDescription) ======');
console.log('Базовый:  ', genericEngine.getDescription());
console.log('Бензин ДВС:', petrolEngine.getDescription());
console.log('Дизель ДВС:', dieselEngine.getDescription());
console.log('Турбина:  ', turbojetEngine.getDescription());

console.log('\n====== ТЕСТ РОЗХІД ПАЛИВА ЗА ГОДИНУ (calculateFuelConsumptionPerHour) ======');
// Считаем расход при стандартной нагрузке (workload = 1)
console.log(`Базовый двигатель:   ${genericEngine.calculateFuelConsumptionPerHour()} л/ч`);
console.log(`Бензиновый (100%):   ${petrolEngine.calculateFuelConsumptionPerHour(1)} л/ч`);
console.log(`Дизельный (100%):    ${dieselEngine.calculateFuelConsumptionPerHour(1)} л/ч`);
console.log(`Турбореактивный:     ${turbojetEngine.calculateFuelConsumptionPerHour(1)} л/ч`);

console.log('\n====== ТЕСТ ПОЛІМОРФІЗМУ  ======');
// Закидываем все двигатели в один массив, чтобы показать ментору полиморфизм в действии
const fleet = [petrolEngine, dieselEngine, turbojetEngine];

// Проходимся циклом по разным двигателям и вызываем ОДИНАКОВЫЕ методы
fleet.forEach((engine, index) => {
    console.log(`\nДвигатель №${index + 1}:`);
    console.log(`  Инфо: ${engine.getDescription()}`);
    // Считаем расход на половинную мощность (workload = 0.5)
    console.log(`  Расход при 50% нагрузке: ${engine.calculateFuelConsumptionPerHour(0.5)} л/ч`);
});