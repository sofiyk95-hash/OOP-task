import Person from "./Person.js";

export default class Student extends Person {
    #subject;

    constructor(firstName, lastName, subject) {
        super(firstName, lastName);
        this.#subject = subject;
    }

    getSchedule(time) {
        return `o (${time}) підключається до Zoom та вчить ${this.#subject}`;
    }

    toString() {
        return `[Студент] ${this.firstName} ${this.lastName} -> ${this.getSchedule('10:00')}`;
    }
}