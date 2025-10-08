const userInput = document.querySelector(".user-input");
const submitBtn =document.querySelector(".submit-btn");
const restartBtn =document.querySelector(".restart-btn");
const form = document.querySelector("form");
const result = document.querySelector(".result");
const allGuesse = document.querySelector(".all-guesses");
const allGuesseValue = [];

let randomNumber = Math.round(Math.random() * 100);

form.addEventListener("submit", (e) =>{

    e.preventDefault();
    const userInputValue = parseInt(userInput.value);
   

    if(userInputValue > randomNumber){
        result.innerText = "Too High!"
    }

    else if(userInputValue < randomNumber){
        result.innerText = "Too Low!"
    }

    if(userInputValue === randomNumber){
        result.innerText = "You got it, Congratulations!!!"
        submitBtn.disabled = true;
        restartBtn.disabled = false;
        result.style.color = "green";
    }

    allGuesseValue.push(userInputValue);
    allGuesse.innerText = "Your Guesses: " + allGuesseValue.join (" ,");
    form.reset();

});

restartBtn.addEventListener("click", (e) =>{
    result.innerText = "";
    allGuesse.innerText = "";
    allGuesseValue.length = 0;
    submitBtn.disabled = false;
    restartBtn.disabled = true;
    form.reset();
    randomNumber = Math.round(Math.random() * 100);
});