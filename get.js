
const src = { nested: { key: 'peekaboo' } }
const path = 'nested.key'


function get(src, path) {

    let parts = path.split(".");
    let obj = parts[0];
    let key = parts[1];

    // console.log(obj)
    // console.log(key)
    return obj[key];
    // return path.split(".").reduce(function (obj, key) {
    //     if (obj === undefined) {
    //         return undefined;
    //     }
    //     return obj[key];
    // }, src);
}

// console.log(get(src, path));