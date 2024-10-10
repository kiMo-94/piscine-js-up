
function reverse (arr) {
    let isString;
    if (!Array.isArray(arr)) {
        isString = true;
    }

    let result = [];
    for (let i = arr.length - 1; i >= 0; i--) {
        if (isString) {
            result += arr[i];
        } else {
            result.push(arr[i]);
        }
    }
    return result;
}

console.log(reverse([]));
console.log(reverse("456"));