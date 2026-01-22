// What are the different states of a Promise? write an example#
/*
Pending: The initial state; the promise is neither fulfilled nor rejected.
Fulfilled: The operation completed successfully, resulting in a resolved value.
Rejected: The operation failed, resulting in a reason for the failure (an error).
*/

function simplePromise() {
    return new Promise((resolve, reject) => {
        const success = Math.random() > 0.5; // Randomly decide success

        setTimeout(() => {
            if (success) {
                resolve('Success!'); // Fulfilled
            } else {
                reject('Failure!'); // Rejected
            }
        }, 1000); // Simulate async operation
    });}

// Using the Promise
simplePromise()
    .then(result => {
        console.log(result); // Logs "Success!" if fulfilled
    })
    .catch(error => {
        console.error(error); // Logs "Failure!" if rejected
    });

console.log('Promise is pending...'); // Logs immediately
