
function RNA(str) {
    str = str.toUpperCase();
    let result = "";

    for (let i = 0, len = str.length; i < len; i++) {
        if (str[i] === "G") {
            result += "C";
        } else if (str[i] === "C") {
            result += "G";
        } else if (str[i] === "T") {
            result += "A";
        } else if (str[i] === "A") {
            result += "U";
        }
    }
    return result;
}



function DNA(str) {
    str = str.toUpperCase();
    let result = "";

    for (let i = 0, len = str.length; i < len; i++) {
        if (str[i] === "C") {
            result += "G";
        } else if (str[i] === "G") {
            result += "C";
        } else if (str[i] === "A") {
            result += "T";
        } else if (str[i] === "U") {
            result += "A";
        }
    }
    return result;
}

console.log(RNA("TAGC"));
console.log(DNA("AUCG"));