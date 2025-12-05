const startButton = document.querySelector("#play-btn");
const restartButton = document.querySelector("#restart-btn");

const modal = document.querySelector(".start-modal");
const gameModal = document.querySelector(".game-over-modal");

const board = document.querySelector(".board");

const blockHeight = 30;
const blockWidth = 30;

const totalColumns = Math.floor(board.clientWidth / blockWidth);
const totalRows = Math.floor(board.clientHeight / blockHeight);

let food = {
  x: Math.floor(Math.random() * totalRows),
  y: Math.floor(Math.random() * totalColumns),
};

let blocks = [];

let snake = [{ x: 5, y: 2 }];

let direction = "right";

let state = null;

for (let i = 0; i < totalRows; i++) {
  for (let j = 0; j < totalColumns; j++) {
    let block = document.createElement("div");
    block.classList.add("block");
    board.appendChild(block);
    block.textContent = `(${i},${j})`;
    blocks[`(${i},${j})`] = block;
  }
}

blocks[`(${food.x},${food.y})`].classList.add("food");
addEventListener("keydown", (event) => {
  if (event.key == "ArrowUp") direction = "up";
  if (event.key == "ArrowRight") direction = "right";
  if (event.key == "ArrowDown") direction = "down";
  if (event.key == "ArrowLeft") direction = "left";
});

startButton.addEventListener("click", () => {
  modal.style.display = "none";
  state = setInterval(() => {
    renderSnake();
  }, 300);
});

restartButton.addEventListener("click", () => {
  restartGame(); // to do 
});

function renderSnake() {
  let head = { ...snake[0] };
  if (direction === "left") head.y -= 1;
  else if (direction === "right") head.y += 1;
  else if (direction === "down") head.x += 1;
  else if (direction === "up") head.x -= 1;

  if (head.x == food.x && head.y == food.y) {
    snake.unshift(head);
    blocks[`(${food.x},${food.y})`].classList.toggle("food");
    food = {
      x: Math.floor(Math.random() * totalRows),
      y: Math.floor(Math.random() * totalColumns),
    };
    blocks[`(${food.x},${food.y})`].classList.add("food");
  }

  if (
    head.x < 0 ||
    head.x >= totalRows ||
    head.y < 0 ||
    head.y >= totalColumns
  ) {
    // alert("Game Over")
    gameModal.classList.remove("hide");
    clearInterval(state);
    return;
  }

  removeSnake();
  snake.unshift(head);
  snake.pop();
  snake.forEach((snakeBody) => {
    blocks[`(${snakeBody.x},${snakeBody.y})`].classList.add("fill");
  });
}
function removeSnake() {
  snake.forEach((snakeBody) => {
    blocks[`(${snakeBody.x},${snakeBody.y})`].classList.remove("fill");
  });
}

function restartGame() {
  gameModal.classList.add("hide");
  state = setInterval(() => {
    renderSnake();
  }, 300);
}
