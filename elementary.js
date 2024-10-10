
function multiply(a, b) {
    let res;
    if (a === 0 || b === 0) {
        res = 0;
    } else {
        if (b < 0) {
            a = -a;
            b = -b;
        }
        res = a + multiply(a, b - 1);
    }
    return res;
}

function divide(a, b) {
    let result;
    if (a === 0) {
        result = 0;
    } else if (b === 1) {
        result = a;
    } else if (b === -1) {
        result = -a;
    } else if (b === 0) {
        return Infinity;
    } else {
        let neg;
        if (a < 0) {
            a = Math.abs(a);
            neg = true;
        }
        if (b < 0) {
            b = Math.abs(b);
            neg ? (neg = false) : (neg = true);
        }
        let count = 0;
        while (a >= b) {
            a -= b;
            count++;
        }
        result = neg ? -count : count;
    }
    return result;
}e

function modulo(num, divisor) {
    return num - multiply(divisor, divide(num, divisor));
}