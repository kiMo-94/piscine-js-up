const person = {
    name: 'Rick',
    age: 77,
    country: 'US',
}
const clone1 = person;
const clone2 = person;
let samePerson = Object.freeze({ ...person});

person.age++;
person.country = 'FR';


console.log(clone1.age); // Output: '78'
console.log(clone2.age); // Output: '78'
console.log(samePerson.age); // Output: '77'