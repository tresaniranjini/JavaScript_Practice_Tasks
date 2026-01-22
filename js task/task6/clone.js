//  How do you clone an object?


const original = { name: 'Nira', age: 25 };

// object.assign() which creates copy of an object.
const clone1 = Object.assign({}, original);

// using flat objects using nested structure.
const clone2 = { ...original };

// Using JSON.parse() and JSON.stringify() which make deep copy and clone nested objects. 
const clone3 = JSON.parse(JSON.stringify(original));

// Using StructuredClone() which makes deep copy and suitable for objects types like Date, Map, Set, etc.
const clone4 = structuredClone(original);

console.log(clone1);
console.log(clone2);
console.log(clone3);
console.log(clone4);