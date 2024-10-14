function isValid(d){
    //return date parsed from the string, otherwise return NaN
    let timestamp = Date.parse(d);

    //if it's NaN, return false
    return isNaN(timestamp) === false;
}

function isAfter(d1, d2){
    return Date.parse(d1) > Date.parse(d2);
}

function isBefore(d1, d2){
    return Date.parse(d1) < Date.parse(d2);
}

function isFuture(d){
    //find today's date with the Date constructor
    const today = new Date();
    return Date.parse(d) > today;
}

function isPast(d){
    const today = new Date();
    return Date.parse(d) < today;
}