let globalScore = 150;
let level = 22;

function playGame() {
    let globalScore = 300;
    let level = 10;
  // Shadowing the global variable
    console.log("Inside Game - Level:", level);
    console.log("Inside Game - Score:", globalScore);
    }
playGame();
console.log("Outside Game - Score:", globalScore);

console.log("Outside Game - Level:", level); // data that exit only inside a function & doesn't "leak" outside

