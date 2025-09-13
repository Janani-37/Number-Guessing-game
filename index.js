const minValue=1;
const maxValue=100;
const winningNum=Math.floor(Math.random()*(maxValue-minValue+1)+minValue);


let attempts=0;
 let userGuess;
let gameOver=false;
let message=document.getElementById("message");
while(!gameOver){
     userGuess=window.prompt(`Guess a number between ${minValue} and ${maxValue}`);

     userGuess=Number.parseInt(userGuess);
     if(isNaN(userGuess)){
        window.alert(`Please enter a valid number.`);
     }
     if(userGuess<minValue || userGuess>maxValue){
        window.alert(`Please enter a number between ${minValue} and ${maxValue}.`);
     }
   if(userGuess>winningNum){
       window.alert(`Your guess is too high!`);
        attempts++;
   }else if(userGuess<winningNum){
       window.alert(`Your guess is too low!`);
       attempts++;
   }else if(userGuess===winningNum){
        window.alert(`Congratulations! You've guessed the number in ${attempts} attempts.`);
       message.innerText=`Congratulations! You've guessed the number in ${attempts} attempts.`;
       message.style.color = "green";
       gameOver=true;
   }
}