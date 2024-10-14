
function countLeapYears(date) {
    // console.log("d", date)
    if (!date instanceof Date) return false;

    const year = date.getFullYear();
    return Math.floor(year/4);
}

