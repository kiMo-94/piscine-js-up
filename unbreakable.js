
function split(str, separator) {
    let resultArr = [];
    let wordCount = 0;

    for (let i = 0; i < str.length; i++) {
        if (i === 0) {
            resultArr.push(str[i]);
            // console.log("push: ", str[i]);
            continue
        }
        if (str[i] !== separator) {
            resultArr[wordCount] += str[i];
            // console.log("++: ", str[i]);

        } else {
            resultArr.push(str[i+1]);
            wordCount++;
            i++;
        }
    }
    return resultArr;
}

// console.log(split('The quick brown', ' '))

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
