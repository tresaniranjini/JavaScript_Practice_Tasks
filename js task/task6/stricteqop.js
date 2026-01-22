// What is the difference between == and === operators?(Need code example)

// Use == (equality op) when you want to compare values and allow type coercion.
// Use === (strict equality op) when you want to ensure both value and type are the same, avoiding unexpected results due to type conversion.


let num = 5;
let str = '5';

console.log(num == str);  
console.log(num === str);

let obj1 = { name: 'John' };
let obj2 = { name: 'John' };

console.log(obj1 == obj2);   
console.log(obj1 === obj2);

let nullValue = null;
let undefinedValue;

console.log(nullValue == undefinedValue);
console.log(nullValue === undefinedValue);
