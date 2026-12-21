# Responding to user actions

In D004, `showCart(cart)` put the cart on the page. But the page only shows the cart. The
customer cannot add an item or take one out. Every script so far ran once, from top to bottom,
when the page loaded, and then it stopped.

In this lesson, the page responds to the customer. The customer types an item and its price,
and clicks "Add to cart". Each line of the cart gets a "Remove" button. At the end, the cart
page does this:

| The customer | The cart page |
| --- | --- |
| types `ruler` and `3`, and clicks "Add to cart" | shows `ruler RM3` at the end of the cart, in yellow, and the message `ruler added.` The two boxes are empty again. |
| clicks "Add to cart" with an empty price | shows `Enter a name and a price.` The cart does not change. |
| types `pen` and `5`, and clicks "Add to cart" | shows `pen is already in your cart.` The cart does not change. |
| clicks "Remove" on the line of the bag | shows the cart without the bag, and `bag removed.` |
| types a name and a price, and presses Enter | adds the item, as the button does. |

To get there, you learn how to run code when something happens on the page: a click, or a key.
You read what the customer typed, check it, change the cart, and show the cart again. As in the
lessons before, you first **predict** what the code does, then **run** it, then **compare** the
result with your prediction.

## Make the cart page

1. Copy the folder `d005-lesson-cart-actions` to a place outside the lesson folder. This is your
   working folder for the lesson. It has one file, `answers.md`, with the questions that you
   answer at the end of the lesson.
2. Open the folder in VS Code.
3. In the folder, make a file with the name `index.html`, and copy this code into it:

   ~~~html
   <!DOCTYPE html>
   <html lang="en">
     <head>
       <meta charset="UTF-8">
       <meta name="viewport" content="width=device-width, initial-scale=1.0">
       <title>Cart page</title>
       <style>
         .bargain {
           background: #fff3a6;
         }
       </style>
     </head>
     <body>
       <h1>Your cart</h1>
       <ul id="cart-list"></ul>
       <p id="message"></p>
       <label for="item-name">Item</label>
       <input id="item-name" type="text">
       <label for="item-price">Price (RM)</label>
       <input id="item-price" type="text">
       <button id="add-item" type="button">Add to cart</button>
       <button id="undo" type="button">Undo</button>
       <button id="checkout" type="button">Checkout</button>
       <script src="script.js"></script>
     </body>
   </html>
   ~~~

4. In the same folder, make a file with the name `script.js`, and copy this code into it. It is
   `showCart` from D004:

   ~~~js
   const list = document.querySelector("#cart-list");

   function showCart(cart) {
     list.replaceChildren();

     if (cart.length === 0) {
       const empty = document.createElement("li");
       empty.textContent = "Your cart is empty";
       list.append(empty);
       return;
     }

     cart.forEach(function (item) {
       const line = document.createElement("li");
       line.textContent = item.name + " RM" + item.price;
       if (item.price <= 10) {
         line.classList.add("bargain");
       }
       list.append(line);
     });
   }

   const cart = [
     { name: "notebook", price: 12 },
     { name: "pen", price: 5 },
     { name: "bag", price: 30 },
     { name: "pencil", price: 8 },
   ];

   showCart(cart);
   ~~~

5. Save both files, and open `index.html` in Chrome.
6. Open the Console with `Ctrl+Shift+J` (Windows) or `Cmd+Option+J` (macOS).

The page shows the four items, two boxes, and three buttons. The buttons do nothing yet. As in
D004, after each change to `script.js`, save, and reload the page with `Ctrl+R` (Windows) or
`Cmd+R` (macOS).

## Run code on a click: `addEventListener`

Start with the simplest button. The checkout is not ready yet, so a click on "Checkout" must
show a message. Copy these lines to the bottom of `script.js`:

~~~js
const message = document.querySelector("#message");
const checkoutButton = document.querySelector("#checkout");

checkoutButton.addEventListener("click", function () {
  message.textContent = "Checkout opens next week.";
});
~~~

