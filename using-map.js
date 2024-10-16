
function citiesOnly(mapArr) {
    if (typeof mapArr[0] === 'string'){
        return mapArr.map((item) => item.city);
    } else if (typeof mapArr[0] === "object") {
        return mapArr.map((obj) => {
            return obj.city;
        });
    }
}

function statesOnly(mapArr) {
    if (typeof mapArr[0] === "object") {
        return mapArr.map((obj) => {
            return obj.state;
        });
    } else if (typeof mapArr[0] === 'string'){
        return mapArr.map((item) => item.state);
    }
}

function upperCasingStates(strArr) {
    return strArr.map(item => {
        let parts = item.split(" ");

        let result = parts.map(part => {
            let firstLetterCap = part.charAt(0).toUpperCase()
            let remainder = part.slice(1);
            return firstLetterCap + remainder;
        });
        return result.join(" ");
    });

}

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

function trimTemp(objects) {
    return objects.map(object => {
        // return object.temperature.trim().split(" ").join().replaceAll(",", "");
        object.temperature =  object.temperature.trim().split(" ").join("");
        return object;
    })
}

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
