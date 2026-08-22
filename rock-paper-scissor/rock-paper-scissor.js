let playGame = confirm('Play a rock, paper or scissor game?');
if(playGame){
    while(playGame)
        playerchoice = prompt('Please enter rock, paper or scissor ');
        if(playerchoice){
        const playerOne = playerchoice.trim().toLowerCase();
        if(
            playerOne == 'rock' ||
            playerOne == 'paper' ||
            playerOne == 'scissors'

        ){
            const computerchoice = Math.floor(Math.random()*3);
            const rpsArray = ["rock", "paper", "scissors"];
            const computerMove = rpsArray[computerchoice];

                const result =
                playerOne === computerMove ?
                `You chose ${playerOne} & computer chose ${computerMove}
                        \nIts a Tie`
                :computerMove == "rock" && playerOne == "paper" ?
                `You chose ${playerOne} & computer chose ${computerMove}
                        \nYou win`
                :computerMove == 'scissors' && playerOne == 'rock' ?
                `You chose ${playerOne} & computer chose ${computerMove}
                        \nYou win!`
                :computerMove == 'paper' && playerOne == 'scissors' ?
                    `You chose ${playerOne} & computer chose ${computerMove}
                        \nYou win!`
                :`You chose ${playerOne} & computer chose ${computerMove}
                        \nComputer wins`;
                alert(result);
                playGame = confirm('Play again?');
                if(!playGame) alert('ok, thanks for playing');
               continue;
                
        }else{alert('Invalid move');
            continue;
        }

    }
    else
        {   
            alert('Please enter a move to play game');
            
        }
}else{
    continue;
    alert('May be next time!.');}