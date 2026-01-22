// Write a function that sorts an array of strings in alphabetical order.


const strArray = ["banana", "apple", "orange", "grape"];

function sortStringsAlpha(arr) {
    return arr.sort((a, b) => a.localeCompare(b));
}

const sortedArray = sortStringsAlpha(strArray);
console.log(sortedArray); 
