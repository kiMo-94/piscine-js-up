
function citiesOnly(arr) {
    let resultArr = [];
    arr.forEach(item => {
        resultArr.push(item.city);
    })
    return resultArr;
}

/*
citiesOnly([
  {
    city: 'Los Angeles',
    temperature: '  101 °F   ',
  },
  {
    city: 'San Francisco',
    temperature: ' 84 ° F   ',
  },])
// -> ['Los Angeles', 'San Francisco']
 */