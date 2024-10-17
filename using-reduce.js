
function adder(arr, value){
    return arr.reduce((accumulator,currentNum) => accumulator + currentNum,
        value === undefined ? 0 : value);
}

function sumOrMul(arr, value) {
    return arr.reduce((accumulator,currentNum) => {
        if (currentNum % 2 === 0) {
            // console.log("current: ", currentNum, "result (*): ", accumulator * currentNum);
            return accumulator * currentNum;
        }
        else {
            // console.log("current: ", currentNum, "result (+): ", accumulator + currentNum);
            return accumulator + currentNum;
        }
    }, value === undefined ? 0 : value)
}

console.log(sumOrMul([1, 2, 3, 5, 8], 5))

function funcExec(funcArr, value) {
    return funcArr.reduce(
        (accumulator, item) => {
            if (typeof item === "function") {
                return item(accumulator, value);
            } else {
                return accumulator;
            }
        }, value === undefined ? 0 : value)
}
