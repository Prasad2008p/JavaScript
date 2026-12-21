const firstNumberInput = document.querySelector("#first-number");
const secondNumberInput = document.querySelector("#second-number");
const result = document.querySelector("#result");
const clearButton = document.querySelector("#clear");

function add(firstNumber, secondNumber) {
  return firstNumber + secondNumber;
}

function subtract(firstNumber, secondNumber) {
  return firstNumber - secondNumber;
}

function multiply(firstNumber, secondNumber) {
  return firstNumber * secondNumber;
}

function divide(firstNumber, secondNumber) {
  if (secondNumber === 0) {
    return null;
  }
  return firstNumber / secondNumber;
}

function readInputs() {
  const firstText = firstNumberInput.value.trim();
  const secondText = secondNumberInput.value.trim();

  if (firstText === "" || secondText === "") {
    return null;
  }

  const firstNumber = Number(firstText);
  const secondNumber = Number(secondText);

  if (Number.isNaN(firstNumber) || Number.isNaN(secondNumber)) {
    return null;
  }

  return { firstNumber, secondNumber };
}

function handleOperation(operation, label) {
  const inputs = readInputs();
  if (!inputs) {
    result.textContent = "Please enter two valid numbers.";
    return;
  }

  const output = operation(inputs.firstNumber, inputs.secondNumber);
  if (output === null) {
    result.textContent = "Cannot divide by zero.";
    return;
  }

  result.textContent = `${label}: ${output}`;
}

function clearCalculator() {
  firstNumberInput.value = "";
  secondNumberInput.value = "";
  result.textContent = "";
}

document.querySelector("#add").addEventListener("click", () => {
  handleOperation(add, "Sum");
});

document.querySelector("#subtract").addEventListener("click", () => {
  handleOperation(subtract, "Difference");
});

document.querySelector("#multiply").addEventListener("click", () => {
  handleOperation(multiply, "Product");
});

document.querySelector("#divide").addEventListener("click", () => {
  handleOperation(divide, "Quotient");
});

clearButton.addEventListener("click", clearCalculator);

secondNumberInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    handleOperation(add, "Sum");
  }
});