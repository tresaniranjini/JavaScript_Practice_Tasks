const myBtn = document.getElementById("myBtn");
const label1 = document.getElementById("label1"); // Ensure lowercase matching IDs
const label2 = document.getElementById("label2");
const label3 = document.getElementById("label3");
const min = 1;
const max = 6;
let randomNum1;
let randomNum2;
let randomNum3;

myBtn.onclick = function(){
    randomNum1 = Math.floor(Math.random() * (max - min + 1)) + min; // Generates a random number between 1 and 6
    randomNum2 = Math.floor(Math.random() * (max - min + 1)) + min;
    randomNum3 = Math.floor(Math.random() * (max - min + 1)) + min;

    label1.textContent = randomNum1; // Correct IDs and assign the random numbers
    label2.textContent = randomNum2;
    label3.textContent = randomNum3;
};
