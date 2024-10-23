// Create a function named invert which takes an object and returns a new one with its keys and values inverted.

function invert(obj) {
    let newObject = {};
    for (let key in obj) {
        newObject[obj[key]] = key;
    }
    return newObject;
}