Save, and reload. The message is not there yet. Click "Checkout": now the message appears.

Something that happens on the page, like a click, is an **event**. A function that runs when an
event happens is an **event listener**.

- `checkoutButton.addEventListener("click", function () { ... })` tells the browser: "each
  time someone clicks this button, call this function".
- The first argument is the name of the event, `"click"`, as a string.
- The second argument is the function. It is a callback, as in D003: you give the function to
  the browser, and the browser calls it later.

So the script now has two parts that run at different times. While the page loads, the script
runs from top to bottom once, and only **registers** the listener: it gives the function to the
browser. The body of the function runs later, once for each click, even long after the script
ended.

![Two moments. While the page loads, the script runs from top to bottom once, and addEventListener gives the function to the browser. The message stays empty. Later, each click on Checkout makes the browser call the function, and the message becomes Checkout opens next week.](assets/visuals/01-load-then-click.png)

*Loading registers the function. Each click runs it.*

### Predict three clicks and a reload

Click "Checkout" three times. Predict the message after the clicks. Then reload, and predict the
message again. Compare each time.

<details>
<summary>Check your prediction</summary>

After the clicks: one message, `Checkout opens next week.` Each click points the same
`textContent` to the same string. Nothing adds a new element, so three clicks look the same as
one. After the reload: no message. The reload builds the page again from `index.html`, where the
paragraph is empty, and the script only registers the listener again.

</details>

### Brackets call the function at once

The function of a listener can also have a name. Change the listener to this:

~~~js
function showCheckoutMessage() {
  message.textContent = "Checkout opens next week.";
}

checkoutButton.addEventListener("click", showCheckoutMessage);
~~~

It works as before. `showCheckoutMessage` has no brackets, so it is the function itself, as a
value. You saw this with `cart.forEach(showItem)` in D003.

### Predict brackets

Change the last line to `checkoutButton.addEventListener("click", showCheckoutMessage());`.
Predict what the page shows after the reload, before any click. Then predict what a click does.
Save, reload, click, and compare.

<details>
<summary>Check your prediction</summary>

After the reload, the message is already there, before any click. A click does nothing more.
`showCheckoutMessage()` calls the function at once, while the page loads, and the function
shows the message. The function returns `undefined`, so `addEventListener` gets `undefined` in
place of a function, and the browser has nothing to call on a click.

</details>

Then remove the brackets again.

## Read what the customer typed: `value`

The "Add to cart" button must read the name in the box "Item". An `<input>` element has a
property `value`: the text in the box now. Copy these lines to the bottom of `script.js`:

~~~js
const nameInput = document.querySelector("#item-name");
const addButton = document.querySelector("#add-item");

addButton.addEventListener("click", function () {
  message.textContent = "You typed: " + nameInput.value;
});
~~~

Save, and reload. Type `ruler` in the box "Item", and click "Add to cart". The message is
`You typed: ruler`. Change the text in the box, and click again: the message shows the new text.

The listener reads `nameInput.value` inside the function, so it reads the box at the moment of
the click.

### Predict a value read too early

Change the listener to this, so that the script reads the box before the listener:

~~~js
const name = nameInput.value;

addButton.addEventListener("click", function () {
  message.textContent = "You typed: " + name;
});
~~~

Type `ruler` in the box, and click "Add to cart". Predict the message. Save, reload, type, click,
and compare.

<details>
<summary>Check your prediction</summary>

`You typed: `, with nothing after it. `const name = nameInput.value;` runs once, while the page
loads. At that moment, the box is empty, so `name` is `""`. Typing changes the box later, but
`name` still points to the empty string. The listener must read `nameInput.value` itself, at the
moment of the click.

</details>

![The same box at two moments. At load, the script reads nameInput.value, and the box is empty, so name is an empty string. Later, the customer types ruler and clicks. A value read inside the listener is ruler. The name read at load is still the empty string.](assets/visuals/02-read-at-click.png)

