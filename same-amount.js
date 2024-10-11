
function sameAmount(str, exp1, exp2) {
    let m1 = str.match(exp1);
    let m2 = str.match(exp2);


    if (m1 === null || m2 === null) {
        return false;
    }

    // console.log(m1)
    // console.log(m2)

    return m1 === m2;
}

// console.log(sameAmount("qqq qqqq ueb ec", /q /, /qqqqqqq/))