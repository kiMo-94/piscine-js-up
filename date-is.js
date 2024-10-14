function isValid(d){
    // Check if input is a Date object
    if (d instanceof Date) {
        return !isNaN(Date.parse(d));
    }

    // Check if input is a number (timestamp)
    if (typeof d === 'number') {
        return !isNaN(d) && isFinite(d); // Check if it's a valid finite number
    }

    // If input is a string, try to parse it as a date
    if (typeof d === 'string') {
        return false; // Valid date strings return a valid timestamp
    }

    // For any other input types, return false (e.g. undefined, objects, NaN)
    return false;
}
// console.log(isValid('2013-01-01'));
// console.log(isValid(new Date('')));
// console.log(isValid(new Date()));
// console.log(isValid(new Date('2013-01-01')));
// console.log(isValid(''));
// console.log(isValid('NaN'));

function isAfter(d1, d2){
    return Date.parse(d1) > Date.parse(d2);
}
// console.log("isAfter:\n", isAfter('2016-01-01', '2015-01-01'));
// console.log("isAfter:\n", isAfter('2016-01-01', '2017-01-01'));

function isBefore(d1, d2){
    return Date.parse(d1) < Date.parse(d2);
}
// console.log("isBefore:\n", isBefore('2016-01-01', '2015-01-01'));
// console.log("isBefore:\n", isBefore('2016-01-01', '2017-01-01'));

function isFuture(d){
    //find today's date with the Date constructor
    const today = new Date();

    //when comparing to a date object, can't use Date.parse(d) as it is in milliseconds
    //using getTime to get time from both and compare
    return d.getTime() > today.getTime();
}
// console.log("isFuture\n", isFuture('2023-01-01'))

function isPast(d){
    //find today's date with the Date constructor, getting a Date object
    const today = new Date();

    //when comparing to a date object, can't use Date.parse(d) as it is in milliseconds
    //using getTime to get time from both and compare
    return d.getTime() < today.getTime();
}
// console.log("isPast\n", isPast('2026-01-01'));

