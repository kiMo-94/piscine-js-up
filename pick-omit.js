// Create two functions which takes an object and a string or array of strings. They should return a new object which:
//
//     pick: contains only those keys which appear in the string or array of strings.
//     omit: contains only those keys which do not match the string, or do not appear in the array of strings.

function pick(obj, arr) {
    let newObject = {};
    for (const [key, value] of Object.entries(obj)) {
        const regex = new RegExp (`^${key}$`);
        if ((typeof arr === "string" && arr.match(regex)) ||
            (Array.isArray(arr) && arr.includes(key))) {
            newObject[key] = value;
        }
    }
    return newObject;
}

function omit(obj, arr) {
    let newObject = {};

    for (const [key, value] of Object.entries(obj)) {
        const regex = new RegExp (`^${key}$`);
        if (!((typeof arr === "string" && arr.match(regex)) ||
            (Array.isArray(arr) && arr.includes(key)))) {
            newObject[key] = value;
        }
    }
    return newObject;
}

let agent = {
    firstName: 'James',
        lastName: 'Bond',
        age: 25,
        email: 'jamesbond@hotmail.com',
};

console.log(pick(agent, ['firstName', 'lastName']));
console.log(omit(agent, ['firstName', 'lastName']));