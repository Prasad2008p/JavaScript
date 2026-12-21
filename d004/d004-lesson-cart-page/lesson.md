# Changing the page with JavaScript

In D003, `showBargains` made one line of text, and you read it in the terminal. But a customer
never sees your terminal. The customer sees a web page. So the shop needs code that changes the
page itself.

In this lesson, you write `showCart(cart)`. It puts each item of the cart on the cart page, as
one line of a list, and gives the bargains (RM10 or less) a yellow background. At the end, it
gives these results:

| You call | The cart page shows |
| --- | --- |
| `showCart(cart)`, with the cart of D003 | four lines: `notebook RM12`, `pen RM5`, `bag RM30`, `pencil RM8`. The pen and the pencil are yellow. |
| `showCart([])` | one line: `Your cart is empty` |
| `showCart(cart)`, two times | still four lines, not eight |

To get there, you learn how JavaScript sees a page: as objects, one for each element. You find
an element, change its text and its look, make new elements, and remove old ones. As in the
lessons before, you first **predict** what the code does, then **run** it, then **compare** the
result with your prediction.

## Make the cart page

Node has no page, so this lesson runs in the browser.

1. Copy the folder `d004-lesson-cart-page` to a place outside the lesson folder. This is your
   working folder for the lesson. It has `lesson.md`, this lesson as one Markdown file, and `answers.md`, with the questions that you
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
       <h1 id="title">Cart</h1>
       <p id="sale-note">Sale ends today!</p>
       <ul id="cart-list">
         <li>Loading the cart...</li>
       </ul>
       <h2 id="shelf-title">Bargains</h2>
       <ul id="shelf"></ul>
       <script src="script.js"></script>
     </body>
   </html>
   ~~~

4. In the same folder, make a file with the name `script.js`, and copy this line into it:

   ~~~js
   console.log("The script runs");
   ~~~

5. Save both files, and open `index.html` in Chrome.
6. Open the Console with `Ctrl+Shift+J` (Windows) or `Cmd+Option+J` (macOS).

The page shows the heading "Cart", the sale note, the line "Loading the cart..." and the
heading "Bargains". The Console shows `The script runs`. The list under "Bargains" stays empty
until the challenge at the end of the lesson.

The `<script>` element is the last element in `<body>`. The browser reads the page from top to
bottom, so when the script runs, every element above it is already there.

In the browser, a change takes one more step than in Node: save `script.js`, then reload the
page with `Ctrl+R` (Windows) or `Cmd+R` (macOS). Each reload starts again from `index.html`,
and runs the whole script again.

## The page is a tree of objects

When the browser reads `index.html`, it makes one JavaScript object for each element. Each
object knows its text, its classes, its attributes, and which elements are inside it. Together,
these objects are the **DOM**, the Document Object Model. Your script never changes
`index.html`. It changes these objects, and the browser shows each change at once.

The objects follow the nesting of the HTML. The `<ul>` is inside `<body>`, so its object is a
child of the object for `<body>`. The `<li>` is inside the `<ul>`, so it is a child of the
`<ul>`:

