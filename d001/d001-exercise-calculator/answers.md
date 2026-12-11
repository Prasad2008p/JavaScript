# Basic calculator: my answers

## 1. What was the output of the required tests, before the extra rules?
basicCalculator(10, 5, "add") → 15

basicCalculator(10, 5, "subtract") → 5

basicCalculator(10, 5, "multiply") → 50

basicCalculator(10, 5, "divide") → 2

basicCalculator(10, 0, "divide") → null

basicCalculator(10, 5, "power") → null

## 2. What was the output of the five calls in "Extra rules"?
Average ("average"): Adds the two numbers and divides by 2 (for example, basicCalculator(10, 5, "average") → 7.5).

Division by zero: Returns "Cannot divide by zero" instead of null (for example, basicCalculator(10, 0, "divide") → "Cannot divide by zero").

Unknown operation: Returns "Unknown operation" instead of null (for example, basicCalculator(10, 5, "power") → "Unknown operation").

Existing valid operations: "add", "subtract", "multiply", and non-zero "divide" still return their calculated numbers.No. basicCalculator(10, 0, "add") should return 10. Having 0 as secondNumber is only invalid for division—it is valid for addition (10 + 0 = 10), subtraction (10 - 0 = 10), and multiplication (10 * 0 = 0).Inside the operation === "divide" block, right before firstNumber / secondNumber:

## 3. A classmate checks for zero first. What does `basicCalculator(10, 0, "add")` return? Is that right? Where must the check for zero go?

```js
function basicCalculator(firstNumber, secondNumber, operation) {
  if (secondNumber === 0) {
    return null;
  }
  if (operation === "add") {
    return firstNumber + secondNumber;
  }
  if (operation === "subtract") {
    return firstNumber - secondNumber;
  }
  if (operation === "multiply") {
    return firstNumber * secondNumber;
  }
  if (operation === "divide") {
    return firstNumber / secondNumber;
  }
  return null;
}
```
Ans:Because if (secondNumber === 0) runs at the top of the function, it triggers immediately and exits before reaching if (operation === "add").