*Read the box inside the listener, at the moment of the click.*

Then delete the line `const name = nameInput.value;`, and change the listener back, so that it
reads `nameInput.value` inside the function.

### Spaces around the text

Customers often type a space before or after a name by mistake: `" ruler "`. A string has a
method `trim()`. It returns the same text without the spaces at the start and at the end. It
does not change the spaces between two words. Copy these lines to the bottom of `script.js`:

~~~js
console.log("[" + "  ruler ".trim() + "]"); // [ruler]
console.log("[" + "blue pen ".trim() + "]"); // [blue pen]
console.log("[" + "   ".trim() + "]"); // []
~~~

The brackets in the output show where the text starts and ends. A text of only spaces becomes
`""`, an empty string. So after `trim()`, one check for `""` catches an empty box and a box with
only spaces. Then delete the three lines.

## Numbers from a text box: `Number`

The price comes from a box too, and the `value` of a box is always a string, even when the
customer types a number. Copy these lines to the bottom of `script.js`:

~~~js
const priceInput = document.querySelector("#item-price");
console.log(typeof priceInput.value); // string
~~~

A price as a string is a problem: `"5" + 2` is `"52"`, not 7, because `+` with a string joins
text. And `"12" <= 10` would compare a string with a number. So turn the text into a number
with `Number(text)`.

### Predict five conversions

Copy these lines to the bottom of `script.js`. Predict the five outputs before you reload:

~~~js
console.log(Number("5"));
console.log(Number("2.5"));
console.log(Number(" 4 "));
console.log(Number("abc"));
console.log(Number(""));
~~~

Save, reload, and compare.

<details>
<summary>Check your prediction</summary>

`5`, `2.5`, `4`, `NaN` and `0`. `Number` ignores the spaces around a number, so `" 4 "` gives 4.
`"abc"` is not a number, so the result is `NaN`. An empty string gives 0: that is the trap that
the check for `""` protects you from.

</details>

`NaN` means "not a number". It is the result of a conversion that failed. You cannot check it
with `=== NaN`, because `NaN` is not equal to anything, even to itself. Use `Number.isNaN`:

~~~js
console.log(Number.isNaN(Number("abc"))); // true
console.log(Number.isNaN(Number("5"))); // false
~~~

Look at the last line of the prediction again: `Number("")` is `0`, not `NaN`. An empty price
box would give an item that costs RM0. So check for an empty text first, before you convert it.

Then delete the `console.log` lines, but keep the line `const priceInput = ...`.

## Two checks in one condition: `||` and `&&`

The "Add to cart" button must refuse the item when any one of three things is wrong: the name
is empty, the price is empty, or the price is not a number. You could write three `if`
statements with the same message. JavaScript has a shorter way: join the three checks into one
condition with `||`, which you read as "or".

~~~js
if (name === "" || priceText === "" || Number.isNaN(price)) {
  message.textContent = "Enter a name and a price.";
  return;
}
~~~

- `a || b` is `true` when `a` is true, or `b` is true, or both. It is `false` only when both are
  false.
- `a && b` (read as "and") is `true` only when `a` and `b` are both true.

For example, the shop has free delivery when the cart has at least one item and its total is
RM50 or more. Both must be true, so the shop needs `&&`:

~~~js
const itemCount = 3;
const total = 55;

console.log(itemCount > 0 && total >= 50); // true
console.log(itemCount > 0 && total >= 60); // false
console.log(itemCount === 0 || total >= 60); // false
console.log(itemCount === 0 || total >= 50); // true
~~~

| `a` | `b` | `a && b` | `a \|\| b` |
| --- | --- | --- | --- |
| true | true | true | true |
| true | false | false | true |
| false | true | false | true |
| false | false | false | false |

JavaScript also stops early. For `a || b`, when `a` is true, the result is true, so it does not
look at `b`. For `a && b`, when `a` is false, it does not look at `b`.

### Predict the check

Here is the check of "Add to cart" again. For each line of this table, predict if the item is
refused:

