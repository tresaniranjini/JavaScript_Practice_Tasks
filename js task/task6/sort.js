// Write a function that takes an array of objects and a key, and returns a new array sorted based on the values of that key in ascending order.

const people = [
    { name: 'Vix', age: 20 },
    { name: 'Nira', age: 25 },
    { name: 'Charlie', age: 23 }
  ];

  function sortByKey(arr, key) {
    return arr.sort((a, b) => String(a[key]).localeCompare(String(b[key])));
  }

  const sortedByName = sortByKey(people, 'name');
console.log(sortedByName);
