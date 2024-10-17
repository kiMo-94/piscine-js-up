
function forEach(array, func) {
    for (let i = 0; i < array.length; i++) {
        func(array[i]);
    }
}

// console.log(forEach([1, 2, 3], console.log()));