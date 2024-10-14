function matchCron(nums, date) {
    let parts = nums.split(" ");
    let numMin = parts[0], dateMin = date.getMinutes();
    let numHour = parts[1], dateHour = date.getHours();
    let numDayOfMonth = parts[2], dateDayOfMonth = date.getDate();
    let numMonthOfYear = parts[3], dateMonthOfYear = date.getMonth()+1;
    let numDayOfWeek = parts[4], dateDayOfWeek = date.getDay();

    //process numbers that are entered as * (acceptable)
    if (numMin === "*") numMin = dateMin;
    if (numHour === "*") numHour = dateHour;
    if (numDayOfMonth === "*") numDayOfMonth = dateDayOfMonth;
    if (numMonthOfYear === "*") numMonthOfYear = dateMonthOfYear;
    if (numDayOfWeek === "*") numDayOfWeek = dateDayOfWeek;

    console.log("min", numMin, dateMin)
    console.log("hour", numHour, dateHour)
    console.log("day of month", numDayOfMonth, dateDayOfMonth)
    console.log("month of year", numMonthOfYear, dateMonthOfYear)
    console.log("day of week", numDayOfWeek, dateDayOfWeek)

    return (Number(numMin) === Number(dateMin) &&
        Number(numHour) === Number(dateHour) &&
        Number(numDayOfMonth) === Number(dateDayOfMonth) &&
        Number(numMonthOfYear) === Number(dateMonthOfYear) &&
        Number(numDayOfWeek) === Number(dateDayOfWeek));
}

// console.log(matchCron('* * * 2 *', new Date('2021-02-01 00:00:00')))
// console.log("-----------------------------------------------")
// console.log(matchCron('* * * 10 *', new Date('2024-10-14 00:00:00')))
// console.log(matchCron('* * * * 1', new Date('2020-06-01 00:00:00')))
// console.log(matchCron('9 * * * *', new Date('2020-05-30 19:09:00')))
// console.log(matchCron('9 * * * *', new Date('2020-05-30 18:09:00')))



/*
matchCron('9 * * * *', new Date('2020-05-30 18:09:00')) // -> true
matchCron('9 * * * *', new Date('2020-05-30 19:09:00')) // -> true
matchCron('9 * * * *', new Date('2020-05-30 19:21:00')) // -> false
//         | | | | |
//         | | | | +- Day of the Week   (range: 1-7, 1 is Monday)
//         | | | +--- Month of the Year (range: 1-12)
//         | | +----- Day of the Month  (range: 1-31)
//         | +------- Hour              (range: 0-23)
//         +--------- Minute            (range: 0-59)
*/
