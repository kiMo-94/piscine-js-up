
function sign(num) {
    if (num > 0) return 1
    else if (num < 0) return -1
    else return 0
}

function sameSign(a, b) {
    return ((a > 0 && b > 0) || (a < 0 && b < 0) || (a === 0 && b === 0));
}

console.log(sameSign(-1, 2))
console.log(sameSign(1, 2))
console.log(sameSign(0, 2))