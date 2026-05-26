const choices = {
  rock: "✊",
  paper: "✋",
  scissors: "✌️"
};

let playerScore = 0;
let cpuScore = 0;

function playGame(playerChoice) {

  const options = ["rock", "paper", "scissors"];

  const randomIndex = Math.floor(Math.random() * 3);

  const computerChoice = options[randomIndex];

  // Show choices
  document.getElementById("playerChoice").textContent =
    choices[playerChoice];

  document.getElementById("computerChoice").textContent =
    choices[computerChoice];

  const result = document.getElementById("result");

  // Draw
  if (playerChoice === computerChoice) {

    result.textContent = "🤝 Draw!";
    result.className =
      "text-3xl font-bold mt-6 text-yellow-400";

  }

  // Win
  else if (
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "paper" && computerChoice === "rock") ||
    (playerChoice === "scissors" && computerChoice === "paper")
  ) {

    playerScore++;

    document.getElementById("playerScore").textContent =
      playerScore;

    result.textContent = "🎉 You Win!";
    result.className =
      "text-3xl font-bold mt-6 text-green-400";

  }

  // Lose
  else {

    cpuScore++;

    document.getElementById("cpuScore").textContent =
      cpuScore;

    result.textContent = "💀 You Lose!";
    result.className =
      "text-3xl font-bold mt-6 text-red-400";

  }

}

function resetGame() {

  playerScore = 0;
  cpuScore = 0;

  document.getElementById("playerScore").textContent = 0;
  document.getElementById("cpuScore").textContent = 0;

  document.getElementById("playerChoice").textContent = "❔";
  document.getElementById("computerChoice").textContent = "❔";

  const result = document.getElementById("result");

  result.textContent = "Choose a move";

  result.className =
    "text-3xl font-bold mt-6 text-white";

}