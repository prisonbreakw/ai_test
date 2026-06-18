const display = document.querySelector("#display");
const keys = document.querySelector(".keys");

let expression = "";

const operators = new Set(["+", "-", "*", "/", "%"]);

function updateDisplay(value) {
  display.textContent = value || "0";
}

function appendValue(value) {
  const last = expression.at(-1);

  if (value === "." && expression.split(/[+\-*/%]/).at(-1).includes(".")) {
    return;
  }

  if (operators.has(value) && operators.has(last)) {
    expression = expression.slice(0, -1) + value;
    updateDisplay(expression);
    return;
  }

  if (expression === "0" && value !== ".") {
    expression = value;
  } else {
    expression += value;
  }

  updateDisplay(expression);
}

function clearCalculator() {
  expression = "";
  updateDisplay(expression);
}

function deleteLast() {
  expression = expression.slice(0, -1);
  updateDisplay(expression);
}

function calculate() {
  if (!expression || operators.has(expression.at(-1))) {
    return;
  }

  try {
    const result = Function(`"use strict"; return (${expression})`)();

    if (!Number.isFinite(result)) {
      throw new Error("Invalid result");
    }

    expression = String(Number.parseFloat(result.toFixed(10)));
    updateDisplay(expression);
  } catch {
    expression = "";
    updateDisplay("错误");
  }
}

keys.addEventListener("click", (event) => {
  const button = event.target.closest("button");

  if (!button) {
    return;
  }

  const { value, action } = button.dataset;

  if (action === "clear") {
    clearCalculator();
  } else if (action === "delete") {
    deleteLast();
  } else if (action === "calculate") {
    calculate();
  } else if (value) {
    appendValue(value);
  }
});

document.addEventListener("keydown", (event) => {
  const { key } = event;

  if (/^\d$/.test(key) || operators.has(key) || key === ".") {
    appendValue(key);
  } else if (key === "Enter" || key === "=") {
    event.preventDefault();
    calculate();
  } else if (key === "Backspace") {
    deleteLast();
  } else if (key === "Escape") {
    clearCalculator();
  }
});
