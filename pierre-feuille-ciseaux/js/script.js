
// 1. Get HTML elements
const choices = document.querySelectorAll(".choice");
const playerScoreDisplay = document.getElementById("playerScore");
const computerScoreDisplay = document.getElementById("computerScore");
const playerChoiceDisplay = document.getElementById("playerChoice");
const computerChoiceDisplay = document.getElementById("computerChoice");
const resultDisplay = document.getElementById("result");
const gameMessage = document.getElementById("gameMessage");
const resetButton = document.getElementById("resetButton");
const historyList = document.getElementById("historyList");

// 2. Game variables
let playerScore = 0;
let computerScore = 0;
const winningScore = 5;
const options = ["pierre", "feuille", "ciseaux"];
let gameOver = false;
let roundNumber = 0;

// 3. Computer makes a random choice
function getComputerChoice() {
    const randomIndex = Math.floor(Math.random() * options.length);
    return options[randomIndex];
}

// 4. Determine the winner of a round
function getWinner(player, computer) {

    if (player === computer) {
        return "draw";
    }

    if (
        (player === "pierre" && computer === "ciseaux") ||
        (player === "feuille" && computer === "pierre") ||
        (player === "ciseaux" && computer === "feuille")
    ) {
        return "win";
    }

    return "lose";
}

// 5. Play a round
function playGame(playerChoice) {

    if (gameOver) {
        return;
    }

    const computerChoice = getComputerChoice();
    const winner = getWinner(playerChoice, computerChoice);

    roundNumber++;

    playerChoiceDisplay.textContent =
        "Votre choix : " + playerChoice;

    computerChoiceDisplay.textContent =
        "Choix de l'ordinateur : " + computerChoice;

    if (winner === "win") {
        playerScore++;
        resultDisplay.textContent = "Vous avez gagné cette manche !";
        resultDisplay.className = "win";
    } else if (winner === "lose") {
        computerScore++;
        resultDisplay.textContent = "Vous avez perdu cette manche !";
        resultDisplay.className = "lose";
    } else {
        resultDisplay.textContent = "Égalité !";
        resultDisplay.className = "draw";
    }

    updateScores();
    addToHistory(playerChoice, computerChoice, winner);
    checkGameOver();
}

// 6. Update scores
function updateScores() {
    playerScoreDisplay.textContent = playerScore;
    computerScoreDisplay.textContent = computerScore;
}

// 7. Add round to history
function addToHistory(player, computer, winner) {

    const emptyMessage = historyList.querySelector(".empty-history");

    if (emptyMessage) {
        emptyMessage.remove();
    }

    const item = document.createElement("li");

    let outcome = "Égalité";
    if (winner === "win") outcome = "Gagné";
    if (winner === "lose") outcome = "Perdu";

    item.textContent =
        "Manche " + roundNumber +
        " : Vous (" + player + ") - Ordinateur (" +
        computer + ") → " + outcome;

    historyList.prepend(item);
}

// 8. Check if someone reached 5 points
function checkGameOver() {

    if (playerScore === winningScore) {
        gameMessage.textContent = "Félicitations ! Vous avez remporté la partie !";
        gameOver = true;
    } else if (computerScore === winningScore) {
        gameMessage.textContent = "L'ordinateur a gagné la partie !";
        gameOver = true;
    }

    if (gameOver) {
        choices.forEach(function (button) {
            button.disabled = true;
        });
    }
}

// 9. Listen to player choices
choices.forEach(function (button) {

    button.addEventListener("click", function () {
        const playerChoice = button.dataset.choice;
        playGame(playerChoice);
    });

});

// 10. Reset the game
resetButton.addEventListener("click", function () {

    playerScore = 0;
    computerScore = 0;
    roundNumber = 0;
    gameOver = false;

    updateScores();

    playerChoiceDisplay.textContent = "Votre choix : -";
    computerChoiceDisplay.textContent = "Choix de l'ordinateur : -";
    resultDisplay.textContent = "Choisissez une option pour commencer !";
    resultDisplay.className = "";
    gameMessage.textContent = "";

    choices.forEach(function (button) {
        button.disabled = false;
    });

    historyList.innerHTML =
        '<li class="empty-history">Aucune manche jouée pour le moment.</li>';
});
