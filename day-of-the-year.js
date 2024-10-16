
function dayOfTheYear(date) {
    let days = 1;
    while (!isFirstOfFirst(date)) {
        date.setDate(date.getDate() - 1);
        days++;
    }
    return days;
}

function isFirstOfFirst(date) {
    return date.getDate() === 1 && date.getMonth() === 0;
}