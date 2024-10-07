// const person = {
//     name: 'Rick',
//     age: 77,
//     country: 'US',
// };
let samePerson = person;
const clone1 = Object.freeze({ ...person});
const clone2 = Object.freeze({ ...person});

person.age++;
person.country = 'FR';


console.log(clone1.age); // Output: '77'
console.log(clone2.age); // Output: '77'
console.log(samePerson.age); // Output: '78'