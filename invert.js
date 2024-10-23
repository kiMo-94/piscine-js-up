// Create a function named invert which takes an object and returns a new one with its keys and values inverted.

function invert(obj) {
    let newObject = {};
    for (const [key, value] of Object.entries(obj)) {
        newObject[value] = key;
    }
    return newObject;
}

console.log(invert({ f: 5}));
console.log(invert({ f: 5, __proto__: { d: 6 } }));