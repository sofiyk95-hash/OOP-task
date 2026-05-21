import Employee from './Employee.js';

export default class CEO extends Employee {
    #companyProfit

    constructor(firstName, lastName, position, baseSalary, companyProfit) {
        super(firstName, lastName, position, baseSalary);
        this.#companyProfit = companyProfit;
    }

    calculateSalary() {
        return this.BaseSalary + (this.#companyProfit * 0.2);
    }
}