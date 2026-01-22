//Implement a function that takes two sorted arrays and merges them into a single sorted array without using any built-in sorting functions.


  
const array1 = [1, 3, 5, 7];
const array2 = [2, 4, 6, 8];


function mergeSortedArrays(arr1, arr2) {
    let mergedArray = [];
    let i = 0, j = 0;
  
    while (i < arr1.length && j < arr2.length) {
      mergedArray.push(arr1[i] < arr2[j] ? arr1[i++] : arr2[j++]);
    }
  
    return mergedArray.concat(arr1.slice(i)).concat(arr2.slice(j));
  }
  const merged = mergeSortedArrays(array1, array2);
  console.log(merged);
  