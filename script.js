const display = document.getElementById("display");

let firstNumber = "";
let secondNumber = "";
let operator = null;
let shouldResetDisplay = false;

// Math functions
function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) {
  if (b === 0) return "ERROR";
  return a / b;
}

// Operate
function operate(op, a, b) {
  a = Number(a);
  b = Number(b);

  switch (op) {
    case "+": return add(a, b);
    case "-": return subtract(a, b);
    case "*": return multiply(a, b);
    case "/": return divide(a, b);
  }
}

// Update display
function updateDisplay(value) {
  display.textContent = value;
}

// Number input
function inputNumber(num) {
  if (shouldResetDisplay) {
    updateDisplay(num);
    shouldResetDisplay = false;
  } else {
    updateDisplay(display.textContent === "0" ? num : display.textContent + num);
  }

  if (operator === null) {
    firstNumber = display.textContent;
  } else {
    secondNumber = display.textContent;
  }
}

// Operator input
function inputOperator(op) {
  if (operator !== null && secondNumber !== "") {
    evaluate();
  }

  operator = op;
  shouldResetDisplay = true;
}

// Evaluate
function evaluate() {
  if (operator === null || secondNumber === "") return;

  let result = operate(operator, firstNumber, secondNumber);

  if (typeof result === "number") {
    result = Math.round(result * 1000) / 1000;
  }

  updateDisplay(result);

  firstNumber = result;
  secondNumber = "";
  operator = null;
  shouldResetDisplay = true;
}

// Clear
function clearCalculator() {
  firstNumber = "";
  secondNumber = "";
  operator = null;
  updateDisplay("0");
}

// Backspace
function backspace() {
  updateDisplay(display.textContent.slice(0, -1) || "0");

  if (operator === null) {
    firstNumber = display.textContent;
  } else {
    secondNumber = display.textContent;
  }
}

// Decimal
function inputDecimal() {
  if (shouldResetDisplay) {
    updateDisplay("0.");
    shouldResetDisplay = false;
    return;
  }

  if (!display.textContent.includes(".")) {
    updateDisplay(display.textContent + ".");
  }
}

// Event listeners (cleaner than inline onclick)
document.querySelectorAll(".btn").forEach(button => {
  button.addEventListener("click", () => {
    if (button.dataset.number) {
      inputNumber(button.dataset.number);
    }

    if (button.dataset.operator) {
      inputOperator(button.dataset.operator);
    }

    if (button.dataset.action === "equals") {
      evaluate();
    }

    if (button.dataset.action === "clear") {
      clearCalculator();
    }

    if (button.dataset.action === "backspace") {
      backspace();
    }

    if (button.dataset.action === "decimal") {
      inputDecimal();
    }
  });
});

// Keyboard support
document.addEventListener("keydown", (e) => {
  if (!isNaN(e.key)) inputNumber(e.key);
  if (["+", "-", "*", "/"].includes(e.key)) inputOperator(e.key);
  if (e.key === "Enter") evaluate();
  if (e.key === "Backspace") backspace();
  if (e.key === ".") inputDecimal();
  if (e.key === "Escape") clearCalculator();
});