| `name` | `priceText` |
| --- | --- |
| `"ruler"` | `"3"` |
| `""` | `"3"` |
| `"eraser"` | `"abc"` |
| `"eraser"` | `""` |

Then compare.

<details>
<summary>Check your prediction</summary>

- `"ruler"` and `"3"`: not refused. All three checks are false, so `||` gives false.
- `""` and `"3"`: refused, because `name === ""` is true. JavaScript does not look at the other
  checks.
- `"eraser"` and `"abc"`: refused. `Number("abc")` is `NaN`, so `Number.isNaN(price)` is true.
- `"eraser"` and `""`: refused, because `priceText === ""` is true. Without this check,
  `Number("")` would give 0, and the eraser would cost RM0.

</details>

You do not run this check alone. The next section puts it into the listener.

## Change the cart, then show it again

Now the "Add to cart" button can do its real job. Change the listener of `addButton` to this:

~~~js
addButton.addEventListener("click", function () {
  const name = nameInput.value.trim();
  const priceText = priceInput.value.trim();
  const price = Number(priceText);

  if (name === "" || priceText === "" || Number.isNaN(price)) {
    message.textContent = "Enter a name and a price.";
    return;
  }

  cart.push({ name: name, price: price });
  showCart(cart);
  message.textContent = name + " added.";
  nameInput.value = "";
  priceInput.value = "";
});
~~~

Save, and reload. Type `ruler` and `3`, and click "Add to cart". The cart shows `ruler RM3` at
the end, in yellow.

Read it from top to bottom:

- The first three lines read both boxes, at the moment of the click, and convert the price.
- The `if` refuses the item when one of the checks fails. The `return` ends the function, so
  the cart does not change.
- `cart.push` adds the new item to the cart, as in D002.
- `showCart(cart)` shows the whole cart again, from the array.
- The last lines show a message, and empty both boxes for the next item. You can point `value`
  to a new string, as you did with `textContent`.

Look at what the listener does not do: it does not make an `<li>` itself. It changes the array,
and then lets `showCart` build the page from the array. The array is the one place where the
cart lives. The page is only a picture of it.

Why not append one `<li>` for the new item? Then the page and the array would be two copies of
the cart, like the two arrays `cart` and `prices` in D003. Each change must then happen twice,
and one forgotten line makes the page show a cart that does not exist. With one array and one
function that shows it, the page always agrees with the cart.

![A loop. The customer clicks. The listener reads the boxes, then changes the cart array with push. Then showCart builds the list again from the cart. The page shows the new cart, and waits for the next click.](assets/visuals/03-event-change-show.png)

*Each event changes the cart. Then `showCart` builds the page from the cart.*

### Predict four items

Reload, so that you start from the four items. Then add these items one after the other, and
predict the message and the cart after each click:

| Item | Price (RM) |
| --- | --- |
| `ruler` | `3` |
| (empty) | `3` |
| `eraser` | `abc` |
| `  glue ` (with spaces) | ` 4 ` (with spaces) |

Compare after each click.

<details>
<summary>Check your prediction</summary>

- `ruler`, `3`: the cart shows five items, `ruler RM3` at the end in yellow. The message is
  `ruler added.`, and both boxes are empty.
- (empty), `3`: `Enter a name and a price.` The cart does not change, and the price box keeps
  `3`, because the `return` ends the function before the lines that empty the boxes.
- `eraser`, `abc`: `Enter a name and a price.` The cart does not change.
- `  glue `, ` 4 `: the cart shows `glue RM4` at the end, in yellow, and `glue added.` `trim()`
  removed the spaces from the name, and `Number` read the price without them.

</details>

## A "Remove" button on each line

Each line of the cart needs its own "Remove" button. The buttons do not exist in `index.html`:
`showCart` makes the lines, so `showCart` must make the buttons too. Change the `forEach` in
`showCart` to this:

