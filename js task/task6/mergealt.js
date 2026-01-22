// Implement a function that merges two arrays into a single array, alternating elements from each array.

const array1 = [1, 3, 5, 7, 9];
const array2 = [2, 4, 6, 8, 10];

function mergeAlternate(arr1, arr2) {
    const merged = [];
    const maxLength = Math.max(arr1.length, arr2.length);

    for (let i = 0; i < maxLength; i++) {
        if (i < arr1.length) {
            merged.push(arr1[i]);
        }
        if (i < arr2.length) {
            merged.push(arr2[i]);
        }
    }

    return merged;
}


console.log(mergeAlternate(array1, array2));
