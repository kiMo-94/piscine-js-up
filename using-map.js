
function citiesOnly(mapArr) {
    let resultArr = [];
    mapArr.forEach(item => {
        resultArr.push(item.city);
    })
    return resultArr;
}

console.log("citiesOnly: ", citiesOnly([
    {
        city: 'Los Angeles',
        temperature: '  101 °F   ',
    },
    {
        city: 'San Francisco',
        temperature: ' 84 ° F   ',
    },]));

function upperCasingStates(strArr) {
    let resultArr = [];

    strArr.forEach(item => {
        let resultPart = "";
        let parts = item.split(" ");

        parts.forEach(part => {
            let firstLetterCap = part.charAt(0).toUpperCase()
            let remainder = part.slice(1);
            resultPart += firstLetterCap + remainder + " ";
        });
        resultArr.push(resultPart.trim());
    })
    return resultArr;
}

console.log("upperCasingStates: ", upperCasingStates(['alabama', 'new jersey']));

function fahrenheitToCelsius(fahrenheitArr) {
    let resultArr = [];

    fahrenheitArr.forEach(str => {
        let parts = str.split("°");
        const tempF = parts[0];
        let tempC = (tempF - 32) * 5/9;
        resultArr.push(Math.floor(tempC));
    })

    return resultArr;
}

console.log(fahrenheitToCelsius(['68°F', '59°F', '25°F'])); // -> ['20°C', '15°C', '-4°C'])

function trimTemp(mapArr) {
    let resultArr = [];
    mapArr.forEach(item => {
        resultArr.push(item.city);
    })
    return resultArr;
}
