function basicCalculator(firstNumber, secondNumber, operation) {
  switch (operation) {
    case "add":
      return firstNumber + secondNumber;
    case "subtract":
      return firstNumber - secondNumber;
    case "multiply":
      return firstNumber * secondNumber;
    case "divide":
      if (secondNumber === 0) {
        return "Cannot divide by zero";
      }
      return firstNumber / secondNumber;
    case "average":
      return (firstNumber + secondNumber) / 2;
    default:
      return "Unknown operation";
  }
}

console.log(basicCalculator(10, 5, "add")); // Expected: 15
console.log(basicCalculator(10, 5, "subtract")); // Expected: 5
console.log(basicCalculator(10, 5, "multiply")); // Expected: 50
console.log(basicCalculator(10, 5, "divide")); // Expected: 2
console.log(basicCalculator(10, 0, "divide")); // Expected: null
console.log(basicCalculator(10, 5, "power")); // Expected: null
