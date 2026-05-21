import Worker from './Worker.js';
import Manager from './Manager.js';
import CEO from './CEO.js';

const staff = [
    new Worker('Іван', 'Петров', 'Робітник', 20000, 5000),
    new Manager('Людмила', 'Сидорова', 'Керівник цеху', 35000, 8000),
    new Manager('Ганна', 'Коваль', 'Начальник відділу', 50000, 15000),
    new CEO('Софія', 'Морозюк', 'Керівник підприємства', 80000, 400000)
];
console.log("=== ВІДОМОСТЬ НАРАХУВАННЯ ЗАРПЛАТНІ ===");
staff.forEach(employee => {
    console.log(`${employee}`)
})