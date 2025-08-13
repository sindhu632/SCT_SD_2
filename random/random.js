let gameResult=document.getElementById("gameResult");
let userInput=document.getElementById("userInput");
let randomNumber=Math.ceil(Math.random()*100);
function checkGuess(){
    let guessNumber=parseInt(userInput.value);
    if(guessNumber>randomNumber){
        gameResult.textContent="Too high! Try gain.";
        gameResult.style.backgroundColor="#182ed9";

    }
    else if(guessNumber<randomNumber){
        gameResult.textContent="Too low! Try gain.";
        gameResult.style.backgroundColor="#182ed9";

    }
    else if(guessNumber===randomNumber){
        gameResult.textContent="Congratulations! you did it.";
        gameResult.style.backgroundColor="#15f00a";

    }
    else {
        gameResult.textContent="invalid input! please enter a number between 1 and 100";
         gameResult.style.backgroundColor="#f00a19";

    }
    

}
