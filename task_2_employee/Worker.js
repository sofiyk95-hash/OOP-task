import Employee from './Employee.js';

export default class Worker extends Employee {
    #bonus

    constructor(firstName, lastName, position, baseSalary, bonus) {
        super(firstName, lastName, position, baseSalary);
        this.#bonus = bonus;
    }

    calculateSalary() {
        return this.BaseSalary + this.#bonus;
    }
}