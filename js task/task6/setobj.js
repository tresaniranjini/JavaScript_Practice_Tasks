// Write a function that returns a new array containing only the unique elements from an input array.


const inputArray = [1, 2, 2, 3, 4, 4, 5];

function getUniqueElements(arr) {
    return [...new Set(arr)];
}


const uniqueArray = getUniqueElements(inputArray);
console.log(uniqueArray); 