~~~js
cart.forEach(function (item, index) {
  const line = document.createElement("li");
  line.textContent = item.name + " RM" + item.price + " ";
  if (item.price <= 10) {
    line.classList.add("bargain");
  }

  const removeButton = document.createElement("button");
  removeButton.textContent = "Remove";
  removeButton.setAttribute("type", "button");
  removeButton.addEventListener("click", function () {
    cart.splice(index, 1);
    showCart(cart);
    message.textContent = item.name + " removed.";
  });
  line.append(removeButton);

  list.append(line);
});
~~~

Save, and reload. Each line has a "Remove" button. Click "Remove" on the bag: the bag goes, and
the message is `bag removed.`

- The callback now has a second parameter, `index`, as in D003.
- For each item, the callback makes a button, gives it a listener, and appends it to the line.
  The text of the line ends with a space, so that the button does not touch the price.
- The listener is written inside the callback, so it can use the `item` and the `index` of that
  call. The button of the pen remembers index 1. As in D003, code inside a block can use the
  names of the blocks around it.
- On a click, the listener removes the item at its index with `splice` from D002, and shows the
  cart again.

Why show the whole cart again after `splice`? Each item after the removed one moves one index
down. The bag was at index 2, and after the pen goes, it is at index 1. `showCart` makes new
lines and new buttons, and each new button gets the new index.

### Predict a "Remove" without `showCart`

Delete the line `showCart(cart);` in the listener of `removeButton`. Save, and reload. Click
"Remove" on the pen. Then click "Remove" on the pen again. Predict what the page shows after each
click, and which items are in the cart. After the clicks, type `cart` in the Console to see the
array.

<details>
<summary>Check your prediction</summary>

After each click, the page still shows all four items, and the message is `pen removed.` After
the first click, the cart is notebook, bag and pencil: the pen is gone from the array, but the
page did not change. The second click uses the same old button of the pen, which still has
index 1. `splice(1, 1)` now removes the bag, because the bag moved to index 1. The cart is
notebook and pencil, and the page shows four items. This is why each change to the cart must
end with `showCart(cart)`.

</details>

Then undo the change, so that `showCart(cart);` is back.

## Already in your cart: `some`

The customer types `pen` and `5`, and clicks "Add to cart". Now the cart has two lines for the
pen. The shop wants one line for each item, and a message: "pen is already in your cart". In
D003, `some` answered exactly this question. In the listener of `addButton`, copy these lines
between the `if` and `cart.push`:

~~~js
const inCart = cart.some(function (item) {
  return item.name === name;
});
if (inCart) {
  message.textContent = name + " is already in your cart.";
  return;
}
~~~

Save, and reload. Type `pen` and `5`, and click "Add to cart". The message is
`pen is already in your cart.`, and the cart does not change.

`inCart` is already `true` or `false`, so the `if` can use it directly: `if (inCart)` runs the
block when `inCart` is `true`. It does the same as `if (inCart === true)`.

### Predict a capital letter

Type `Pen` (with a capital P) and `5`, and click "Add to cart". Predict the result. Compare.

<details>
<summary>Check your prediction</summary>

The cart gets a new line, `Pen RM5`, and the message is `Pen added.` `"Pen" === "pen"` is false,
because a capital letter is a different character. So `some` finds no match. To treat them as
the same item, a shop would compare both names in lowercase.

</details>

## Press Enter to add: the event object

Many customers press Enter after they type the price, and do not click the button. Pressing a
key is an event too: `"keydown"`. But the box gets a `"keydown"` event for every key, and only
Enter must add the item. So the listener must know which key was pressed.

When the browser calls a listener, it gives it one argument: an **event object**, with the
details of the event. For a key, `event.key` is the name of the key, for example `"a"` or
`"Enter"`.

Two events must now run the same code: a click on the button, and Enter in the price box. So
give that code a name. Change the line `addButton.addEventListener("click", function () {` to
this:

~~~js
function addItem() {
~~~

and change the `});` at the end of that listener to `}`. Then copy these lines below the
function:

~~~js
addButton.addEventListener("click", addItem);

priceInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addItem();
  }
});
~~~

