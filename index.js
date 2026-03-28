const box = document.querySelector(".game-box");
const result = document.querySelector(".result");
const playAgain = document.querySelector(".play-again");

let scores = [];
let startTime;
let waitingForGreen = false;
let timer;

function initGame() {
  scores = [];
  result.textContent = "";
  playAgain.style.display = "none";
  startRound();
}

function startRound() {
  box.style.backgroundColor = "#c1121f"; // улаан
  box.textContent = "Wait for green...";
  waitingForGreen = true;

  const randomDelay = Math.floor(Math.random() * 4000 + 3000); // 3-7 секунд
  timer = setTimeout(() => {
    box.style.backgroundColor = "#32cd32"; // ногоон
    box.textContent = "Click!";
    startTime = Date.now();
  }, randomDelay);
}

box.addEventListener("click", () => {
  if (box.style.backgroundColor === "rgb(50, 205, 50)") {
    // ногоон дээр дарсан
    const reactionTime = Date.now() - startTime;
    scores.push(reactionTime);
    result.textContent = `Reaction time: ${reactionTime} ms`;

    if (scores.length >= 3) {
      showAverage();
    } else {
      startRound();
    }
  } else if (waitingForGreen) {
    // хэт эрт дарсан
    clearTimeout(timer);
    result.textContent = "Too soon! Try again.";
    startRound();
  }
});

function showAverage() {
  const total = scores.reduce((a, b) => a + b, 0);
  const average = Math.round(total / scores.length);
  result.textContent = `Average reaction time: ${average} ms`;
  playAgain.style.display = "inline-block";
}

playAgain.addEventListener("click", () => {
  initGame();
});

// Тоглоом эхлүүлэх
initGame();
