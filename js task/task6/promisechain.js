// What is Promise chaining?

/*
allows you to execute a sequence of asynchronous operations, where each operation waits for the previous one to complete. 
It uses .then() to pass the result of one promise to the next and error handling through .catch(). 
*/
function fetchData() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve('Data fetched');
        }, 1000);
    });
}

function processData(data) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(`${data} and processed`);
        }, 1000);
    });
}

function saveData(data) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(`${data} and saved`);
        }, 1000);
    });
}

// Chaining promises
fetchData()
    .then(result => {
        console.log(result); // Logs: Data fetched
        return processData(result);
    })
    .then(result => {
        console.log(result); // Logs: Data fetched and processed
        return saveData(result);
    })
    .then(result => {
        console.log(result); // Logs: Data fetched and processed and saved
    })
    .catch(error => {
        console.error('Error:', error);
    })
    .finally(() => {
        console.log('All operations completed.'); // Executes at the end
    });
