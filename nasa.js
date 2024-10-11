
function nasa(num) {
    let result = "";

    for (let i = 1; i <= num; i++) {
        if (i % 5 === 0 && i % 3 === 0 ) {
            // console.log("nasa:")
            result += "NASA";
        } else if (i % 3 === 0) {
            // console.log("sa:")
            result += "SA";
        } else if (i % 5 === 0){
            // console.log("na:")
            result += "NA";
        } else {
            // console.log("i: ", i)
            result += i.toString();
        }

        //add spaces between
        if (i !== num) {
            result = result + " ";
        }
    }
    return result;
}

// console.log(nasa(15))