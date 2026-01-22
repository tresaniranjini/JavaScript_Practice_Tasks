//Simple multiply function and  the final value need to add c=45;
//a=40;
//b=2;

function multiply(a, b, c) {
   
    let product = a * b;
    
    let finalValue = product + c;
    return finalValue;
}


let a = 40;
let b = 2;
let c = 45;


let result = multiply(a, b, c);
console.log(`The final value is: ${result}`);
