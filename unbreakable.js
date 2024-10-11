
function split(str, sep) {
    // Split a given string using a multi-character separator
    // and return an array of the results.
    if (sep === null) {
        sep = ",";
    }
    let result = [];
    if (sep === "") {
        for (let i = 0; i < str.length; i++) {
            result.push(str[i]);
        }
        return result;
    }
    let end = str.indexOf(sep);
    while (end > -1) {
        end = str.indexOf(sep);
        if (end === -1) {
            break;
        }
        result.push(str.slice(0, end));
        str = str.slice(end + sep.length);
    }
    result.push(str);
    return result;
}

function join(arr, separator = undefined) {
    let resultStr = "";
    let wordCount = 0;

    for (let i = 0; i < arr.length; i++) {

        resultStr += arr[i];
        // console.log("0 ++: ", arr[i]);

        wordCount++;
        if (wordCount === arr.length) {
            break
        }

        if (separator === undefined) {
            resultStr += ',';
            // console.log(",: ");
        } else {
            resultStr += separator;
        }
    }
    return resultStr;
}