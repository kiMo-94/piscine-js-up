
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

// function split(str, separator) {
//     let resultArr = [];
//     let wordCount = 0;
//     let sepCount = 0;
//     // console.log("sep: '",separator,"'")
//     // console.log("starting sep.length: ",separator.length)
//
//     for (let i = 0; i < str.length; i++) {
//         //
//         // console.log("______________________________");
//         // console.log("sep.length: ",separator.length)
//         // console.log("str[i]: '", str[i],"'");
//         // console.log("sepCount: '", sepCount, "'");
//         // console.log("wordCount: '", wordCount, "'");
//         // console.log("resultArr[wordCount]: '", resultArr[wordCount], "'");
//         if (i === 0 && !separator.includes(str[0])) {
//             resultArr.push(str[i]);
//             // console.log("push1: '", str[i], "'");
//             continue
//         }
//
//         //check if the char from string DOES NOT match the char from separator
//         // if (str[i] !== separator[sepCount]) {
//         if (!separator.includes(str[i])) {
//             if (sepCount < separator.length-1) {
//                 // console.log("sepCount++")
//                 sepCount++
//             }
//
//             resultArr[wordCount] += str[i];
//             // console.log("++: ", str[i]);
//
//         } else {
//             if (!(i !== str.length-1)) {
//                 resultArr.push('');
//                 // console.log("push2: '", str[i], "'");
//             } else {
//                 resultArr.push(str[i + separator.length]);
//                 // console.log("push3: '", str[i], "'");
//             }
//             wordCount++;
//             sepCount = 0;
//             i += separator.length;
//
//         }
//     }
//     return resultArr;
// }

// console.log(split('The quick brown', ' '));
// console.log(split('ggg - ddd - b', ' - '));
// console.log(split(',ee,ff,g,', ','));
// console.log(split('rrrr', 'rr'));
//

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

// console.log(join(['Fire', 'Air', 'Water']));
// console.log(join(['Fire', 'Air', 'Water'], ' '));
// console.log(join(['Fire', 'Air', 'Water'], ''));
// console.log(join(['Fire', 'Air', 'Water']));
// console.log(join(['Fire', 'Air', 'Water'], '-'));
