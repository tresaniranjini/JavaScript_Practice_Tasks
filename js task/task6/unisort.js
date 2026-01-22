// Implement a function that finds the second smallest element in an array of integers.


const array = [3, 1, 4, 1, 5, 9];

function findSecondSmallest(arr) {
    if (arr.length < 2) {
        return null; 
    }

    const uniqueSorted = [...new Set(arr)].sort((a, b) => a - b);

    return uniqueSorted.length < 2 ? null : uniqueSorted[1]; 
}

console.log(findSecondSmallest(array));
