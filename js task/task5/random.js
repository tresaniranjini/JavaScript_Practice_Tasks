//how to get random number, write a simple program


let min = 50;
let max = 100;
let randomNum = getRandomNum(min, max);


function getRandomNum(min, max) {
    return Math.floor(Math.random() * (max - min )) + min;
}

console.log(`Random number between ${min} and ${max}: ${randomNum}`);
