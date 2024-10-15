function isFriday(date){
    return getDateDay(date) === 5;
}

function isWeekend(date){
    return getDateDay(date) === (6 || 7);
}

function isLeapYear(date){
    const year = date.getFullYear();

    return ((year % 4 === 0) && (year % 100 !== 0)) || (year % 400 === 0);
}

function isLastDayOfMonth(date){
    const validDate = isValid(date);
    if (!validDate) return false;

    let test = new Date(date.getTime());
    test.setDate(test.getDate() + 1);
    return test.getDate() === 1;
}

function getDateDay(date) {
    const validDate = isValid(date);
    if (!validDate) return false;

    const day = date.getDay();

    //turn last day into a number
    let dayNumber = Number(day);

    // console.log("dayNumber: ", dayNumber);

    // Validate input
    if (dayNumber < 0 ||
        dayNumber > 7) {
        return; // undefined
    }
    return dayNumber;
}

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

console.log(isWeekend(new Date('1929-02-13')));