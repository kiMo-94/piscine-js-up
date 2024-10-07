
function dogYears(planetName, age) {
    planetName = planetName.toString().toLowerCase();

    switch (planetName) {
        case 'earth':
            return Math.round(age/31557600*7*100)/100;
        case 'mercury':
            return Math.round(age/31557600/0.2408467*7*100)/100;
        case 'venus':
            return Math.round(age/31557600/0.61519726*7*100)/100;
        case 'mars':
            return Math.round(age/31557600/1.8808158*7*100)/100;
        case 'jupiter':
            return Math.round(age/31557600/11.862615*7*100)/100;
        case 'saturn':
            return Math.round(age/31557600/29.447498*7*100)/100;
        case 'uranus':
            return Math.round(age/31557600/84.016846*7*100)/100;
        case 'neptune':
            return Math.round(age/31557600/164.79132*7*100)/100;
        default:
            console.log(`Sorry, planet ${planetName} doesn't exist :(`);
    }
}

// console.log(dogYears('earth', 1000000000));
// console.log(dogYears('Mercury', 2134835688));
