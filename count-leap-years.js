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

function countLeapYears(d) {
    console.log("d", d)
    if (!d instanceof Date) return false;

    const date = Date.parse(d);

    const year = date.getFullYear();
    return year/4;
}



console.log(countLeapYears(2025));