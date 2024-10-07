
function dogYears(planetName, age) {
    planetName = planetName.toString().toLowerCase();

    switch (planetName) {
        case 'earth':
            return (parseInt(age/31557600*7).toFixed(2));
        case 'mercury':
            return (parseInt(age/31557600*0.2408467*7).toFixed(2));
        case 'venus':
            return (parseInt(age/31557600*0.61519726*7).toFixed(2));
        case 'mars':
            return (parseInt(age/31557600*1.8808158*7).toFixed(2));
        case 'jupiter':
            return (parseInt(age/31557600*11.862615*7).toFixed(2));
        case 'saturn':
            return (parseInt(age/31557600*29.447498*7).toFixed(2));
        case 'uranus':
            return (parseInt(age/31557600*84.016846*7).toFixed(2));
        case 'neptune':
            return (parseInt(age/31557600*164.79132*7).toFixed(2));
        default:
            console.log(`Sorry, planet ${planetName} doesn't exist :(`);
    }
}

console.log(dogYears('earth', 1000000000))
console.log(dogYears('Mercury', 1000000000))
