
function nasa(num) {
    let result = "";

    for (let i = 0; i <= num; i++) {
        if (i % 3 === 0) {
            result += "NASA";
        } else if (i % 5 === 0) {
            result += "SA";
        } else if (i % 5 && i % 3 === 0 ) {
            result += "NA";
        }
    }
    return result;
}