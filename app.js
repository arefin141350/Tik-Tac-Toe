let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let turn0 = true;
let gameContainer = document.querySelector(".game");
const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];
let moveCount = 0;
function resetGame() {
  turn0 = true;
  enableBoxes();
  moveCount = 0;
  msgContainer.classList.add("hide");
}

function showDraw() {
  msg.innerText = "Game is a Draw!";
  msg.style.margin = "1rem";
  msgContainer.classList.remove("hide");
  disableBoxes();
}

gameContainer.addEventListener("click", (e) => {
  if (e.target.classList.contains("box") && !e.target.disabled) {
    if (turn0) {
      e.target.innerText = "O";
      turn0 = false;
    } else {
      e.target.innerText = "X";
      turn0 = true;
    }
    e.target.disabled = true;
    e.target.style.backgroundColor = "#dfb9a5";
    moveCount++;
    const hasWinner = checkWinner();
    if (!hasWinner && moveCount === boxes.length) {
      showDraw();
    }
  }
});

function disableBoxes() {
  for (let box of boxes) {
    box.disabled = true;
  }
}
function enableBoxes() {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
    box.style.backgroundColor = "";
  }
}
function showWinner(winner) {
  msg.innerText = `Congratulation, Winner is ${winner}`;
  msg.style.margin = "1rem";
  msgContainer.classList.remove("hide");
  disableBoxes();
}
function checkWinner() {
  for (let pattern of winPatterns) {
    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;
    if (pos1Val !== "" && pos2Val !== "" && pos3Val !== "") {
      if (pos1Val === pos2Val && pos2Val === pos3Val) {
          showWinner(pos1Val);
          return true;
      }
    }
  }
  return false;
}

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);
