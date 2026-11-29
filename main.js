const numbers = [1,2,3,4,5];

numbers.push(6,7,8 );
console.log(numbers);

numbers.shift()
console.log(numbers)

const evenNumbers = [];
numbers.forEach((num) => {
  if (num % 2 === 0) {
    evenNumbers.push(num);
  }
});
console.log( evenNumbers);


const multiplied = numbers.map((num) => num * 5);
console.log( multiplied);

const sum = numbers.reduce((total, num) => total + num, 0);
const average = sum / numbers.length;
console.log( average);

numbers.sort((a, b) => a - b);
console.log( numbers);






const favorites = [
    {
        name: "Брайан Кренкстон",
        Age:70,
        role: "actor",
    },{
        name:"Майкл Джексон",
        Age:50,
        role:"singer",
    },{
        name:"Доналдь Трамп",
        Age:80,
        role:"president",
    },{
        name:"Неймар",
        Age:34,
        role:"footbaler",
    },{
        name:"Месси",
        Age:39,
        role:"footbaler",
    },{
        name:"Роналдо",
        Age:41,
        role:"footbaler",
    },{
        name:"Вильям ДэФо",
        Age:71,
        role:"actor",
    },{
        name:"Сыйма легенда",
        Age:15,
        role:"legend",
    },{
        name:"Джеки чан",
        Age:72,
        role:"actor",
    },{
        name:"Путин",
        Age:74,
        role:"president"

    }

];

const names = favorites.map((element) =>
     element.name);
console.log(names);

const isarole = favorites.map((element) => {
    return `${element.name} is a ${element.role}`;

});
console.log(isarole)

const oldest = favorites.reduce((max, element) => 
  element.Age > max.Age ? element : max
);

const youngest = favorites.reduce((min, element) => 
  element.Age < min.Age ? element : min
);

const ageDifference = oldest.Age - youngest.Age;

console.log(`Самый старший: ${oldest.name} (${oldest.Age})`);
console.log(`Самый младший: ${youngest.name} (${youngest.Age})`);
console.log(`Разница в возрасте: ${ageDifference}`);

const nesovershennoletnyi = favorites.some((element) => element.Age < 18 );

console.log(nesovershennoletnyi)

const bolshedvadsati = favorites.filter((element) => element.Age > 20);

console.log(bolshedvadsati);