![A tree. body is at the top. Its children are h1#title, p#sale-note, ul#cart-list, h2#shelf-title, ul#shelf and script. ul#cart-list has one child, li, with the text Loading the cart....](assets/visuals/01-page-tree.png)

*Each element is an object. An element inside another element is its child.*

You can see the tree in Chrome. Open the Elements panel with `Ctrl+Shift+C` (Windows) or
`Cmd+Option+C` (macOS). Click the small triangles to open and close an element. The Elements
panel shows the objects as they are now, not the file: after your script changes the page, the
panel shows the change too.

The whole page is one object, `document`. Your script starts there to find every other element.

## Find an element: `querySelector`

To change the heading, you first need its object. Delete everything in `script.js`, and copy
this code into it:

~~~js
const title = document.querySelector("#title");

console.log(title);
console.log(title.textContent);
~~~

Save, and reload the page. The Console shows the element `<h1 id="title">Cart</h1>`, then
`Cart`.

- `document.querySelector(selector)` returns the first element that matches the selector.
- The selector is a CSS selector, as in your CSS files: `#title` is the element with the id
  `title`, `.bargain` is an element with the class `bargain`, and `li` is an `<li>` element.
- `title.textContent` is the text inside the element.

You can also find an element by its id with `document.getElementById("title")`. It gives the
same result. Look at the argument: it is the id, with no `#`, because it is not a selector. This
lesson uses `querySelector`, because it takes any selector.

To get every match, not only the first, use `querySelectorAll`. Copy these lines to the bottom
of `script.js`:

~~~js
const lines = document.querySelectorAll("#cart-list li");
console.log(lines.length); // 1
~~~

`querySelectorAll` returns a list of all the matches. It has a `length`, and you can go through
it with `forEach`, as with an array. The cart list has only one `<li>` for now, so the length
is 1. The selector `#cart-list li` means "each `<li>` inside the element with the id
`cart-list`".

### When nothing matches

What does `querySelector` give when no element matches? Copy this line to the bottom of
`script.js`:

~~~js
console.log(document.querySelector("#basket")); // null
~~~

No element has the id `basket`, so `querySelector` returns `null`. `null` means "no object".
It is like `undefined` in D003: JavaScript does not stop yet. It stops when you use the result.
Copy this line to the bottom of `script.js`, and reload:

~~~js
document.querySelector("#basket").textContent = "Your cart";
~~~

The Console shows an error:

~~~text
TypeError: Cannot set properties of null (setting 'textContent')
~~~

You know this error from D003, where it said `undefined`. Here, the value in front of the dot
is `null`, and `null` has no properties. When you see `null` in this error, check the selector:
a missing `#`, a typo, or an id that is not in the HTML. Then delete the line.

### Predict three selections

Delete everything in `script.js`, and copy this code into it. Predict the three outputs before
you reload:

~~~js
console.log(document.querySelector("#titel"));
console.log(document.querySelectorAll("li").length);
console.log(document.querySelector("li").textContent);
~~~

Save, reload, and compare.

<details>
<summary>Check your prediction</summary>

`null`, `1` and `Loading the cart...`. No element has the id `titel` (a typo for `title`), so
the first `querySelector` returns `null`. The page has one `<li>`, so `querySelectorAll("li")`
has a length of 1. The last line finds that same `<li>`, and reads its text.

</details>

## Change the text: `textContent`

`textContent` is a property, like `item.price` in D003. You can read it, and you can point it
to a new value. Delete everything in `script.js`, and copy this code into it:

~~~js
const title = document.querySelector("#title");

title.textContent = "Your cart";
~~~

Save, and reload. The heading now says "Your cart". Open `index.html` in VS Code: it still says
`Cart`. The script changed the object of the heading, not the file. Look at the Elements panel:
it shows `<h1 id="title">Your cart</h1>`, because it shows the objects.

The Elements panel also lets you change the page by hand: double-click a text, and type. That
change is gone after the next reload, because the reload builds the page again from
`index.html` and runs your script again. Only what your script does comes back each time.

### Predict text that looks like HTML

Change the last line to this:

~~~js
title.textContent = "<em>Your</em> cart";
~~~

Does the heading show "Your" in italics, or something else? Predict, then save, reload, and
compare.

<details>
<summary>Check your prediction</summary>

The heading shows `<em>Your</em> cart`, with the angle brackets, and nothing is in italics.
`textContent` is always plain text. The browser does not read it as HTML, so it makes no `<em>`
element. In the Elements panel, the heading has no child element.

</details>

Then change the line back to `title.textContent = "Your cart";`.

### Why this course does not use `innerHTML`

You may see a second property in other code, `innerHTML`. It reads the string as HTML. Change
the last line of `script.js` to this:

~~~js
title.innerHTML = "<em>Your</em> cart";
~~~

Save, and reload. Now "Your" is in italics, and the Elements panel shows a real `<em>` element
inside the heading. Here, `innerHTML` is safe, because you wrote every character of the string
yourself.

The danger starts when the string comes from someone else. Say the shop lets customers write a
review of a product, and shows each review to every visitor. A customer, Ali, writes this as a
review:

~~~html
<img src='x' onerror='alert(document.title)'>
~~~

If the shop puts each review on the page with `innerHTML`, this happens in the browser of every
visitor who opens the page:

1. The browser reads the review as HTML, and makes a real `<img>` element.
2. There is no image file with the name `x`, so the image fails to load.
3. `onerror` is an attribute that holds code: the browser runs it when the image fails to load.
   So the browser runs Ali's code, as if it were part of the shop.

`alert(...)` opens a small message box, and `document.title` is the text of the page's
`<title>` element. So Ali's code reads the page and shows what it found. A real attacker writes
code that does more: it reads what the visitor sees on the page, or sends requests to the shop
as that visitor, for example to change the address on the visitor's account. Ali never touched
the shop's code. Ali only gave the shop a string, and `innerHTML` turned the string into code.
This attack has a name: cross-site scripting, or XSS.

You can watch it happen on your own page. Change the last line to this, save, and reload:

~~~js
title.innerHTML = "<img src='x' onerror='alert(document.title)'>";
~~~

A message box opens with the text `Cart page`: the review's code read your page. Click "OK".
Now change `innerHTML` to `textContent` in the same line, save, and reload. The heading shows
the review as plain characters, `<img src='x' onerror='alert(document.title)'>`, and no box
opens. `textContent` makes no element, so there is no `onerror` to run.

You may read that a `<script>` element in the string is the danger. Try
`title.innerHTML = "<script>alert(1)</script>";`, and nothing happens: the browser does not run
a `<script>` element that `innerHTML` makes. That does not make `innerHTML` safe, because the
image above runs code with no `<script>` element at all.

So the rule is not "never use `innerHTML`". It is: never give `innerHTML` a string that someone
else can type or change, such as a name, a review, or anything from a form. If the HTML is fixed
text that you wrote in your own code, `innerHTML` is safe. This course uses `textContent` for all
text, so you never have to check where a string came from.

Then change the line back to `title.textContent = "Your cart";`.

## Change the look: classes

The shop wants the sale note to stand out. You can change the look of an element from
JavaScript. Copy these lines to the bottom of `script.js`:

~~~js
const note = document.querySelector("#sale-note");

note.style.background = "#fff3a6";
~~~

Save, and reload. The note has a yellow background. It works, but now the colour is in your
script, and the CSS of the page does not know it. If the shop changes its yellow, someone must
find each colour in each script.

The page already has a CSS rule for this look: the class `bargain` in the `<style>` element.
So JavaScript only has to give the note that class. Delete the line with `note.style`, and copy
this line in its place:

~~~js
note.classList.add("bargain");
~~~

Save, and reload. The note is yellow again, and the colour now comes from the CSS. In the
Elements panel, the note shows `class="bargain"`.

- `classList.add("bargain")` gives the element the class. The name has no dot, because it is
  not a selector.
- `classList.remove("bargain")` takes the class away.
- `classList.toggle("bargain")` adds the class if the element does not have it, and removes it
  if it does.

Keep the look in CSS, and let JavaScript only add and remove classes.

### Predict in the Console

The Console can also run code on the open page. Each line runs at once when you press Enter,
and it can use the names from your script, like `note`. Type these three lines in the Console,
one at a time. Before each line, predict if the note will be yellow:

~~~js
note.classList.remove("bargain");
note.classList.toggle("bargain");
note.classList.toggle("bargain");
~~~

Compare after each line.

<details>
<summary>Check your prediction</summary>

- After `remove`: not yellow. The note loses the class.
- After the first `toggle`: yellow. The note did not have the class, so `toggle` adds it.
- After the second `toggle`: not yellow. Now it has the class, so `toggle` removes it.

In the Console, each `toggle` line also shows `true` or `false`: `true` when the element has the
class after the call.

</details>

Code that you type in the Console is gone after a reload, like a change in the Elements panel.

## Make a new element: `createElement` and `append`

Each item of the cart needs its own line on the page: a new `<li>` element. Delete everything in
`script.js`, and copy this code into it:

~~~js
const list = document.querySelector("#cart-list");

const line = document.createElement("li");
line.textContent = "pen RM5";
~~~

Save, and reload. Nothing changes on the page. `document.createElement("li")` makes a new
`<li>` object, and the next line gives it its text. But the object is not in the tree yet. It
exists only in your script, so the page does not show it.

To show it, put it into an element of the page. Copy this line to the bottom of `script.js`:

~~~js
list.append(line);
~~~

Save, and reload. "pen RM5" appears under "Loading the cart...". `list.append(line)` puts the
new element into the list, as its last child.

![Two steps. In the first, document.createElement makes an li with the text pen RM5, outside the tree of the page. In the second, list.append(line) connects it to ul#cart-list, after the li Loading the cart....](assets/visuals/02-make-then-append.png)

*A new element shows on the page only after you put it into the tree.*

### Set an attribute

Some elements need an attribute, like the `href` of a link. Give an element an attribute with
`setAttribute(name, value)`. The shop wants a link back to the shop under the cart. Copy these
lines to the bottom of `script.js`:

~~~js
const link = document.createElement("a");
link.textContent = "Continue shopping";
link.setAttribute("href", "index.html");
document.body.append(link);
~~~

Save, and reload. The link appears at the end of the page. In the Elements panel, it is
`<a href="index.html">Continue shopping</a>`. `document.body` is the object for `<body>`. Here,
the link goes back to the same page, because the shop has only one page.

### Predict a second `append`

Copy this line to the bottom of `script.js`, so that `list.append(line)` happens twice:

~~~js
list.append(line);
~~~

How many "pen RM5" lines will the list show? Predict, then save, reload, and compare.

<details>
<summary>Check your prediction</summary>

One. `line` is one object, and an element can be in only one place in the tree. The second
`append` takes it from where it is, and puts it at the end of the list again. To show two lines,
you need two elements, so two calls of `createElement`.

</details>

## Remove an element: `remove`

The sale is over, and the sale note must go. Delete everything in `script.js`, and copy this
code into it:

~~~js
const note = document.querySelector("#sale-note");

note.remove();
~~~

Save, and reload. The note is gone from the page and from the Elements panel. `remove()` takes
the element out of the tree.

But think of a page with no sale note. Then `note` is `null`, and `note.remove()` stops the
script with `TypeError: Cannot read properties of null (reading 'remove')`. The code after that
line never runs. When an element may not be on the page, check for `null` first. Change the
last line to this:

~~~js
if (note !== null) {
  note.remove();
}
~~~

### Predict a search after the remove

Copy this line to the bottom of `script.js`. Predict the output before you reload:

~~~js
console.log(document.querySelector("#sale-note"));
~~~

Save, reload, and compare.

<details>
<summary>Check your prediction</summary>

`null`. After `remove()`, the note is not in the tree, so `querySelector` cannot find it. The
object still exists in your script as `note`, with its text, but it is no longer on the page.

</details>

## Put each item on the page: `forEach`

Now put the whole cart on the page. Each item needs the three steps of the last sections: make
an `<li>`, give it the text, and append it. `forEach` from D003 does those steps once for each
item. Delete everything in `script.js`, and copy this code into it:

~~~js
const cart = [
  { name: "notebook", price: 12 },
  { name: "pen", price: 5 },
  { name: "bag", price: 30 },
  { name: "pencil", price: 8 },
];

const list = document.querySelector("#cart-list");

cart.forEach(function (item) {
  const line = document.createElement("li");
  line.textContent = item.name + " RM" + item.price;
  list.append(line);
});
~~~

Save, and reload. The list shows "Loading the cart...", then the four items.

![The four cart items go one by one through the callback. Each item gives a new li with its label, notebook RM12, pen RM5, bag RM30 and pencil RM8, and append puts each li at the end of ul#cart-list, after Loading the cart....](assets/visuals/03-each-item-a-line.png)

*One new `<li>` for each item, appended at the end of the list.*

The callback makes a new `line` each time. `const line` is fine here: each call of the callback
has its own `line`.

The "Loading the cart..." line must go. You could find it and remove it, but there is a better
way: empty the whole list first. `list.replaceChildren()` removes every child of the list. Copy
this line above `cart.forEach`:

~~~js
list.replaceChildren();
~~~

Save, and reload. Now the list shows only the four items.

The bargains still need their yellow background. A callback is a function, so it can have an
`if`, as in D003. Change the callback to this:

~~~js
cart.forEach(function (item) {
  const line = document.createElement("li");
  line.textContent = item.name + " RM" + item.price;
  if (item.price <= 10) {
    line.classList.add("bargain");
  }
  list.append(line);
});
~~~

Save, and reload. The pen and the pencil are yellow.

### Predict an empty cart

Change the cart to `const cart = [];`. What does the list show? Predict, then save, reload, and
compare.

<details>
<summary>Check your prediction</summary>

Nothing: the list is empty. `replaceChildren()` removes "Loading the cart...", and `forEach` on
an empty array never calls the callback. A customer would see the heading and an empty list,
with no message. The final function fixes this.

</details>

Then put the four items back in the cart.

## Show the cart again

The cart changes while the customer shops: an item comes in, an item goes out. Each time, the
page must show the cart again. So the code that shows the cart must be a function that you can
call many times.

First, see what happens without `replaceChildren`. Delete everything in `script.js`, and copy
this code into it:

~~~js
const list = document.querySelector("#cart-list");

function showCart(cart) {
  cart.forEach(function (item) {
    const line = document.createElement("li");
    line.textContent = item.name + " RM" + item.price;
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

### Predict a second call

Copy this line to the bottom of `script.js`, so that `showCart(cart)` runs twice:

~~~js
showCart(cart);
~~~

How many lines will the list show? Predict, then save, reload, and compare.

<details>
<summary>Check your prediction</summary>

Nine lines: "Loading the cart...", then the four items, then the four items again. Nothing empties
the list, so the second call appends four more lines after the first four.

</details>

`append` always adds at the end. It does not know what the list showed before. So each call of
`showCart` must first empty the list, and then build it again from the cart.

![The same two calls of showCart, side by side. Without replaceChildren, the list keeps Loading the cart... and shows the four items twice: nine lines. With replaceChildren at the start, the second call empties the list first, and the list shows the four items once.](assets/visuals/04-show-twice.png)

*Empty the list first, then build it again from the cart.*

## Put the cart page together

Now you have every piece. Here is the function from the start of the lesson. Delete everything
in `script.js`, and copy this code into it:

~~~js
const list = document.querySelector("#cart-list");

function showCart(cart) {
  list.replaceChildren();

  if (cart.length === 0) {
    const message = document.createElement("li");
    message.textContent = "Your cart is empty";
    list.append(message);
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

Save, and reload. The list shows the four items, and the pen and the pencil are yellow. If your
page does not work, compare it with the [worked example](worked-example/README.md): it has
this page and this script.

Read it from top to bottom:

- `list` is found once, outside the function. Each call of `showCart` uses the same list.
- `replaceChildren()` empties the list, so old lines never stay.
- The `if` checks for an empty cart. The page then shows a message, not an empty list. The
  `return` ends the function, as in D001.
- The `forEach` makes one line for each item, and gives the bargains the class `bargain`.

Follow `showCart(cart)`:

| Line | What happens | The list shows |
| --- | --- | --- |
| `list.replaceChildren();` | empties the list | nothing |
| `if (cart.length === 0)` | `4 === 0` is false | nothing |
| 1st callback | notebook, `12 <= 10` is false | notebook RM12 |
| 2nd callback | pen, `5 <= 10` is true | notebook, pen (yellow) |
| 3rd callback | bag, `30 <= 10` is false | notebook, pen, bag |
| 4th callback | pencil, `8 <= 10` is true | all four, pen and pencil yellow |

### Predict and check in the Console

Type these calls in the Console, one at a time. Before each one, predict what the list shows,
and which `return` or which line ends the call:

~~~js
showCart([{ name: "ruler", price: 3 }]);
showCart([]);
showCart(cart);
showCart(cart);
~~~

Compare after each call.

<details>
<summary>Check your prediction</summary>

- `ruler RM3`, in yellow. The cart has one item, so the `if` is false, and the `forEach` makes one
  line. 3 is 10 or less, so it gets the class.
- `Your cart is empty`. The `if` is true: the function shows the message, and the `return` ends
  it before the `forEach`.
- The four items, with the pen and the pencil in yellow.
- The same four items. `replaceChildren()` empties the list first, so a second call does not add
  four more lines.

In the Console, each call also shows `undefined`: the function returns nothing.

</details>

### What the empty list protects

In `script.js`, delete the line `list.replaceChildren();`. Save, and reload. Predict what the
list shows now. Then type `showCart([]);` in the Console, and predict again. Compare each time.

<details>
<summary>Check your prediction</summary>

After the reload: "Loading the cart...", then the four items. Nothing removes the line from
`index.html`. After `showCart([])`: the same five lines, and then `Your cart is empty` at the
end. The message is appended after the old lines, so the customer sees four items and "Your cart
is empty" on the same page.

</details>

Then undo the change, so that `list.replaceChildren();` is back, and reload.

## Challenge: the bargain shelf on the page

This task has no example in the lesson. You decide the steps yourself. Keep `showCart` and the
cart in `script.js`, and write the new function below them.

In D003, the bargain shelf was one line of text. Now it goes on the page, in the list under the
heading "Bargains". Write a new function, `showShelf(cart, maxPrice)`.

- It shows one line in the list `#shelf` for each item that costs `maxPrice` or less, in the
  order of the cart. Each line has the same text as in the cart list, for example `pen RM5`.
- It changes the heading `#shelf-title` to `Bargains (2)`, with the number of lines on the shelf.
- When no item costs `maxPrice` or less, the shelf shows one line, `No bargains today`, and the
  heading is `Bargains (0)`.
- A second call never leaves the lines of the first call on the shelf.
- It does not change `cart`.

Write your predicted result next to each call before you run it. Run each call in the Console,
in this order. Your function must give the results in this table:

| Call | The shelf shows | The heading |
| --- | --- | --- |
| `showShelf(cart, 10)` | pen RM5, pencil RM8 | `Bargains (2)` |
| `showShelf(cart, 12)` | notebook RM12, pen RM5, pencil RM8 | `Bargains (3)` |
| `showShelf(cart, 4)` | No bargains today | `Bargains (0)` |
| `showShelf([], 10)` | No bargains today | `Bargains (0)` |
| `showShelf(cart, 30)` | all four items | `Bargains (4)` |

After the last call, also type `cart` in the Console. It must still show the four items with
their old prices.

When all the results are correct, answer question 6 in `answers.md` (see "Explain what you
learned" below).

<details>
<summary>Hint: the shelf shows the lines of the call before too</summary>

What does the shelf list hold when your function starts? Which line in `showCart` takes care of
that?

</details>

<details>
<summary>Hint: the heading shows the wrong number</summary>

Which array has the number that the heading needs: the cart, or the items that cost `maxPrice`
or less? A method from D003 gives you that second array.

</details>

<details>
<summary>Hint: the heading does not change</summary>

Did you find the heading with the right selector? Log the result of `querySelector`. If it is
`null`, compare the selector with the id in `index.html`.

</details>

## Use what you learned in the exercise

Do the exercise of this lesson. The exercise, and what you submit, are in
the exercises.

## When something goes wrong

### `TypeError: Cannot set properties of null (setting 'textContent')`

`querySelector` found no element, and returned `null`. Log the result of `querySelector`, and
compare the selector with the HTML. Often it is:

- a missing `#` for an id: `querySelector("title")` looks for a `<title>` element, not for the
  id `title`.
- a typo in the id.
- a `<script>` element above the element that it looks for. Put the `<script>` element at the
  end of `<body>`.

The same mistake gives `Cannot read properties of null (reading 'append')` or `(reading 'remove')`
when the next step is `append` or `remove`. See "When nothing matches".

### A new element is not on the page

The script made the element, but did not put it into the tree. Check that each new element has
an `append`. See "Make a new element".

### The list shows its lines twice, or keeps old lines

`append` adds at the end, and does not remove what was there. Empty the list with
`replaceChildren()` before you build it again. See "Show the cart again".

### The class is in the Elements panel, but the look does not change

Compare the class name in the script with the name in the CSS: `classList.add("Bargain")` is not
the class `bargain`. Also check that you did not write a dot: `classList.add(".bargain")` adds a
class with the name `.bargain`.

### `TypeError: ... is not a function`, after `querySelectorAll`

`querySelectorAll` returns a list, not one element. A list has no `remove` or `classList`. Go
through it with `forEach`, and use each element in the callback.

### A change is gone after a reload

You made the change in the Elements panel or in the Console. Only your saved script runs again
after a reload. Put the change in `script.js`, and save.

## Explain what you learned

Each question uses code that is not in the lesson. Work out the answer first, then check it in
the browser, with the `index.html` of this lesson.

Your working folder already has `answers.md`, with these questions. Write your answers in
the file:

````markdown
# Changing the page with JavaScript: my answers

## 1. A classmate wants to add a line to the list `<ul id="cart-list">`. What happens when this code runs? Why? What do they change?

```js
const list = document.querySelector("cart-list");
const line = document.createElement("li");
line.textContent = "ruler RM3";
list.append(line);
```


## 2. A classmate wants to show "eraser RM2" as a new line in the list `<ul id="cart-list">`. The page shows no new line, and the Console shows no error. Why? What do they add?

```js
const list = document.querySelector("#cart-list");
const line = document.createElement("li");
line.textContent = "eraser RM2";
console.log(line.textContent);
```


## 3. The page has a list `<ul id="cart-list">` with three `<li>` elements. A classmate wants all three lines to get the class `bargain`, but only the first one gets it. Why? How do they give the class to all three?

```js
const line = document.querySelector("#cart-list li");
line.classList.add("bargain");
```


## 4. A customer types their name in a form, and the page shows it in a heading. A classmate's code is below. The customer types `<b>Ali</b>`. What does the heading show? Why?

```js
const title = document.querySelector("#title");
const customerName = "<b>Ali</b>";
title.textContent = "Welcome, " + customerName;
```


## 5. This function shows the names of the items in the list `<ul id="cart-list">`. The page starts with an empty list. How many lines does the list show after the three calls? Why? What do they change, so that the list shows only the items of the last call?

```js
const list = document.querySelector("#cart-list");

function showNames(names) {
  names.forEach(function (name) {
    const line = document.createElement("li");
    line.textContent = name;
    list.append(line);
  });
}

showNames(["pen", "bag"]);
showNames(["pen"]);
showNames(["ruler", "pencil"]);
```


## 6. In the challenge, `showShelf(cart, maxPrice)` shows each item that costs `maxPrice` or less in the list `#shelf`, and changes the heading `#shelf-title` to `Bargains (2)`, with the number of items on the shelf. A classmate's version writes the heading with this line. Which calls in this table give a wrong heading with their version? What do they show?

```js
shelfTitle.textContent = "Bargains (" + cart.length + ")";
```

The cart is notebook RM12, pen RM5, bag RM30 and pencil RM8.

| Call | The shelf shows | The heading |
| --- | --- | --- |
| `showShelf(cart, 10)` | pen RM5, pencil RM8 | `Bargains (2)` |
| `showShelf(cart, 4)` | No bargains today | `Bargains (0)` |
| `showShelf([], 10)` | No bargains today | `Bargains (0)` |
| `showShelf(cart, 30)` | all four items | `Bargains (4)` |

````

1. Open `answers.md` in your working folder.
2. Write your answer below each question. One to three sentences for each answer is enough.
3. Save the file.

Keep `answers.md`, `index.html` and your `script.js` with the challenge in your working folder.
You submit them with the exercise (see the exercises).

## What comes next

Next, do the exercise (see the exercises).

Your cart page shows the cart, but the customer cannot do anything with it yet. In D005, the
page responds to the customer: a click on a button, or a word typed in a box, runs your code.
The customer adds an item, the script changes the cart, and `showCart` shows it again.

## References

The lesson gives all the explanation that you need for the exercise. To understand JavaScript
more deeply, spend some of your own time on these two free resources. They explain each idea in
much more detail than this lesson.

- [Just JavaScript](https://justjavascript.com/learn): a free course by Dan Abramov and Maggie
  Appleton. It builds a clear picture of how values and variables work in JavaScript.
- [Eloquent JavaScript](https://eloquentjavascript.net/): a free book by Marijn Haverbeke that
  you can read online. It starts from the basics of programming and goes far beyond them, and
  it has chapters on the browser and the page.

Use MDN as your reference:

- [MDN: JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript): the documentation
  of JavaScript. When you want to know exactly what an operator, a statement or a built-in
  function does, look it up here. MDN also documents every property and method of the page
  objects, like `textContent` and `append`.
