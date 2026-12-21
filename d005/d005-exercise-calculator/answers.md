# Simple calculator: my answers

## 1. What did the result paragraph show for each test of Part 1?

| Numbers | Button | Result |
| --- | --- | --- |
| `10` and `5` | Add | Sum: 15 |
| `10` and `5` | Subtract | Difference: 5 |
| `10` and `5` | Multiply | Product: 50 |
| `10` and `5` | Divide | Quotient: 2 |
| `1.5` and `2` | Multiply | Product: 3 |
| `-4` and `3` | Add | Sum: -1 |
| (empty) and `5` | Add | Please enter two valid numbers. |
| `abc` and `5` | Subtract | Please enter two valid numbers. |
| `8` and `0` | Divide | Cannot divide by zero |
| `0` and `8` | Divide | Quotient: 0 |

## 2. What did the boxes and the result paragraph show after each of the six actions in "Extra rules"?

=After the six actions, the boxes and result show: (1) 7, 2, Sum: 9; (2) 7, 2, Quotient: 3.5; (3) empty, empty, empty; (4) empty, empty, Please enter two valid numbers.; (5) 6, empty, Please enter two valid numbers. (unchanged by Enter in the first box); and (6) 6, 3, Sum: 9.

## 3. A classmate's Add button shows `105` for `10` and `5`. What is wrong? What do they change?

```js
addButton.addEventListener("click", function () {
  const sum = add(firstNumberInput.value, secondNumberInput.value);
  result.textContent = sum;
});
```
=firstNumberInput.value and secondNumberInput.value are strings ("10" and "5"), so add() concatenates them into "105" instead of adding numbers; they should convert them with Number() (and check for empty/NaN values) before calling add().

## 4. A classmate checks the input with the line below, after they convert both boxes with `Number()`. Which tests of Part 1 give a wrong result with their check? What do those tests show, and why?

```js
if (Number.isNaN(firstNumber) || Number.isNaN(secondNumber)) {
  result.textContent = "Enter two numbers.";
  return;
}
```
=Only (empty) and 5 with Add gives a wrong result, showing 5 (or Sum: 5) instead of rejecting the blank input because Number("") coerces an empty string to 0 rather than NaN.
