function playGame(userChoice){

    let choices = ["Stone","Paper","Scissor"];

    let randomIndex = Math.floor(Math.random() * 3);

    let computerChoice = choices[randomIndex];

    document.getElementById("user-choice").innerHTML =
    "Your Choice : " + userChoice;

    document.getElementById("computer-choice").innerHTML =
    "Computer Choice : " + computerChoice;

    let result = "";

    if(userChoice === computerChoice){

        result = "Match Draw 🤝";
    }

    else if(

        (userChoice === "Stone" && computerChoice === "Scissor") ||

        (userChoice === "Paper" && computerChoice === "Stone") ||

        (userChoice === "Scissor" && computerChoice === "Paper")
    ){

        result = "You Win 🎉";
    }

    else{

        result = "Computer Wins 😒";
    }

    document.getElementById("result").innerHTML = result;
}