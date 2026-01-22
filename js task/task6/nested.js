// Write a JavaScript program to find the largest element in a nested array.

function findLargestElement(arr) {
    let largest = -Infinity; 

    for (let element of arr) {
        if (Array.isArray(element)) {
           
            largest = Math.max(largest, findLargestElement(element));
        } else if (typeof element === 'number') {

            largest = Math.max(largest, element);
        }
    }

    return largest;
}

const nestedArray = [3, [5, 12, [15, 6]], [9, [2, 14]], 7];

const largestElement = findLargestElement(nestedArray);
console.log(`The largest element is: ${largestElement}`); 
