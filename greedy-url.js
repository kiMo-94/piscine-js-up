const data = "qqq http:// qqqq q qqqqq https://something.com/hello qqqqqqq qhttp://example.com/hello?you=something&something=you";
function getURL(dataSet){
    const containsHttp  = /(https?:\/\/\w*.com?\/\S*)/gi;  // 'gi' for global and case-insensitive search
    let arr = dataSet.match(containsHttp)

    if (arr === null || undefined) return [];

    return arr;
}



function greedyQuery(dataSet){

}

console.log(getURL(data));

function notSoGreedy(dataSet){

}

