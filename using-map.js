
function citiesOnly(mapArr) {
    return mapArr.map((item) => item.city);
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
    return strArr.map(item => {
        let parts = item.split(" ");

        let resultPart = parts.map(part => {
            let firstLetterCap = part.charAt(0).toUpperCase()
            let remainder = part.slice(1);
            return firstLetterCap + remainder;
        });
        // Join the transformed parts back into a single string
        return resultPart.join(" ");
    });

}

console.log("upperCasingStates: ", upperCasingStates(['alabama', 'new jersey']));

function fahrenheitToCelsius(fahrenheitArr) {
    return fahrenheitArr.map(str => {
        let parts = str.split("°");
        const tempF = parts[0];
        let tempC = (tempF - 32) * 5/9;
        return Math.round(tempC);
    })
}

console.log("fahrenheitToCelsius: ", fahrenheitToCelsius(['68°F', '59°F', '25°F'])); // -> ['20°C', '15°C', '-4°C'])

function trimTemp(objects) {
    return objects.map(object => {
        // return object.temperature.trim().split(" ").join().replaceAll(",", "");
        object.temperature =  object.temperature.trim().split(" ").join().replaceAll(",", "");
        return object;
    })
}

console.log("trimTemp: ", trimTemp([
    { city: 'Los Angeles', temperature: '  101 °F   ' },
    { city: 'San Francisco', temperature: ' 84 ° F   ' },
])); /* -> [
  { city: 'Los Angeles', temperature: '101°F' },
  { city: 'San Francisco', temperature: '84°F' },
] */
