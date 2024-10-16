
function citiesOnly(mapArr) {
    if (typeof mapArr[0] === 'string'){
        // console.log("string in cities");
        return mapArr.map((item) => item.city);
    } else if (typeof mapArr[0] === "object") {
        // console.log("1")
        return mapArr.map((obj) => {
            // console.log("obj in cities: ", obj);
            // console.log(typeof obj);
            return obj.city;
        });
    }
}

function statesOnly(mapArr) {
    if (typeof mapArr[0] === "object") {
        // console.log("2")
        return mapArr.map((obj) => {
            // console.log("obj in states: ", obj);
            return obj.state;
        });
    } else if (typeof mapArr[0] === 'string'){
        // console.log("string in states");
        return mapArr.map((item) => item.state);
    }
}

// console.log("citiesOnly: ", citiesOnly([
//     {
//         city: 'Los Angeles',
//         temperature: '  101 °F   ',
//     },
//     {
//         city: 'San Francisco',
//         temperature: ' 84 ° F   ',
//     },]));

function upperCasingStates(strArr) {
    return strArr.map(item => {
        let parts = item.split(" ");

        let result = parts.map(part => {
            let firstLetterCap = part.charAt(0).toUpperCase()
            let remainder = part.slice(1);
            return firstLetterCap + remainder;
        });
        // Join the transformed parts back into a single string
        return result.join(" ");
    });

}

// console.log("upperCasingStates: ", upperCasingStates(['alabama', 'new jersey']));

function fahrenheitToCelsius(fahrenheitArr) {
    if (typeof fahrenheitArr[0] === "object") {
        return fahrenheitArr.map(object => {
            let parts = object.temperature.split("°");
            return fToC(parts);
        });
    } else if (typeof fahrenheitArr[0] === 'string') {
        return fahrenheitArr.map(str => {
            let parts = str.split("°");
            return fToC(parts);
        })
    }

}

function fToC(parts){
    const tempF = parts[0];
    let tempC = (tempF - 32) * 5/9;
    return Math.floor(tempC) + "°C";
}

// console.log("fahrenheitToCelsius: ", fahrenheitToCelsius(['68°F', '59°F', '25°F'])); // -> ['20°C', '15°C', '-4°C'])

function trimTemp(objects) {
    return objects.map(object => {
        // return object.temperature.trim().split(" ").join().replaceAll(",", "");
        object.temperature =  object.temperature.trim().split(" ").join("");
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

function tempForecasts(objects) {
    return objects.map(object => {
        // Convert Fahrenheit to Celsius for the individual object
        const tempCelsius = fahrenheitToCelsius([object.temperature])[0]; // [0] because fahrenheitToCelsius returns an array

        // Capitalise city and state
        const cityName = upperCasingStates([object.city])[0]; // [0] to get the single capitalised string
        const stateName = upperCasingStates([object.state])[0]; // [0] for the single state string

        // Return the formatted string for each object
        return `${tempCelsius}elsius in ${cityName}, ${stateName}`;
    })
}

console.log("tempForecasts: ", tempForecasts([
    {
        city: 'pasadena',
        temperature: ' 101 °F',
        state: 'california',
        region: 'West',
    }], [
    {
        city: 'san francisco',
        temperature: ' 101 °F',
        state: 'california',
        region: 'West',
    }]));// -> ['38°Celsius in Pasadena, California']

