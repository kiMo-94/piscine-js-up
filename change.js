// const sourceObject = {
//     num: 42,
//     bool: true,
//     str: 'some text',
//     log: console.log,
// }

function get(a) {
    return sourceObject[a];
}

function set(key, value) {
    sourceObject[key] = parseInt(value);
    return sourceObject[key];
}

// console.log(set('num', 23));
// console.log(set('num', '33'));
