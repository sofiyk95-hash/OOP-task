
export default class Person {
    #firstName;
    #lastName;

    constructor(firstName, lastName) {
        this.#firstName = firstName;
        this.#lastName = lastName;

    }
    get firstName() {
        return this.#firstName;
    }
    get lastName() {
        return this.#lastName;
    }

    getSchedule(time) {
        return `о ${time} відпочиває або займається особистими справами`;
    }
    toString() {
        return `[Людина] ${this.firstName} ${this.lastName} -> 
        ${this.getSchedule('10:00')}`;
    }
}