Save, and reload. Type `ruler`, then `3`, and press Enter in the price box. The ruler goes into
the cart.

- `addItem` is the same code as before, with a name. The click listener gets it without
  brackets, so that the browser calls it later.
- The `"keydown"` listener has a parameter, `event`. The browser fills it in with the event
  object.
- Only when the key is `"Enter"`, the listener calls `addItem()`. Here the brackets are right:
  the listener runs now, because a key was pressed, and it calls `addItem` at once.

### Predict Enter in the name box

Type `glue` in the box "Item", and press Enter there, with the price box empty. Predict the
result. Compare.

<details>
<summary>Check your prediction</summary>

Nothing happens. The `"keydown"` listener is on the price box only. The name box has no listener,
so Enter there does nothing. Press Enter in the price box: then `addItem` runs, and shows
`Enter a name and a price.`, because the price is empty.

</details>

### Other events

`addEventListener` works the same way for every event. Only the name of the event changes.
These are the events you will use most:

| Event | When it happens |
| --- | --- |
| `"click"` | The user clicks an element, or presses Enter or Space on a button. |
| `"keydown"` | The user presses a key. `event.key` names the key. |
| `"input"` | The text in a box changes, after each key. |
| `"change"` | The user changes a box and then leaves it, or chooses another option in a list. |
| `"mouseover"`, `"mouseout"` | The pointer moves onto an element, or off it. |

## Put the cart page together

Now you have every piece. Here is the whole script. Delete everything in `script.js`, and copy
this code into it:

~~~js
const list = document.querySelector("#cart-list");
const message = document.querySelector("#message");
const nameInput = document.querySelector("#item-name");
const priceInput = document.querySelector("#item-price");
const addButton = document.querySelector("#add-item");
const checkoutButton = document.querySelector("#checkout");

function showCart(cart) {
  list.replaceChildren();

  if (cart.length === 0) {
    const empty = document.createElement("li");
    empty.textContent = "Your cart is empty";
    list.append(empty);
    return;
  }

  cart.forEach(function (item, index) {
    const line = document.createElement("li");
    line.textContent = item.name + " RM" + item.price + " ";
    if (item.price <= 10) {
      line.classList.add("bargain");
    }

    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove";
    removeButton.setAttribute("type", "button");
    removeButton.addEventListener("click", function () {
      cart.splice(index, 1);
      showCart(cart);
      message.textContent = item.name + " removed.";
    });
    line.append(removeButton);

    list.append(line);
  });
}

function addItem() {
  const name = nameInput.value.trim();
  const priceText = priceInput.value.trim();
  const price = Number(priceText);

  if (name === "" || priceText === "" || Number.isNaN(price)) {
    message.textContent = "Enter a name and a price.";
    return;
  }

  const inCart = cart.some(function (item) {
    return item.name === name;
  });
  if (inCart) {
    message.textContent = name + " is already in your cart.";
    return;
  }

  cart.push({ name: name, price: price });
  showCart(cart);
  message.textContent = name + " added.";
  nameInput.value = "";
  priceInput.value = "";
}

function showCheckoutMessage() {
  message.textContent = "Checkout opens next week.";
}

addButton.addEventListener("click", addItem);

priceInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addItem();
  }
});

checkoutButton.addEventListener("click", showCheckoutMessage);

const cart = [
  { name: "notebook", price: 12 },
  { name: "pen", price: 5 },
  { name: "bag", price: 30 },
  { name: "pencil", price: 8 },
];

showCart(cart);
~~~

Save, and reload. If your page does not work, compare it with the
[worked example](worked-example/README.md): it has this page and this script. The "Undo" button
does nothing yet. It is for the challenge.

Read the order of the script:

1. The `const` lines at the top find the elements once.
2. The functions only describe what to do. Nothing runs yet.
3. The `addEventListener` lines register the listeners.
4. The cart is made, and `showCart(cart)` shows it.

