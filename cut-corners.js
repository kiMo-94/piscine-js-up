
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

function floor(num) {
    let numToStr = num.toString();

    let arr = numToStr.split('.');

    let firstNum = arr[0];
    let secondNum = arr[1];

    console.log("first: ", firstNum, "\nsecond: ", secondNum);

    let floor;
    if (parseInt(secondNum) > 0) {
        floor = parseInt(firstNum);
    } else {
        floor = parseInt(firstNum);
    }

    return floor;
}

function trunc(num) {
    let arr = num.toString().split('.');

    return parseInt(arr[0]);
}