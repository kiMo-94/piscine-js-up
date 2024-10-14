Date.prototype.getWeek = function() {
    let oneJan = new Date(this.getFullYear(),0,1);
    let today = new Date(this.getFullYear(),this.getMonth(),this.getDate());
    let dayOfYear = ((today - oneJan + 86400000)/86400000);
    return Math.ceil(dayOfYear/7)
};

function matchCron(nums, date) {
    let parts = nums.split(" ");
    let numMin = parts[0], dateMin = date.getMinutes();
    let numHour = parts[1], dateHour = date.getHours();
    let numMonth = parts[2], dateMonth = date.getMonth();
    let numYear = parts[3], dateYear = date.getFullYear();
    let numWeek = parts[4], dateWeek = date.getWeek();

    //process numbers that are entered as * (acceptable)
    if (numMin === "*") numMin = dateMin;
    if (numHour === "*") numHour = dateHour;
    if (numMonth === "*") numMonth = dateMonth;
    if (numYear === "*") numYear = dateYear;
    if (numWeek === "*") numWeek = dateWeek;

    console.log("min", numMin, dateMin)
    console.log("hour", numHour, dateHour)
    console.log("month", numMonth, dateMonth)
    console.log("year", numYear, dateYear)
    console.log("week", numWeek, dateWeek)

    return (Number(numMin) === Number(dateMin) &&
        Number(numHour) === Number(dateHour) &&
        Number(numMonth) === Number(dateMonth) &&
        Number(numYear) === Number(dateYear) &&
        Number(numWeek) === Number(dateWeek));
}

console.log(matchCron('9 * * * *', new Date('2020-05-30 18:09:00')))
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
