let playerscore = 0
let computerscore = 0

function play(choice){
   // console.log(choice)
   const drawsound =new Audio(
   "https://www.soundjay.com/buttons_c2026/sounds/button-13.mp3",
);
   const winsound =new Audio(
   "https://www.soundjay.com/buttons_c2026/sounds/button-22.mp3"
   );
   const losesound =new Audio(
    "https://www.soundjay.com/buttons_c2026/sounds/button-15.mp3"
   );
   let choices = ['rock', 'paper', 'scissor'];
   let playerchoice = choice;
   let computerchoice = choices[Math.floor(Math.random() * 3)];

    console.log(playerchoice, computerchoice)

    if (playerchoice == computerchoice){
        drawsound.play()
        document.getElementById("result").innerText = "It's a Draw!"
    }
    else if ((playerchoice =='rock'&& computerchoice == "scissor")
            || (playerchoice == 'paper' && computerchoice == 'rock')
            || (playerchoice =='scissor' && computerchoice == 'paper')) {
                playerscore++;
                winsound.play()
    document.getElementById("result").innerText = "You Win!";

 }
else{
   computerscore++;
   losesound.play()
   document.getElementById("result").innerText = "Computer Win!";
}
document.getElementById("player").innerText = playerscore;
document.getElementById("computer").innerText = computerscore;

}