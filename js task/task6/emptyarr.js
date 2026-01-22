// How do you empty a JavaScript array?

// Initial array
let arr1 = [1, 2, 3];
console.log('Original arr1:', arr1);

// 1. Setting Length to 0
arr1.length = 0;
console.log('After setting length to 0:', arr1);

// Re-initialize for demonstration
arr1 = [1, 2, 3];

// 2. Using the splice() method
arr1.splice(0, arr1.length);
console.log('After using splice():', arr1);

// Re-initialize for demonstration
arr1 = [1, 2, 3];

// 3. Using pop() in a loop
while (arr1.length > 0) {
    arr1.pop();
}
console.log('After using pop() in a loop:', arr1);

// Re-initialize for demonstration
arr1 = [1, 2, 3];

// 4. Reassigning to a new empty array
arr1 = [];
console.log('After reassigning to a new array:', arr1);


