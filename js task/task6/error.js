// What are the various types of errors in JavaScript?

// 1. Syntax Error
// const x = ; // Uncommenting this will cause a SyntaxError

// 2. Reference Error
try {
    console.log(y); // 'y' is not defined
} catch (e) {
    console.log('ReferenceError:', e.message);
}

// 3. Type Error
try {
    const num = 5;
    num.toUpperCase(); // 'toUpperCase' is not a function
} catch (e) {
    console.log('TypeError:', e.message);
}

// 4. Range Error
try {
    const arr = new Array(-1); // Invalid array length
} catch (e) {
    console.log('RangeError:', e.message);
}

// 5. Eval Error
try {
    throw new EvalError('This is an eval error'); // Custom eval error
} catch (e) {
    console.log('EvalError:', e.message);
}

// 6. URI Error
try {
    decodeURIComponent('%'); // Invalid URI
} catch (e) {
    console.log('URIError:', e.message);
}

// 7. Custom Error
class CustomError extends Error {
    constructor(message) {
        super(message);
        this.name = 'CustomError';
    }
}

try {
    throw new CustomError('This is a custom error message');
} catch (e) {
    console.log('CustomError:', e.message);
}
