import Car from './Car.js'
import ExpressTrain from './ExpressTrain.js'
import train from './Train.js'

const myCar = new Car("Audi A6", 250, "седан");
const regularTrain = new train("Пасажирський 45", 100, 16);
const intercity = new ExpressTrain("Інтерсіті+", 160, 9, "Преміум");

console.log(`${myCar}`);
console.log(`${regularTrain}`);
console.log(`${intercity}`);