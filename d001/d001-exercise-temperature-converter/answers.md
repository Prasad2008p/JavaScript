# Temperature converter: my answers

## 1. What was the output of the required tests, before the extra rules?
86
32.22222222222222
32
null

## 2. What was the output of the six calls in "Extra rules"?
212
-40
-459.67
null
null
null

## 3. A classmate's version gives 86 for `temperatureConverter(30, "C")`, but a wrong result for `temperatureConverter(90, "F")`. What does it return, and which line is wrong? Why is the first formula correct without brackets?

```js
function temperatureConverter(temperature, unit) {
  if (unit === "C") {
    return temperature * 9 / 5 + 32;
  }
  if (unit === "F") {
    return temperature - 32 * 5 / 9;
  }
  return null;
}
```
Ans:TemperatureConverter(90, "F") returns 72.22222222222223 instead of 32.22222222222222.Line 6 (return temperature - 32 * 5 / 9;). Because multiplication (*) and division (/) have higher operator precedence than subtraction (-), JavaScript evaluates 32 * 5 / 9 (17.77777777777778) first and subtracts it from 90. It should be return (temperature - 32) * 5 / 9;.return temperature * 9 / 5 + 32;, * and / already have higher precedence than addition (+) and evaluate from left to right. JavaScript automatically calculates temperature * 9 / 5 first and adds 32 afterward, matching the intended formula.

## 4. Why is 0 a valid input for your function, but not for the shop function below?

Your function accepts a temperature of 0: `temperatureConverter(0, "C")` returns 32.

The function below calculates what a customer pays in an online shop. `unitPrice` is the price
of one item, and `quantity` is the number of items in the order. Delivery costs RM5, and it is
free when the order is RM50 or more. For a quantity of 0, the function returns `null`, not a
price.

```js
function calculateOrderTotal(unitPrice, quantity) {
  if (quantity <= 0) {
    return null;
  }

  const subtotal = unitPrice * quantity;

  if (subtotal >= 50) {
    return subtotal;
  }

  return subtotal + 5;
}
```

Both functions get the number 0. Explain why 0 is a real input for one function, and why the
other function rejects it.

Ans:0 is a real, valid measurement on a temperature scale (0 °C is the freezing point of water, which converts to 32 °F).quantity represents how many items a customer is buying. A quantity of 0 means no items are being ordered, so there is no purchase to price. Returning null prevents the function from calculating a subtotal of 0 (which is less than 50) and wrongly charging the customer RM5 delivery for an empty order.