function isFriday(date){
    return getDateDay(date) === 5;
}
// console.log(isFriday(new Date('2024, 10, 25')));
// console.log(isFriday(new Date()));

function isWeekend(date){
    return getDateDay(date) === 6 || 7;
}
// console.log(isWeekend(new Date('2024, 10, 19')));

function isLeapYear(date){
    const year = date.getFullYear();

    return ((year % 4 === 0) && (year % 100 !== 0)) || (year % 400 === 0)
}
// console.log("Leap Year? 2025: ", isLeapYear(new Date('2025, 10, 19')));
// console.log("Leap Year?: 2028", isLeapYear(new Date('2028, 10, 19')));
// console.log("Leap Year?: 2032", isLeapYear(new Date('2032, 10, 19')));
// console.log("Leap Year?: 2036", isLeapYear(new Date('2036, 10, 19')));
// console.log("Leap Year?: 2000", isLeapYear(new Date('2000, 10, 19')));
// console.log("Leap Year?: 2000", isLeapYear(new Date('2000, 10, 19')));
// console.log("Leap Year?: 2000", isLeapYear(new Date('2000, 10, 19')));
// console.log("Leap Year?: 2034", isLeapYear(new Date('2034, 10, 19')));
// console.log("Leap Year?: 2031", isLeapYear(new Date('2031, 10, 19')));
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
    // console.log("dayNumber is: ", dayNumber)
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
