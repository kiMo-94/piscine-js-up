
function longWords (arr) {
    return arr.every(word => typeof word === "string" && word.length >= 5);
}

// console.log(longWords(["word1", "wrd2", "word3"]));
// console.log(longWords(["word1", "word2", "word3"]));

function oneLongWords(arr) {
    return arr.some(word => typeof word === "string" && word.length >= 10 );
}

// console.log(oneLongWords(["word1", "word2", "word3"]));
// console.log(oneLongWords(["wordWordWord1", "word2", "word3"]));

function noLongWords(arr) {
    return arr.every(word => typeof word === "string" && word.length < 7);
}

// console.log(noLongWords(["wordWordWord1", "word2", "word3"]));
// console.log(noLongWords(["word1", "word2", "word3"]));