export default class Employee {
    #firstName
    #lastName
    #position
    #BaseSalary

    constructor(firstName, lastName, position, baseSalary) {
        this.#firstName = firstName;
        this.#lastName = lastName;
        this.#position = position;
        this.#BaseSalary = baseSalary;
    }

    get FirstName() {
        return this.#firstName;
    }

    get LastName() {
        return this.#lastName;
    }

    get position() {
        return this.#position;
    }

    get BaseSalary() {
        return this.#BaseSalary;
    }

    calculateSalary() {
        return this.#BaseSalary;
    }

    toString() {
        return `${this.#position} ${this.#firstName} ${this.#lastName} | Загальна ЗП: ${this.calculateSalary()} грн`;
    }
}