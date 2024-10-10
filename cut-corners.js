
function round(num) {
    let numToStr = num.toString();

    let arr = numToStr.split('.');

    let firstNum = arr[0];
    let secondNum = arr[1];
    if (secondNum === undefined) secondNum = "0";

    let rounded;
    if (secondNum[0] < 5) {
        rounded = parseInt(firstNum);
    } else {
        if (firstNum < 0) rounded = parseInt(firstNum)-1;
        else {
            rounded = parseInt(firstNum) + 1;
        }
    }

    return rounded;
}

function ceil(num) {
    let numToStr = num.toString();

    let arr = numToStr.split('.');

    let firstNum = arr[0];
    let secondNum = arr[1];
    if (secondNum === undefined) secondNum = "0";

    let ceiling;
    if (parseInt(secondNum) > 0) {
        if (firstNum > 0){
            ceiling = parseInt(firstNum) + 1;
        } else {
            ceiling = parseInt(firstNum);
        }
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
    if (secondNum === undefined) secondNum = "0";

    let floor;
    if (firstNum < 0) {
        floor = parseInt(firstNum)-1;
    } else {
        floor = parseInt(firstNum);
    }


    return floor;
}

function trunc(num) {
    let arr = num.toString().split('.');

    return parseInt(arr[0]);
}