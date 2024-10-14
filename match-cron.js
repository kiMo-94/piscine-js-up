function matchCron(nums, date) {
    let parts = nums.split(" ");
    let numMin = parts[0], dateMin = date.getMinutes();
    let numHour = parts[1], dateHour = date.getHours();
    let numMonth = parts[2], dateMonth = date.getMonth();
    let numYear = parts[3], dateYear = date.getFullYear();
    let numDay = parts[4], dateDay = date.getDay();

    //process numbers that are entered as * (acceptable)
    if (numMin === "*") numMin = dateMin;
    if (numHour === "*") numHour = dateHour;
    if (numMonth === "*") numMonth = dateMonth;
    if (numYear === "*") numYear = dateYear;
    if (numDay === "*") numWeek = dateDay;

    console.log("min", numMin, dateMin)
    console.log("hour", numHour, dateHour)
    console.log("month", numMonth, dateMonth)
    console.log("year", numYear, dateYear)
    console.log("week", numDay, dateDay)

    return (Number(numMin) === Number(dateMin) &&
        Number(numHour) === Number(dateHour) &&
        Number(numMonth) === Number(dateMonth) &&
        Number(numYear) === Number(dateYear) &&
        Number(numDay) === Number(dateDay));
}

// console.log(matchCron('9 * * * *', new Date('2020-05-30 18:09:00')))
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
