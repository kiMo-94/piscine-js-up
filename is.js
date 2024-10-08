
// const is = {}

is.num = (n) => {
    return typeof n === 'number'
}
is.nan = (n) => {
    if (typeof n != 'number') return false
    else return Number.isNaN(n);
}
is.str = (n) => {
    return typeof n === 'string'
}
is.bool = (n) => {
    return typeof n === 'boolean'
}
is.undef = (n) => {
    return typeof n === 'undefined'
}
is.def = (n) => {
    return typeof n != 'undefined'
}
is.arr = (n) => {
    return n.constructor === Array;
}
is.obj = (n) => {
    return n !== null && typeof n === 'object' && n.constructor === Object;
}
is.fun = (n) => {
    return typeof n === 'function';
}
is.num = (n) => {
    if (Boolean(n)) return true
}

is.num = (n) => {
    if (!Boolean(n)) return true
}