import Employee from './Employee.js';

export default class Manager extends Employee {
    #managementBonus;

    constructor(firstName, lastName, position, baseSalary, managementBonus) {
        super(firstName, lastName, position, baseSalary);
        this.#managementBonus = managementBonus;
    }

    calculateSalary() {
        return this.BaseSalary + this.#managementBonus;
    }
}