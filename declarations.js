const escapeStr = '`\\,/,",\'';
const arr = [4,'2'];
const obj = {
    str: 'string1',
    num: 0,
    bool: false,
    undef: undefined,
};
const nested = {
    arr: [4, undefined, '2'],
    obj: {
        str: 'string2',
        num: 1,
        bool: true,
    },
}
const frozenObjects = [nested.arr, nested.obj, nested];

frozenObjects.forEach(object => {
    Object.freeze(object);
});