//Number Guessing Game

const minNum = 1;
const maxNum = 100;
const answer = Math.floor(Math.random() * (maxNum - minNum +1));

let atempts = 0;
let guess;
let running = true;

while(running){

    guess = window.prompt(`Guess a no btw ${minNum}-${maxNum}`);
    guess = Number(guess);
    
    if(isNaN(guess)){
        window.alert("please enter a valid no");
    }
    else if(guess < minNum || guess > maxNum){
        window.alert("please enter a valid no");
    }
    else{
        atempts++;
        if(guess < answer){
            window.alert("TOO LOW");
        }
        else if(guess > answer){
            window.alert("TOO HIGH");
        }
        else{
            window.alert(`CORRECT! the answer was ${answer}. It took you ${attempts} attempts `);
            running = false;
        }
        }
    }
 