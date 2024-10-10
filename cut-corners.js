
function round(num) {
    let numToStr = num.toString();

    let arr = numToStr.split('.');

    let firstNum = arr[0];
    let secondNum = arr[1];

    let rounded;
    if (secondNum[0] < 5) {
        rounded = parseInt(firstNum);
    } else {
        rounded = parseInt(firstNum) + 1;
    }

    return rounded;
}

function ceil(num) {
    let numToStr = num.toString();

    let arr = numToStr.split('.');

    let firstNum = arr[0];
    let secondNum = arr[1];


    let ceiling;
    if (parseInt(secondNum) > 0) {
        ceiling = parseInt(firstNum) + 1;
    } else {
        ceiling = parseInt(firstNum);
    }

    return ceiling;
}
// console.log("first: ", firstNum, "\nsecond: ", secondNum);
// console.log(ceil(0.667))
// console.log(ceil(1.123))
// console.log(ceil(2.05))