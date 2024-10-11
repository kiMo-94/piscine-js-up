
function sameAmount(str, exp1, exp2) {
    let m1 = str.match(exp1);
    let m2 = str.match(exp1);

    if (m1 === null || m2 === null) {
        return false;
    }
    return m1.length === m2.length;
}