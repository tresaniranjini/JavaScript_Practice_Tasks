//How to check the type via javascript, write a program for how we will find the boolean & number ?

function checkType(value) {
    if (typeof value === 'boolean') {
        console.log(`${value} is a boolean.`);
    } else if (typeof value === 'number') {
        console.log(`${value} is a number.`);
    } else {
        console.log(`${value} is neither a boolean nor a number.`);
    }
}


checkType(true);        
checkType(42);          
checkType("Hello");    
checkType(false);     
checkType(3.14);