After that, the script has ended. Every later change comes from a listener: a click or a key
calls a function, the function changes the cart, and `showCart` shows it again.

`addItem` uses `cart`, but `cart` is made below the function. This works, because the body of
`addItem` runs only on a click, and by then the script has made the cart.

### Test the whole page

Reload before each test. Do each action, and check the result in the page:

| Test | Action | Expected result |
| --- | --- | --- |
| a new item | type `ruler` and `3`, click "Add to cart" | `ruler RM3` in yellow at the end, `ruler added.`, both boxes empty |
| an empty name | type only `3`, click "Add to cart" | `Enter a name and a price.`, the cart does not change |
| a price that is not a number | type `eraser` and `abc`, click "Add to cart" | `Enter a name and a price.`, the boxes keep their text |
| an item already in the cart | type `pen` and `5`, click "Add to cart" | `pen is already in your cart.` |
| Enter | type `glue` and `4`, press Enter in the price box | `glue RM4` at the end, `glue added.` |
| remove | click "Remove" on the bag | notebook, pen and pencil, `bag removed.` |
| remove twice | click "Remove" on the notebook, then on the pen | bag and pencil, `pen removed.` |
| remove all | click "Remove" four times | `Your cart is empty` |

If a click does nothing, look at the Console first. An error there means the script stopped
before it registered the listener.

## Challenge: Undo

This task has no example in the lesson. You decide the steps yourself. Start from the whole
script of the last section.

Customers click "Remove" by mistake. The shop wants an "Undo" button: it puts back the item that
the customer removed last. The button is already in `index.html`, with the id `undo`.

- A click on "Undo" puts the last removed item back into the cart, at the same place where it
  was, and shows the cart again. The message is `<name> is back.`, for example `pen is back.`
- Undo works only once for each removal. When nothing was removed since the page loaded, or
  since the last undo, a click on "Undo" shows `Nothing to undo.`, and the cart does not change.
- Adding an item does not change what "Undo" puts back.

Write your predicted result next to each test before you run it. Reload before each test. Your
page must give the results in this table:

| Actions | The cart shows | The message |
| --- | --- | --- |
| Undo | notebook, pen, bag, pencil | `Nothing to undo.` |
| Remove the pen, Undo | notebook, pen, bag, pencil | `pen is back.` |
| Remove the pen, remove the bag, Undo | notebook, bag, pencil | `bag is back.` |
| Remove the pen, remove the bag, Undo, Undo | notebook, bag, pencil | `Nothing to undo.` |
| Remove the notebook, add `ruler` and `3`, Undo | notebook, pen, bag, pencil, ruler | `notebook is back.` |
| Remove all four items, Undo | pencil | `pencil is back.` |

