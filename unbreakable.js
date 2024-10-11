
// function split(str, separator) {
//     let resultArr = [];
//     let wordCount = 0;
//
//     for (let i = 0; i < str.length; i++) {
//         if (i === 0) {
//             resultArr.push(str[i]);
//             // console.log("push: ", str[i]);
//             continue
//         }
//         if (str[i] !== separator) {
//             resultArr[wordCount] += str[i];
//             // console.log("++: ", str[i]);
//
//         } else {
//             resultArr.push(str[i+1]);
//             wordCount++;
//             i++;
//         }
//     }
//     return resultArr;
// }

function split(str, separator) {
    let resultArr = [];
    let wordCount = 0;
    let sepCount = 0;
    console.log("sep: '",separator,"'")
    console.log("starting sep.length: ",separator.length)

    for (let i = 0; i < str.length; i++) {

        console.log("______________________________");
        console.log("sep.length: ",separator.length)
        console.log("str[i]: '", str[i],"'");
        console.log("sepCount: '", sepCount, "'");
        console.log("wordCount: '", wordCount, "'");
        console.log("resultArr[wordCount]: '", resultArr[wordCount], "'");
        if (i === 0) {
            resultArr.push(str[i]);
            console.log("push: ", str[i]);
            continue
        }
        if (str[i] !== separator[separator.length - sepCount]) {
            if (sepCount < separator.length) {
                sepCount++
            }

            resultArr[wordCount] += str[i];
            console.log("++: ", str[i]);

        } else {
            // if (i === str.length-1) {
            //     break
            // }
            resultArr.push(str[i + separator.length]);
            wordCount++;
            sepCount = 0;
            i += separator.length;
            console.log("push: ", str[i]);
        }
    }
    return resultArr;
}

console.log(split('The quick brown', ' '))
console.log(split('ggg - ddd - b', ' - '))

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
// console.log(join(['Fire', 'Air', 'Water'], '-'));
