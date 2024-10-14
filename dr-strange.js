function addWeek(date) {
    const secondWeek = {
        0: "Monday",
        1: "Tuesday",
        2: "Wednesday",
        3: "Thursday",
        4: "Friday",
        5: "Saturday",
        6: "Sunday",
        7: "secondMonday",
        8: "secondTuesday",
        9: "secondWednesday",
        10: "secondThursday",
        11: "secondFriday",
        12: "secondSaturday",
        13: "secondSunday",
    };

    /*
    Constant Offset: 62135596800000
    The value 62135596800000 milliseconds represents the number of milliseconds between
    the .NET epoch (January 1, 0001) and the Unix epoch (January 1, 1970).
    //
    By adding this offset, zTime effectively converts the Unix timestamp to a timestamp
    relative to the year 0001.
    */

    let zTime = date.getTime() + 62135596800000;

    /*-----------------------------------------------------

    86,400,000 milliseconds in a day
    (1000 ms/s * 60 s/min * 60 min/hr * 24 hr/day).

    The modulo operation % 14 takes the total number of days and finds the remainder when divided by 14.
    This effectively maps any given date to a position within a two-week (14-day) cycle.
    */
    return secondWeek[(zTime / 86400000) % 14];
}

function timeTravel(date) {
    return new Date(date.date.setHours(date.hour, date.minute, date.second));
}

console.log(addWeek(new Date('0001-01-01'))) // Output: Monday
console.log(addWeek(new Date('0001-01-02'))) // Output: Tuesday
console.log(addWeek(new Date('0001-01-07'))) // Output: Sunday
console.log(addWeek(new Date('0001-01-08'))) // Output: secondMonday
console.log(addWeek(new Date('0001-01-09'))) // Output: secondTuesday

console.log(timeTravel({
    date: new Date('2020-05-29 23:25:22'),
    hour: 21,
    minute: 22,
    second: 22,
}).toString())

// Output: Fri May 29 2020 21:22:22 GMT+0100 (British Summer Time)