When all the results are correct, answer question 7 in `answers.md` (see "Explain what you
learned" below).

<details>
<summary>Hint: where does "Undo" find the removed item?</summary>

The listener of "Undo" runs at a different time from the listener of "Remove". Where can the
listener of "Remove" keep the item and its index, so that the listener of "Undo" can read them
later? Look at where `cart` is made.

</details>

<details>
<summary>Hint: the item comes back at the end of the cart</summary>

`push` adds at the end. Which array method from D002 can put an item at an index?

</details>

<details>
<summary>Hint: a second Undo puts the item back again</summary>

After an undo, how can your code remember that nothing is left to undo? Think of a value that
means "no item", like `null` from D004.

</details>

## Use what you learned in the exercises

Do the exercises of this lesson. The exercises, and what you submit, are in
the exercises.

## When something goes wrong

### A click does nothing

Open the Console. If it shows an error, the script stopped before it registered the listener.
Fix the first error. If there is no error, log the element that you give the listener to: a
wrong selector gives `null`, and then `addEventListener` gives the error
`Cannot read properties of null (reading 'addEventListener')`. Also check the name of the event:
`"Click"` or `"onclick"` is not `"click"`.

### The listener runs once when the page loads, and not on a click

The listener has brackets: `addEventListener("click", addItem())`. The brackets call the
function at once, while the page loads. Give the function without brackets. See "Brackets call
the function at once".

### The value is always empty, or old

The script reads `value` outside the listener, when the page loads. Read it inside the listener.
See "Read what the customer typed".

### A price joins like text: `"5" + 2` gives `52`

The `value` of a box is always a string. Convert it with `Number()` before you calculate with
it. See "Numbers from a text box".

### An empty price adds an item that costs RM0

`Number("")` is `0`, not `NaN`. Check for an empty text before you convert it.

### "Remove" removes the wrong item

The page and the array disagree: the listener changed the array, but did not show the cart
again, so the buttons have old indexes. Call `showCart(cart)` after each change to the cart. See
"A "Remove" button on each line".

### The page shows an item that is not in the cart, or the other way round

Some code changed the page without the array, or the array without the page. Change only the
array, and then call `showCart`.

## Explain what you learned

Each question uses code that is not in the lesson. Work out the answer first, then check it in
the browser, with the `index.html` of this lesson.

Your working folder already has `answers.md`, with these questions. Write your answers in
the file:

````markdown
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


## 3. A classmate wants to show the price with RM2 of delivery. The customer types `5` in `<input id="item-price">`, and clicks outside the box. What does the message show? Why? What do they change?

```js
const priceInput = document.querySelector("#item-price");
const message = document.querySelector("#message");

priceInput.addEventListener("change", function () {
  const total = priceInput.value + 2;
  message.textContent = "With delivery: RM" + total;
});
```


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


## 6. A classmate's "Add to cart" listener appends a new line to the list, and does not change the cart. The cart starts with notebook, pen, bag and pencil, and every "Remove" button calls `showCart(cart)` after `splice`, as in the lesson. The customer adds `ruler` with a price of `3`, and then clicks "Remove" on the bag. What does the cart page show after each of the two actions? Why?

```js
addButton.addEventListener("click", function () {
  const line = document.createElement("li");
  line.textContent = nameInput.value + " RM" + priceInput.value;
  list.append(line);
});
```


## 7. In the challenge, "Undo" puts the last removed item back into the cart, at the same place where it was. A classmate's "Undo" puts the item back with `cart.push(lastRemoved);`. Which of these tests gives a wrong result with their version? What does the cart show?

The cart starts with notebook, pen, bag and pencil. Each test starts from a reload.

| Actions | The cart shows |
| --- | --- |
| Remove the pen, Undo | notebook, pen, bag, pencil |
| Remove the pencil, Undo | notebook, pen, bag, pencil |
| Remove all four items, Undo | pencil |

````

1. Open `answers.md` in your working folder.
2. Write your answer below each question. One to three sentences for each answer is enough.
3. Save the file.

Keep `answers.md`, `index.html` and your `script.js` with the challenge in your working folder.
You submit them with the exercises (see the exercises).

## What comes next

Next, do the exercises (see the exercises).

After the exercises, the module ends with the assessment A001. You build a page from a written
requirement, with new data and a new page. It uses the same steps as this lesson: an event,
a check of what the user gave you, a change to an array, and a function that shows the array on
the page.

## References

The lesson gives all the explanation that you need for the exercises. To understand JavaScript
more deeply, spend some of your own time on these two free resources. They explain each idea in
much more detail than this lesson.

- [Just JavaScript](https://justjavascript.com/learn): a free course by Dan Abramov and Maggie
  Appleton. It builds a clear picture of how values and variables work in JavaScript.
- [Eloquent JavaScript](https://eloquentjavascript.net/): a free book by Marijn Haverbeke that
  you can read online. It starts from the basics of programming and goes far beyond them, and
  it has a chapter on events in the browser.

Use MDN as your reference:

- [MDN: JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript): the documentation
  of JavaScript. When you want to know exactly what an operator, a statement or a built-in
  function does, look it up here. MDN also documents every event, and the properties of the
  event object.
