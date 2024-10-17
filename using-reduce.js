
function adder(...num){
    return num.reduce((accumulator,currentNum) => accumulator + currentNum, 0)
}

console.log(adder(1,2,3,4,5));

function sumOrMul(...num) {
    return num.reduce((accumulator,currentNum) => {
        if (currentNum % 2 === 0) {
            // console.log("current: ", currentNum, "result (*): ", accumulator * currentNum);
            return accumulator * currentNum;
        }
        else {
            // console.log("current: ", currentNum, "result (+): ", accumulator + currentNum);
            return accumulator + currentNum;
        }
    }, 0)
}

function funcExec(...funcArr) {
    return funcArr.reduce(
        (accumulator, item) => {
            if (typeof item === "function") {
                return item(accumulator, value);
            } else {
                return accumulator;
            }
        },)
}

console.log(sumOrMul(1,2,3,4));