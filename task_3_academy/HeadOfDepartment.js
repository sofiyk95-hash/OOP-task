import Person from "./Person.js";
export default class HeadOfDepartment extends Person {
    #meeting;

    constructor(firstName, lastName, tech, meeting) {
        super(firstName, lastName, tech);
        this.#meeting = meeting;
    }
    getSchedule(time) {
        return `о (${time}) проводить важливий созвон (${this.#meeting}) з адміністрацією`;
    }

    toString() {
        return `[Керівник] ${this.firstName} ${this.lastName} -> ${this.getSchedule('10:00')}`;
    }

}