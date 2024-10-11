
function get(src, path) {

    return path.split(".").reduce(function (obj, key) {
        if (obj === undefined) {
            return undefined;
        }
        return obj[key];
    }, src);
}

// console.log(get(src, path));
// console.log(get(data, "user.profile.age"));