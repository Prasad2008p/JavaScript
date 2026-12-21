# Responding to user actions: my answers

## 1. A classmate wants a "Thank you" message when the customer clicks Checkout. The page has `<button id="checkout">` and `<p id="message">`. What does the page show after the reload, before any click? What happens on a click? Why? What do they change?

```js
const message = document.querySelector("#message");
const checkoutButton = document.querySelector("#checkout");

function showThanks() {
  message.textContent = "Thank you!";
}

checkoutButton.addEventListener("click", showThanks());
```
=After reload the page shows Thank you!, clicking does nothing because showThanks() runs immediately and registers undefined, so they should pass showThanks instead.

## 2. A classmate wants a search: the customer types a name in `<input id="item-name">` and clicks `<button id="add-item">`, and the message shows `Searching for ` and the name. The customer types `ruler` and clicks. What does the message show? Why? What do they change?

```js
const nameInput = document.querySelector("#item-name");
const addButton = document.querySelector("#add-item");
const message = document.querySelector("#message");
const searchText = nameInput.value.trim();

addButton.addEventListener("click", function () {
  message.textContent = "Searching for " + searchText;
});
```
=It shows Searching for  because searchText was read once on load while the input was empty, so they should read and trim nameInput.value inside the click handler.

## 3. A classmate wants to show the price with RM2 of delivery. The customer types `5` in `<input id="item-price">`, and clicks outside the box. What does the message show? Why? What do they change?

```js
const priceInput = document.querySelector("#item-price");
const message = document.querySelector("#message");

priceInput.addEventListener("change", function () {
  const total = priceInput.value + 2;
  message.textContent = "With delivery: RM" + total;
});
```
=It shows With delivery: RM52 because "5" + 2 concatenates strings instead of adding numbers, so they should convert priceInput.value with Number() first.

## 4. "Add to cart" must refuse an item when the name is empty, or the price is empty, or the price is not a number. A classmate writes the check below. Which of the four inputs in the table get into the cart with their check, but must be refused? Why?

```js
const name = nameInput.value.trim();
const priceText = priceInput.value.trim();
const price = Number(priceText);

if (name === "" && priceText === "") {
  message.textContent = "Enter a name and a price.";
  return;
}
```

| Item | Price (RM) |
| --- | --- |
| `ruler` | `3` |
| (empty) | `3` |
| `eraser` | (empty) |
| (empty) | (empty) |

=(empty) with 3 and ruler with (empty) get in improperly because && only blocks when both fields are empty and ignores NaN, so they should use || plus a Number.isNaN(price) (and empty-price) check.

## 5. A classmate shows each item of a wishlist with a "Remove" button. The wishlist is `["pen", "bag", "ruler"]`, and the page shows the three lines. The customer clicks "Remove" on the bag, and then "Remove" on the ruler. What does the page show after each click? What is in `wishlist` after the two clicks? Why?

```js
const list = document.querySelector("#cart-list");
const wishlist = ["pen", "bag", "ruler"];

wishlist.forEach(function (name, index) {
  const line = document.createElement("li");
  line.textContent = name + " ";
  const removeButton = document.createElement("button");
  removeButton.textContent = "Remove";
  removeButton.addEventListener("click", function () {
    wishlist.splice(index, 1);
  });
  line.append(removeButton);
  list.append(line);
});
```
=After the first click the page still shows all three items and wishlist becomes ["pen", "ruler"], and after the second click the page still shows all three items while wishlist stays ["pen", "ruler"], because the listeners never re-render the DOM and use stale captured indices after splice.

## 6. A classmate's "Add to cart" listener appends a new line to the list, and does not change the cart. The cart starts with notebook, pen, bag and pencil, and every "Remove" button calls `showCart(cart)` after `splice`, as in the lesson. The customer adds `ruler` with a price of `3`, and then clicks "Remove" on the bag. What does the cart page show after each of the two actions? Why?

```js
addButton.addEventListener("click", function () {
  const line = document.createElement("li");
  line.textContent = nameInput.value + " RM" + priceInput.value;
  list.append(line);
});
```
=Adding ruler shows the four original items plus ruler RM3 (while cart stays unchanged), and removing bag shows notebook, pen, pencil because showCart(cart) rebuilds the DOM from cart and wipes out the untracked appended line.

## 7. In the challenge, "Undo" puts the last removed item back into the cart, at the same place where it was. A classmate's "Undo" puts the item back with `cart.push(lastRemoved);`. Which of these tests gives a wrong result with their version? What does the cart show?

The cart starts with notebook, pen, bag and pencil. Each test starts from a reload.

| Actions | The cart shows |
| --- | --- |
| Remove the pen, Undo | notebook, pen, bag, pencil |
| Remove the pencil, Undo | notebook, pen, bag, pencil |
| Remove all four items, Undo | pencil |


=Only Remove the pen, Undo gives the wrong result with cart.push(lastRemoved) because it shows notebook, bag, pencil, pen instead of restoring pen in place (while Remove the pencil, Undo shows notebook, pen, bag, pencil and Remove all four items, Undo shows pencil).