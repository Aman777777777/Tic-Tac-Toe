let boxes = document.querySelectorAll(".box");
let resetButton = document.querySelector("#reset-button");
let turn0 = true; // true for X, false for O
let isGameOver = false;

const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8]
];


boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (isGameOver || box.innerText !== "") return;

    box.innerText = turn0 ? "X" : "O";
    box.disabled = true;
    turn0 = !turn0;

    checkWinner();
  });
});


const checkWinner = () => {
  for (let pattern of winPatterns) {
    let pos1 = boxes[pattern[0]].innerText;
    let pos2 = boxes[pattern[1]].innerText;
    let pos3 = boxes[pattern[2]].innerText;

    if (pos1 !== "" && pos1 === pos2 && pos2 === pos3) {
      
      boxes[pattern[0]].style.backgroundColor = "lightgreen";
      boxes[pattern[1]].style.backgroundColor = "lightgreen";
      boxes[pattern[2]].style.backgroundColor = "lightgreen";

    
      boxes.forEach((box) => box.disabled = true);

      isGameOver = true;

      setTimeout(() => {
        alert(`Winner is ${pos1}`);
      }, 200);

      break;
    }
  }

  
  if (![...boxes].some(box => box.innerText === "") && !isGameOver) {
    setTimeout(() => {
      alert("It's a draw!");
    }, 200);
  }
};


resetButton.addEventListener("click", () => {
  boxes.forEach((box) => {
box.innerText = "";    box.disabled = false;
    box.style.backgroundColor = ""; 
  });
  turn0 = true;
  isGameOver = false;
});
