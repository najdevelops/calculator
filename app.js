function add(a, b) {
  return a + b;
}
function subtract(a, b) {
  return a - b;
}
function multiply(a, b) {
  return a * b;
}
function divide(a, b) {
  return a / b;
}
let numOne;
let operator;
let numTwo;

let display = document.querySelector(".display");
let numbtn = document.querySelectorAll(".numButton");
numbtn.forEach((button) => {
  button.addEventListener("click", () => {
    console.log(button.textContent);
    display.innerText += button.textContent;
  });
});
let opBtn = document.querySelectorAll(".opButton");
opBtn.forEach((button) => {
  button.addEventListener("click", (e) => {
    numOne = display.textContent;
    console.log(numOne);
  });
});

function operate() {
  numOne = prompt("first");
  numTwo = prompt("second");
  if (operator === "add") {
    return add(numOne, numTwo);
  }
  if (operator === "subtract") {
    return subtract(numOne, numTwo);
  }
  if (operator === "multiply") {
    return multiply(numOne, numTwo);
  }
  if (operator === "divide") {
    return divide(numOne, numTwo);
  }
}
