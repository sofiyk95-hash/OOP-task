import Person from "./Person.js";

export default class Teacher extends Person {
    #tech;

    constructor(firstName, lastName, tech) {
        super(firstName, lastName);
        this.#tech = tech;
    }

    getSchedule(time) {
        return `o (${time}) підключається до Zoom та викладає ${this.#tech}`;
    }
    toString() {return `[Викладач] ${this.firstName} ${this.lastName} -> ${this.getSchedule('10:00')}`;}
}