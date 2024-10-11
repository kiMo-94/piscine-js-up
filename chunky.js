
function chunk(arr, size) {
    let result = [];
    for (let i = 0; i < arr.length; i += size) {
        result.push(arr.slice(i, i + size));
    }
    return result;
}

// console.log(chunky([2, 3, 4, 5, 6, 7, 8, 9], 3));
console.log(chunk(['a', 'b', 'c', 'd'], 2));