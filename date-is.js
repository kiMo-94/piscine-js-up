
function isValid(d){
    let timestamp = Date.parse(d);

    if (isNaN(timestamp) === false) {
        return new Date(timestamp);
    }
    return true;
}

function isAfter(d1, d2){

}

function isBefore(d1, d2){

}

function isFuture(d){

}

function isPast(d){

}