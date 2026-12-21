# Loops and arrays: my answers

## 1. What does this code print? Why is the last line `undefined`?

```js
const prices = [12, 5];

for (let index = 0; index <= prices.length; index += 1) {
  console.log(index, prices[index]);
}
```


## 2. This function must return the lowest price in the cart. What does `findLowestPrice([12, 5, 30])` return? Why? Which start value for `lowest` works?

```js
function findLowestPrice(prices) {
  let lowest = 0;
  for (let index = 0; index < prices.length; index += 1) {
    if (prices[index] < lowest) {
      lowest = prices[index];
    }
  }
  return lowest;
}
```


## 3. The shop wants to show the cart with a free sticker, and keep the original cart for the receipt. What are the two lines of output? Is the original cart kept?

```js
function addFreeGift(items) {
  items.push("sticker");
  return items;
}

const cart = ["notebook", "pen"];
const cartWithGift = addFreeGift(cart);

console.log(cart);
console.log(cartWithGift === cart);
```


## 4. What does each `console.log` show? Write the cart after each line.

```js
const cart = ["pen", "bag", "ruler", "eraser"];

console.log(cart.pop());
console.log(cart.unshift("notebook"));
console.log(cart.splice(1, 2));
console.log(cart);
```


## 5. The customer's budget is RM47. A cart that costs exactly RM47 fits the budget, so the loop must stop as soon as `total` is 47 or less. What is the output? Write `total` after each iteration. Does the loop remove an item that the customer can keep? Which character do you change to fix it?

```js
const prices = [12, 5, 30, 8];
const budget = 47;

let total = 55;
while (total >= budget) {
  total = total - prices.pop();
}

console.log(prices);
console.log(total);
```


## 6. This function calculates what a customer pays: an empty cart gets `null`, delivery costs RM5, and it is free from RM50. A classmate wrote the guard as `prices === []`. What does `calculateCartTotal([])` return? Why?

```js
function calculateCartTotal(prices) {
  if (prices === []) {
    return null;
  }

  let subtotal = 0;
  for (let index = 0; index < prices.length; index += 1) {
    subtotal = subtotal + prices[index];
  }

  if (subtotal >= 50) {
    return subtotal;
  }

  return subtotal + 5;
}
```


## 7. In the challenge, `collectBargains(prices, maxPrice)` returns a new array with every price that is `maxPrice` or less. A classmate's version uses `<` in place of `<=`. Which call in this table gives a wrong result with their version? What does it return?

| Call | Result |
| --- | --- |
| `collectBargains([12, 5, 30, 8], 10)` | `[ 5, 8 ]` |
| `collectBargains([12, 5, 30, 8], 12)` | `[ 12, 5, 8 ]` |
| `collectBargains([12, 5, 30, 8], 4)` | `[]` |
| `collectBargains([], 10)` | `[]` |