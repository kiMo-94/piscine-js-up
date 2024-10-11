
function ionOut(str) {
    const regex = /(?<=(t))(ion)/g

    return str.replace(regex, function () {
        return "";
    });
}

console.log(ionOut("blue motion motion"));