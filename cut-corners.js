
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