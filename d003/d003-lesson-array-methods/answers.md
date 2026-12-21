# Array methods: my answers

## 1. A classmate wants an array with the name of each item: `[ 'pen', 'bag' ]`. What does this code print? Why? Which method must they use?

```js
const cart = [
  { name: "pen", price: 5 },
  { name: "bag", price: 30 },
];

const names = cart.forEach(function (item) {
  return item.name;
});

console.log(names);
```
=it prints undefined because Array.prototype.forEach() always returns undefined—it ignores whatever you return inside the callback and It is meant for side effects (like logging or mutating external state), not for building a new array.The method that must be used is Use map(), which collects each callback return value into a new array of the same length.

## 2. A classmate wants the price of the first item that costs less than RM10. What does this code print? Why? Which method must they use?

```js
const cart = [
  { name: "notebook", price: 12 },
  { name: "pen", price: 5 },
  { name: "pencil", price: 8 },
];

const cheap = cart.filter(function (item) {
  return item.price < 10;
});

console.log(cheap.price);
```
=it prints undefined because Array.prototype.filter() returns a new array containing all matching elements—here [{ name: "pen", price: 5 }, { name: "pencil", price: 8 }]—not a single item object and Arrays don't have a .price property, so cheap.price evaluates to undefined.The method that must be used is Use find(), which returns the first matching element (or undefined if none match), and then read .price from it (using optional chaining ?. in case nothing matches)


## 3. A classmate wants the labels of the items of RM10 or less: `[ 'pen RM5' ]`. They put `map` before `filter`. What does this code print? Why? What do they change?

```js
const cart = [
  { name: "notebook", price: 12 },
  { name: "pen", price: 5 },
];

const labels = cart
  .map(function (item) {
    return item.name + " RM" + item.price;
  })
  .filter(function (label) {
    return label.price <= 10;
  });

console.log(labels);
```
=It prints an empty array because map() turns each item into a string ("notebook RM12" and "pen RM5"), throwing away the original objects.Strings do not have a .price property, so label.price is undefined and undefined <= 10 evaluates to false for every element, so filter() drops all of them and returns [].Swap the order so filter() runs before map(), keeping the objects intact while filtering by price, and then format the matching items into labels:


## 4. `getPrice` must return the price of the item with the name `name`. What do the two calls print? What must the function do when the item is not in the cart?

```js
function getPrice(cart, name) {
  const found = cart.find(function (item) {
    return item.name === name;
  });
  return found.price;
}

const cart = [
  { name: "notebook", price: 12 },
  { name: "pen", price: 5 },
];

console.log(getPrice(cart, "pen"));
console.log(getPrice(cart, "ruler"));
```
=the two calls print getPrice(cart, "pen") prints 5 and getPrice(cart, "ruler") throws a TypeError (Cannot read properties of undefined (reading 'price')) because Array.prototype.find() returns the first matching item ({ name: "pen", price: 5 }), so found.price is 5.When "ruler" is not in cart, find() returns undefined. Trying to read undefined.price crashes the program.The function that must do is Guard against undefined before accessing .price and return a safe fallback—typically undefined or null.


## 5. The receipt must show the names as `notebook, pen, bag`. A classmate writes this code. What does it print? What do they change?

```js
const names = ["notebook", "pen", "bag"];
console.log(names.toString());
```
=It prints notebook,pen,bag (no spaces after the commas) because Array.prototype.toString() joins array elements with a comma and no space (",") by default.To change Use join(", ") so the separator explicitly includes a space after each comma.

## 6. `showBargains(cart, maxPrice)` returns one line with every item that costs `maxPrice` or less, for example `pen RM5, pencil RM8`, or `No bargains today` when there are none. A classmate's version keeps the items with `item.price < maxPrice`. Which call in this table gives a wrong result with their version? What does it return?

The cart is notebook RM12, pen RM5, bag RM30 and pencil RM8.

| Call | Result |
| --- | --- |
| `showBargains(cart, 10)` | `pen RM5, pencil RM8` |
| `showBargains(cart, 12)` | `notebook RM12, pen RM5, pencil RM8` |
| `showBargains(cart, 4)` | `No bargains today` |
| `showBargains([], 10)` | `No bargains today` |

=showBargains(cart, 12) gives the wrong result.It returns pen RM5, pencil RM8 instead of notebook RM12, pen RM5, pencil RM8.

## 7. In the challenge, `makeSaleCart(cart, discount)` returns a new cart in which each item costs `discount` less, and it must not change `cart`. A classmate writes this version. What are the three lines of output? Which rule does it break, and why?

```js
function makeSaleCart(cart, discount) {
  return cart.map(function (item) {
    item.price = item.price - discount;
    return item;
  });
}

const cart = [{ name: "pen", price: 5 }];
const saleCart = makeSaleCart(cart, 1);

console.log(cart[0].price);
console.log(saleCart === cart);
console.log(saleCart[0] === cart[0]);
```
=The code prints 4, false, and true, breaking the rule against mutating cart or its items because map() returns a new array (saleCart === cart is false) while mutating item.price in place and returning the same object reference (saleCart[0] === cart[0] is true), which overwrites the original price 5.