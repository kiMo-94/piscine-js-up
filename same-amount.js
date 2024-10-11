
function sameAmount(str, exp1, exp2) {
    let m1 = str.match(new RegExp(exp1.source, "g"));
    let m2 = str.match(new RegExp(exp2.source, "g"));


    if (m1 === null || m2 === null) {
        // console.log("boo")
        return false;
    }
    //
    // console.log(exp1)
    // console.log(exp2)
    // console.log(m1)
    // console.log(m2)

    return m1.length === m2.length;
}

// console.log(sameAmount("qqq qqqq ueb ec", /q /, /qqqqqqq/))
// console.log(sameAmount('hello how are you', /l/, /e/));