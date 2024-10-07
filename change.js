// const sourceObject = {
//     num: 42,
//     bool: true,
//     str: 'some text',
//     log: console.log,
// }

function get(a) {
    return sourceObject[a];
}

console.log(get('num'));
console.log(get('bool'));
console.log(get('str'));
console.log(get('log'));