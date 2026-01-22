// What is a spread operator and write an example

// ... (spread op) allows you to expand or spread iterable objects (like arrays or objects) into individual elements or properties.

// arrary manipulation
const array1 = [1, 2, 3];
const array2 = [4, 5, 6];

const mergedArray = [...array1, ...array2];
console.log(mergedArray);

// Copying an array
const originalArray = [7, 8, 9];
const copiedArray = [...originalArray];
console.log(copiedArray);


// object manipulation

const obj1 = { a: 1, b: 2 };
const obj2 = { b: 3, c: 4 };

const mergedObject = { ...obj1, ...obj2 };
console.log(mergedObject);


// Copying an object
const originalObject = { x: 10, y: 20 };
const copiedObject = { ...originalObject };
console.log(copiedObject);