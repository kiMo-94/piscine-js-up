function isValid(d){
    //return date parsed from the string, otherwise return NaN
    let timestamp = Date.parse(d);

    //if it's NaN, return false
    return isNaN(timestamp) !== false;
}
console.log(isValid('2013-01-01'))
// console.log(isValid(''))
// console.log(isValid('NaN'))

function isAfter(d1, d2){
    return Date.parse(d1) > Date.parse(d2);
}
// console.log("isAfter:\n", isAfter('2016-01-01', '2015-01-01'))
// console.log("isAfter:\n", isAfter('2016-01-01', '2017-01-01'))

function isBefore(d1, d2){
    return Date.parse(d1) < Date.parse(d2);
}
// console.log("isBefore:\n", isBefore('2016-01-01', '2015-01-01'))
// console.log("isBefore:\n", isBefore('2016-01-01', '2017-01-01'))

function isFuture(d){
    //find today's date with the Date constructor
    const today = new Date();
    return Date.parse(d) > today;
}
// console.log("isFuture\n", isFuture('2023-01-01'))

function isPast(d){
    //find today's date with the Date constructor
    const today = new Date();
    return Date.parse(d) < today;
}
// console.log("isPast\n", isPast('2026-01-01'))

