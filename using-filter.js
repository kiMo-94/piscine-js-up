function filterShortStateName(strArr) {
    return strArr.filter((state) => state.length < 7);
}
console.log(filterShortStateName(["Arizona","Florida", "Idaho", "Texas", "Indiana", "California", "Ohio", "Hawaii", "Oregon", "Utah"]));

function filterStartVowel(strArr) {
    return strArr.filter(state => /^[aeiou]/ig.test(state));
}
console.log(filterStartVowel(["Arizona","Florida", "Idaho", "Texas", "Indiana", "California", "Ohio", "Hawaii", "Oregon", "Utah"]));

function filter5Vowels(strArr) {
    return strArr.filter((state) => state.match(/[aeiou]/gi).length >= 5);
}
console.log(filter5Vowels(["Arizona","Florida", "Idaho", "Texas", "Indiana", "California", "Ohio", "Hawaii", "Oregon", "Utah"]));

function filter1DistinctVowel(strArr) {
    return strArr.filter(
        (item) => new Set(item.toLowerCase().match(/[aeiou]/gi)).size === 1
    );}
console.log(filter1DistinctVowel(["Arizona","Florida", "Alabama", "Idaho", "Texas", "Indiana", "California", "Ohio", "Hawaii", "Oregon", "Utah"]));

function multiFilter(objArr) {
    return objArr.filter((item) => {
        let capital = item.capital.length >= 8;
        let name = !/^[aeiou]/i.test(item.name);
        let tag = /[aeiou]/i.test(item.tag);
        let region = item.region !== "South";
        return capital && name && tag && region;
    });
}

console.log(multiFilter(["Arizona","Florida", "Alabama", "Idaho", "Texas", "Indiana", "California", "Ohio", "Hawaii", "Oregon", "Utah"]));
