
function ionOut(str) {
    const containsIon  = /\b\w*(?<=(t))ion\w*\b/gi;  // 'gi' for global and case-insensitive search
    const containsTion = /(?<=(t))(ion)/g
    let result = [];

    let arr = str.match(containsIon)
    if (arr === null || undefined) return [];

    // console.log(arr)
    arr.forEach((item) => {
        // console.log("1", item)
        result.push(item.replace(containsTion, function () {
            return "";
        }));
        // console.log("2", item)
    })

    return result;

}

console.log(ionOut("blue blowtion motion"));
console.log(ionOut("promotion, provision"));