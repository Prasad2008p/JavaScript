# Array methods

In D002, the shop kept the cart in two arrays: the names of the items in `cart`, and their
prices in `prices`. The cart page needs both together, on one line: "pen RM5".

The shop also wants a new part of the cart page: a **bargain shelf**. It shows the items in
the cart that cost a maximum price or less, as one line of text. In this lesson, you write the
function that makes that line. At the end, it gives these results for this cart:

| Item | Price (RM) |
| --- | --- |
| notebook | 12 |
| pen | 5 |
| bag | 30 |
| pencil | 8 |

| Maximum price (RM) | The bargain shelf shows |
| --- | --- |
| 10 | `pen RM5, pencil RM8` |
| 12 | `notebook RM12, pen RM5, pencil RM8` |
| 4 | `No bargains today` |
| 10, with an empty cart | `No bargains today` |

To get there, you need two new things. An **object** keeps the name and the price of one item
together. **Array methods** do the loops of D002 for you: you say what to do with one item, and
the method does it for each item. As in D001 and D002, you first **predict** what the code
does, then **run** it, then **compare** the result with your prediction.

## Run your first object

1. Copy the folder `d003-lesson-array-methods` to a place outside the lesson folder. This is your
   working folder for the lesson. It has `lesson.md`, this lesson as one Markdown file, and `answers.md`, with the questions that you
   answer at the end of the lesson.
2. Open the folder in VS Code.
3. In the folder, make a file with the name `script.js`.
4. Copy this code into `script.js`, and save it:

   ~~~js
   const item = { name: "pen", price: 5 };
   console.log(item);
   ~~~

5. Open the terminal in VS Code with `` Ctrl+` ``.
6. Run this command:

   ~~~text
   node --watch script.js
   ~~~

~~~text
{ name: 'pen', price: 5 }
Completed running 'script.js'. Waiting for file changes before restarting...
~~~

As in D001 and D002, each save runs the script again. This lesson uses only Node. You do not
need the browser or an `index.html` file.

## Keep a name and a price together

Why is one value for each item better than two arrays? Delete everything in `script.js`, and
copy this code into it:

~~~js
const cart = ["notebook", "pen", "bag"];
const prices = [12, 5, 30];

cart.splice(1, 1);

console.log(cart[1] + " RM" + prices[1]); // bag RM5
~~~

The customer removed the pen. The code removed `"pen"` from `cart`, but not 5 from `prices`.
Now the two arrays are out of step, and the bag costs RM5 on the cart page. With two arrays,
every change must happen twice, in the same way, and one forgotten line gives wrong prices.

An object keeps the values of one thing under one name. Delete everything in `script.js`, and
copy this code into it:

~~~js
const item = { name: "pen", price: 5 };

console.log(item.name); // pen
console.log(item.price); // 5
console.log(item.name + " RM" + item.price); // pen RM5
~~~

- The braces `{ }` make an object. Commas separate its **properties**.
- Each property has a name and a value: `name: "pen"` is a property with the name `name` and
  the value `"pen"`.
- `item.price` reads the value of the property `price`. The dot means "the property of".

What happens when you read a property that the object does not have? Copy this line to the
bottom of `script.js`:

~~~js
console.log(item.colour); // undefined
~~~

As with an index outside an array in D002, JavaScript does not stop. It gives `undefined`.

You can also point a property to a new value. Copy these lines to the bottom of `script.js`:

~~~js
item.price = 4;
console.log(item); // { name: 'pen', price: 4 }
~~~

`item` is a `const`, and still its price changed. This is the wire picture from D001 and D002.
The wire of `item` did not move: it still ends at the same object. Only the property inside
the object points to a new value. An object follows the same rules as an array: `=` gives a
second wire to the same object, not a copy.

### An array of objects

Now put one object for each item into an array. Delete everything in `script.js`, and copy this
code into it:

~~~js
const cart = [
  { name: "notebook", price: 12 },
  { name: "pen", price: 5 },
  { name: "bag", price: 30 },
];

console.log(cart[1].name); // pen
console.log(cart[1].price); // 5
console.log(cart.length); // 3
~~~

Read `cart[1].price` from left to right, in two steps. `cart[1]` gives the item at index 1,
the pen object. `.price` then reads the price of that object.

![The array cart with three objects: notebook 12 at index 0, pen 5 at index 1, bag 30 at index 2. cart[1] leads to the pen object, and .price leads to 5. cart[3] leads to undefined outside the array, and .name on undefined gives a TypeError.](assets/visuals/01-cart-objects.png)

*First the item, then its property. A property of `undefined` stops the script.*

Now remove the pen again. Copy these lines to the bottom of `script.js`:

~~~js
cart.splice(1, 1);
console.log(cart[1].name + " RM" + cart[1].price); // bag RM30
~~~

The name and the price leave the cart together, because they are one value. The bag keeps its
own price.

### A property of `undefined`

After the `splice`, the cart has two items, at index 0 and 1. Copy this line to the bottom of
`script.js`, and save:

~~~js
console.log(cart[2].name);
~~~

Node stops with an error:

~~~text
TypeError: Cannot read properties of undefined (reading 'name')
~~~

`cart[2]` does not exist, so it gives `undefined`. Then `.name` asks for a property of
`undefined`. `undefined` is not an object and has no properties, so JavaScript stops. Compare
the two cases:

- A property that an object does not have, like `item.colour`, gives `undefined`.
- A property of `undefined`, like `cart[2].name`, stops the script with a `TypeError`.

You will see this error again in this lesson. Then delete the line.

### Predict a second name

Delete everything in `script.js`, and copy this code into it. Predict the two outputs before you
save:

~~~js
const item = { name: "ruler", price: 3 };
const sameItem = item;

sameItem.price = 2;

console.log(item.price);
console.log(item.size);
~~~

Save, and compare.

<details>
<summary>Check your prediction</summary>

`2` and `undefined`. `sameItem = item` does not copy the object. It gives `sameItem` a second
wire to the same object, so `sameItem.price = 2` changes the price that `item` shows too. The
object has no property `size`, so `item.size` is `undefined`.

</details>

## Do something with each item: `forEach`

The cart page shows each item on its own line. In D002, you wrote this with a loop. Delete
everything in `script.js`, and copy this code into it:

~~~js
const cart = [
  { name: "notebook", price: 12 },
  { name: "pen", price: 5 },
  { name: "bag", price: 30 },
  { name: "pencil", price: 8 },
];

for (let index = 0; index < cart.length; index += 1) {
  console.log(cart[index].name + " RM" + cart[index].price);
}
~~~

~~~text
notebook RM12
pen RM5
bag RM30
pencil RM8
~~~

Every loop in D002 started with the same line: `for (let index = 0; index < cart.length;
index += 1)`. Only the body was different. And that same line is where the mistakes were: `<=`
in place of `<`, or a wrong start. An array method writes that line for you. You give it only
the body, as a function.

To give a function to another function, you need one more idea: a function is a value, like a
number or a string. Delete the loop (keep the cart), and copy these lines below the cart:

~~~js
function showItem(item) {
  console.log(item.name + " RM" + item.price);
}

cart.forEach(showItem);
~~~

The output is the same four lines. Look at `cart.forEach(showItem)`:

- `showItem` has no brackets after it. Without brackets, it is the function itself, as a value.
  JavaScript does not call it here. It gives the function to `forEach`.
- `forEach` calls `showItem` once for each item in the cart, in order. Each time, it gives the
  current item as the argument, so `item` is the notebook, then the pen, and so on.

A function that you give to another function, so that the other function calls it, is a
**callback**.

What happens if you add the brackets? Change the last line to `cart.forEach(showItem());`, and
save. Node stops with `TypeError: Cannot read properties of undefined (reading 'name')`. The
brackets call `showItem` at once, before `forEach` runs, and with no argument. So `item` is
`undefined`, and `item.name` is a property of `undefined`. Then remove the brackets again.

### A callback without a name

Most code does not give the callback a name. It writes the function right where `forEach`
needs it. Delete everything below the cart, and copy these lines below it:

~~~js
cart.forEach(function (item) {
  console.log(item.name + " RM" + item.price);
});
~~~

The output is the same. The function has no name, because nothing else calls it. Look at the
last line, `});`. The `}` ends the function, and the `)` ends the call of `forEach`.

`forEach` also gives the callback a second argument, the index of the item. Name a second
parameter to use it. Change the callback to this:

~~~js
cart.forEach(function (item, index) {
  console.log(index, item.name);
});
~~~

~~~text
0 notebook
1 pen
2 bag
3 pencil
~~~

| Call | `item` | `index` | The callback prints |
| --- | --- | --- | --- |
| 1st | `{ name: 'notebook', price: 12 }` | 0 | `0 notebook` |
| 2nd | `{ name: 'pen', price: 5 }` | 1 | `1 pen` |
| 3rd | `{ name: 'bag', price: 30 }` | 2 | `2 bag` |
| 4th | `{ name: 'pencil', price: 8 }` | 3 | `3 pencil` |

![forEach goes through the cart and calls the callback four times: with the notebook and 0, the pen and 1, the bag and 2, the pencil and 3. After the last call, forEach returns undefined.](assets/visuals/02-foreach-calls.png)

*`forEach` calls your function once for each item. It gives nothing back.*

The other methods in this lesson call their callback in the same way, with the item and its
index. (They also give a third argument, the whole array, which you rarely need.)

### Predict what `forEach` returns

Delete everything below the cart, and copy these lines below it. Predict how many lines of
output you see, and what the last one is:

~~~js
const result = cart.forEach(function (item) {
  console.log(item.name);
});

console.log(result);
~~~

Save, and compare.

<details>
<summary>Check your prediction</summary>

Five lines: `notebook`, `pen`, `bag`, `pencil`, then `undefined`. The callback prints the four
names. `forEach` itself always returns `undefined`, so `result` points to `undefined`.

</details>

## Make a new array: `map`

The bargain shelf will need a label for each item, `"pen RM5"`, in an array, so that it can
join the labels later. `forEach` can print the labels, but it gives nothing back. With
`forEach`, you need the pattern of D002: an empty array before the loop, and `push` in each
iteration. Delete everything below the cart, and copy these lines below it:

~~~js
const labels = [];
cart.forEach(function (item) {
  labels.push(item.name + " RM" + item.price);
});

console.log(labels);
~~~

~~~text
[ 'notebook RM12', 'pen RM5', 'bag RM30', 'pencil RM8' ]
~~~

`map` does the empty array and the `push` for you. Delete everything below the cart, and copy
these lines below it:

~~~js
const labels = cart.map(function (item) {
  return item.name + " RM" + item.price;
});

console.log(labels); // [ 'notebook RM12', 'pen RM5', 'bag RM30', 'pencil RM8' ]
console.log(cart.length); // 4
~~~

- The callback **returns** the new value for one item.
- `map` calls the callback for each item, and puts each returned value in a new array, at the
  same position.
- So the new array always has the same length as the cart: one label for each item.
- `map` does not change the cart. `cart` still has its four objects.

![The four cart items go one by one through the callback item.name + " RM" + item.price. Each returned label goes to the same position in a new array: notebook RM12, pen RM5, bag RM30, pencil RM8. The cart stays as it was.](assets/visuals/03-map-labels.png)

*One returned value for each item, at the same position.*

The callback of `map` must return a value. See what happens without it:

1. Delete the word `return` in the callback (keep the rest of the line), and save.
2. The output is `[ undefined, undefined, undefined, undefined ]`. The callback still makes the
   label, but it does not give it back. A function without `return` returns `undefined`, as in
   D001, and `map` puts that `undefined` in the new array.
3. Undo the change, so that `return` is back.

### Predict a different value

Change the line in the callback to `return item.price;`. Predict the new array. Save, and
compare.

<details>
<summary>Check your prediction</summary>

`[ 12, 5, 30, 8 ]`. The callback now returns the price, so `map` collects the four prices.
The new array still has four items, one for each item in the cart.

</details>

Then change the line back to `return item.name + " RM" + item.price;`.

## Keep the items that match: `filter`

In the D002 challenge, `collectBargains(prices, maxPrice)` made a new array with the prices of
`maxPrice` or less. You needed an empty array, a loop, an `if` inside the loop, and `push`.
`filter` does all of this for you. You give it only the question for one item. Delete
everything below the cart, and copy these lines below it:

~~~js
const bargains = cart.filter(function (item) {
  return item.price <= 10;
});

console.log(bargains);
~~~

~~~text
[ { name: 'pen', price: 5 }, { name: 'pencil', price: 8 } ]
~~~

- The callback returns `true` or `false`: `item.price <= 10` asks "does this item cost RM10 or
  less?".
- When the callback returns `true`, `filter` keeps the item. When it returns `false`, `filter`
  leaves the item out.
- `filter` returns a new array with the whole objects that it kept, in the order of the cart.
  It does not change the cart.

| `item` | `item.price <= 10` | Kept? |
| --- | --- | --- |
| notebook | `12 <= 10` is false | no |
| pen | `5 <= 10` is true | yes |
| bag | `30 <= 10` is false | no |
| pencil | `8 <= 10` is true | yes |

![The four cart items go through the check item.price <= 10. The pen and the pencil pass and go into a new array as whole objects. The notebook and the bag are left out.](assets/visuals/04-filter-bargains.png)

*`filter` keeps the whole item when the callback returns `true`.*

`map` always gives the same number of items as the cart. `filter` can give any number: all of
them, some, one, or none.

### Predict other limits

Change `10` to `30`, and predict the output. Then change it to `4`, and predict again. Save
each time, and compare.

<details>
<summary>Check your prediction</summary>

With `30`, all four items: every price is 30 or less, and `30 <= 30` is true for the bag. With
`4`, `[]`: no price is 4 or less. An empty array is a normal result of `filter`, not an error.

</details>

Then change the limit back to `10`.

## Find one item: `find`

The cart page has a search box. The customer types "bag", and the page shows the price of the
bag. You need one item, not an array. Delete everything below the cart, and copy these lines
below it:

~~~js
const found = cart.find(function (item) {
  return item.name === "bag";
});

console.log(found); // { name: 'bag', price: 30 }
console.log(found.price); // 30
~~~

`find` calls the callback for each item, in order, until the callback returns `true`. Then it
stops, and returns that item: the object itself, not an array. Compare it with `filter`, which
always goes to the end of the cart and always returns an array.

What if no item matches? Change `"bag"` to `"eraser"`, and save. The first line shows
`undefined`, and then Node stops with an error:

~~~text
TypeError: Cannot read properties of undefined (reading 'price')
~~~

You know this error. When no item matches, `find` returns `undefined`. Then `found.price` asks
for a property of `undefined`. So check the result of `find` before you read a property.
Delete everything below the cart, and copy these lines below it:

~~~js
const found = cart.find(function (item) {
  return item.name === "eraser";
});

if (found === undefined) {
  console.log("Not in the cart");
} else {
  console.log(found.name + " RM" + found.price);
}
~~~

~~~text
Not in the cart
~~~

### Predict a match

Change `"eraser"` to `"pen"`. Predict the output. Save, and compare.

<details>
<summary>Check your prediction</summary>

`pen RM5`. `find` returns the pen object, so `found === undefined` is false, and the `else`
branch reads its name and price.

</details>

## Find a position: `findIndex`

Each line of the cart page has a "Remove" button. To remove an item, you use `splice` from
D002, and `splice` needs an index. `findIndex` works like `find`, but it returns the index of
the item, not the item. Delete everything below the cart, and copy these lines below it:

~~~js
const index = cart.findIndex(function (item) {
  return item.name === "bag";
});

console.log(index); // 2
cart.splice(index, 1);
console.log(cart);
~~~

~~~text
2
[
  { name: 'notebook', price: 12 },
  { name: 'pen', price: 5 },
  { name: 'pencil', price: 8 }
]
~~~

Node shows a long array on several lines, one item on each line. It is still one array.

![The same search for bag, side by side. find returns the bag object. findIndex returns 2. When no item matches, find returns undefined and findIndex returns -1.](assets/visuals/05-find-or-findindex.png)

*`find` gives you the item. `findIndex` gives you its position.*

When no item matches, `findIndex` returns `-1`. It cannot return `undefined` or 0, because 0
is a real position: the first item.

### Predict a name that is not in the cart

Change `"bag"` to `"eraser"`. Predict the two outputs. Save, and compare.

<details>
<summary>Check your prediction</summary>

`-1`, then a cart without the pencil: notebook, pen and bag. When `splice` gets a negative
start, it counts from the end, so `splice(-1, 1)` removes the last item. The customer removed an
eraser that was not in the cart, and lost the pencil. That is why you check for `-1` first.

</details>

`-1` is not a position in the cart, so check for it before you use the index. Change the last
two lines to this:

~~~js
if (index === -1) {
  console.log("Not in the cart");
} else {
  cart.splice(index, 1);
}
console.log(cart);
~~~

Save, and look at the output again. Then change `"eraser"` back to `"bag"`.

## Ask a yes-or-no question: `some`

The customer clicks "Add to cart" on the pen. If the pen is already in the cart, the shop
shows "Already in your cart" and does not add it again. The shop needs only a yes or a no.
Delete everything below the cart, and copy these lines below it:

~~~js
const hasPen = cart.some(function (item) {
  return item.name === "pen";
});

console.log(hasPen); // true
~~~

`some` returns `true` as soon as the callback returns `true` for one item, and stops there. If
the callback returns `false` for every item, `some` returns `false`.

`find` could also answer the question: an item or `undefined`. But you then need one more step,
`found !== undefined`, to get a yes or a no. `some` always returns a boolean, and its name says
what the code asks.

### Predict a missing item and an empty cart

Change `"pen"` to `"eraser"`, and predict the output. Then also change the cart to
`const cart = [];`, and predict again. Save each time, and compare.

<details>
<summary>Check your prediction</summary>

`false`, and `false` again. No item has the name `"eraser"`. In an empty cart, there is no item
for the callback to say yes to, so `some` returns `false` without calling it.

</details>

Then put the four items back in the cart.

## Choose the method from the result you need

You now know six methods. Each one goes through the array for you. The difference is what it
gives back. So, to choose a method, first ask: what does the next line of my code need?

| The next line needs | Method | It returns | When nothing matches |
| --- | --- | --- | --- |
| nothing, only an action | `forEach` | `undefined` | `undefined` |
| one new value for each item | `map` | a new array, same length | (no match needed) |
| all the items that match | `filter` | a new array | `[]` |
| the first item that matches | `find` | the item | `undefined` |
| the position of the first match | `findIndex` | the index | `-1` |
| a yes or a no | `some` | `true` or `false` | `false` |

For example, the search box needs one item to show its price, so `find`. The "Remove" button
needs a position for `splice`, so `findIndex`.

### Predict an empty cart

Delete everything in `script.js`, and copy this code into it. The five calls use one callback,
`isPen`, given by its name. Predict the five outputs before you save:

~~~js
const cart = [];

function isPen(item) {
  return item.name === "pen";
}

console.log(cart.map(isPen));
console.log(cart.filter(isPen));
console.log(cart.find(isPen));
console.log(cart.findIndex(isPen));
console.log(cart.some(isPen));
~~~

Save, and compare.

<details>
<summary>Check your prediction</summary>

`[]`, `[]`, `undefined`, `-1` and `false`. With no items, no method calls `isPen`. Each method
returns its result for "nothing": an empty array for `map` and `filter`, `undefined` for `find`,
`-1` for `findIndex`, and `false` for `some`.

</details>

## Join arrays and make text

The bargain shelf shows one line of text, not an array. `join` turns an array into one string.
Delete everything in `script.js`, and copy this code into it:

~~~js
const labels = ["pen RM5", "pencil RM8"];

console.log(labels.join(", ")); // pen RM5, pencil RM8
console.log(labels.join(" | ")); // pen RM5 | pencil RM8
console.log(labels.toString()); // pen RM5,pencil RM8
~~~

- `join(separator)` returns one string with all the items. The **separator** is the text that
  goes between two items. It does not go before the first item or after the last one.
- `toString()` also joins the items, but always with a comma and no space. For the shelf, you
  want the space, so use `join(", ")`.
- Both return a new string. `labels` does not change.

To join two arrays into one array, use `concat`. The customer has a wishlist, and clicks "Move
all to cart". Copy these lines to the bottom of `script.js`:

~~~js
const cart = ["notebook", "pen"];
const wishlist = ["ruler", "eraser"];

const allItems = cart.concat(wishlist);
console.log(allItems); // [ 'notebook', 'pen', 'ruler', 'eraser' ]
console.log(cart); // [ 'notebook', 'pen' ]
~~~

`concat` returns a new array with the items of `cart`, then the items of `wishlist`. It does
not change `cart` or `wishlist`.

### Predict a short list

Copy these lines to the bottom of `script.js`. Predict the two outputs before you save:

~~~js
console.log(["pen RM5"].join(", "));
console.log([].join(", "));
~~~

Save, and compare.

<details>
<summary>Check your prediction</summary>

`pen RM5`, then an empty line. With one item, there is no place between two items, so no
separator. With no items, `join` returns an empty string, `""`, which shows as an empty line.

</details>

## One method after another

The bargain shelf needs three steps: keep the items of RM10 or less (`filter`), make a label for
each one (`map`), and join the labels into one line (`join`). Delete everything in `script.js`,
and copy this code into it:

~~~js
const cart = [
  { name: "notebook", price: 12 },
  { name: "pen", price: 5 },
  { name: "bag", price: 30 },
  { name: "pencil", price: 8 },
];

const shelf = cart
  .filter(function (item) {
    return item.price <= 10;
  })
  .map(function (item) {
    return item.name + " RM" + item.price;
  })
  .join(", ");

console.log(shelf); // pen RM5, pencil RM8
~~~

This is called a **chain**. Each method returns a value, and the next method runs on that
value:

1. `cart.filter(...)` returns a new array with two objects, the pen and the pencil.
2. `.map(...)` runs on that array of two objects, and returns an array of two labels.
3. `.join(", ")` runs on that array of two labels, and returns one string.

A line that starts with a dot continues the line above it. JavaScript reads the whole chain as
one statement, up to the semicolon.

![A chain from left to right. The cart of four objects goes into filter, which gives an array of two objects, pen and pencil. That goes into map, which gives the two labels pen RM5 and pencil RM8. That goes into join, which gives the string pen RM5, pencil RM8.](assets/visuals/06-chain.png)

*Each step gets the result of the step before it.*

The order matters: `filter` reads `item.price`, so it must run while the items are still
objects. After `map`, they are strings.

### Predict a limit with no bargains

Change `10` to `4`. Predict the output. Save, and compare.

<details>
<summary>Check your prediction</summary>

An empty line. `filter` returns `[]`, `map` on `[]` returns `[]`, and `join` on `[]` returns
`""`. The customer would see an empty shelf with no message.

</details>

Then change the limit back to `10`.

## Put the bargain shelf together

Now you have every piece. Here is the function from the start of the lesson. Delete everything
in `script.js`, and copy this code into it:

~~~js
function showBargains(cart, maxPrice) {
  const labels = cart
    .filter(function (item) {
      return item.price <= maxPrice;
    })
    .map(function (item) {
      return item.name + " RM" + item.price;
    });

  if (labels.length === 0) {
    return "No bargains today";
  }

  return labels.join(", ");
}

const cart = [
  { name: "notebook", price: 12 },
  { name: "pen", price: 5 },
  { name: "bag", price: 30 },
  { name: "pencil", price: 8 },
];

console.log(showBargains(cart, 10)); // pen RM5, pencil RM8
~~~

Read it from top to bottom:

- The chain keeps the bargains and makes their labels. It stops after `map`, because the
  function must first look at the number of labels.
- The callback of `filter` uses `maxPrice`, the parameter of `showBargains`. It can, because
  the callback is written inside `showBargains`. As in D001, code inside a block can use the
  names of the blocks around it.
- The `if` checks for an empty shelf. The page then shows a message, not an empty line.
- The last line joins the labels into one string.

Follow `showBargains(cart, 10)`:

| Line | What happens | Result |
| --- | --- | --- |
| `filter` | keeps the items of 10 or less | the pen and the pencil |
| `map` | makes a label for each | `[ 'pen RM5', 'pencil RM8' ]` |
| `if (labels.length === 0)` | `2 === 0` is false | Go on |
| `return labels.join(", ");` | joins the two labels | Returns `pen RM5, pencil RM8` |

### Predict and check

Write your predicted result for each call, and which `return` it gets to. Then copy the calls
to the bottom of `script.js`:

~~~js
console.log(showBargains(cart, 12));
console.log(showBargains(cart, 4));
console.log(showBargains([], 10));
console.log(showBargains(cart, 30));
~~~

Save, and compare.

<details>
<summary>Check your prediction</summary>

- `notebook RM12, pen RM5, pencil RM8`: exactly 12 is a bargain, because the check is `<=`. It
  gets to the last `return`.
- `No bargains today`: no item costs 4 or less, so `labels` is empty and the `if` returns.
- `No bargains today`: an empty cart gives an empty `labels` too.
- `notebook RM12, pen RM5, bag RM30, pencil RM8`: every item is a bargain.

</details>

### What the check protects

Delete the `if` and its three lines. Predict the result of `showBargains(cart, 4)`. Save, and
compare.

<details>
<summary>Check your prediction</summary>

An empty line. `labels` is `[]`, and `[].join(", ")` returns `""`. The `if` turns that empty
string into a message that the customer can read.

</details>

Then undo the change, so that the `if` is back.

## Challenge: the sale cart

This task has no example in the lesson. You decide the method and the callback yourself. Start
from an empty `script.js`, without the code of the lesson. Copy only the cart.

The shop has a sale: each item costs a fixed amount less. The cart page shows the sale prices,
and the receipt still needs the old prices. Write a new function,
`makeSaleCart(cart, discount)`.

- It returns a new array with one new item for each item in the cart, in the same order.
- Each new item has the same `name`, and a `price` that is `discount` less.
- A price can never be less than 0. An item that costs less than the discount is free: its
  price is 0.
- It does not change `cart`, and it does not change any item in `cart`.
- For an empty cart, it returns an empty array.

Write your predicted result next to each call before you run it. Your function must give the
results in this table:

| Call | Result |
| --- | --- |
| `makeSaleCart(cart, 1)` | notebook 11, pen 4, bag 29, pencil 7 |
| `makeSaleCart(cart, 6)` | notebook 6, pen 0, bag 24, pencil 2 |
| `makeSaleCart(cart, 0)` | notebook 12, pen 5, bag 30, pencil 8 |
| `makeSaleCart([], 6)` | `[]` |

Each result is an array of objects, for example
`[ { name: 'notebook', price: 11 }, { name: 'pen', price: 4 }, ... ]`.

Also check that the cart does not change. Copy these lines below your function and the cart:

~~~js
console.log(makeSaleCart(cart, 6));
console.log(cart);
~~~

The second output must show the old prices: 12, 5, 30 and 8.

When all the results are correct, answer question 7 in `answers.md` (see "Explain what you
learned" below).

<details>
<summary>Hint: the result has only prices, or only names</summary>

What does your callback return for one item? The result must have a whole item for each item.
How do you make a new object with two properties?

</details>

<details>
<summary>Hint: the pen has a price of -1</summary>

Which rule covers an item that costs less than the discount? A callback is a function, so it
can have an `if`, as in D001.

</details>

<details>
<summary>Hint: the cart shows the sale prices after the call</summary>

Does your callback point a property of `item` to a new value? `item` is a wire to the same
object that is in the cart, not a copy.

</details>

## Use what you learned in the exercise

Do the exercise of this lesson. The exercise, and what you submit, are in
the exercises.

## When something goes wrong

### `TypeError: Cannot read properties of undefined (reading 'name')`

The code reads a property of `undefined`. Look at the value in front of the dot. Often it is:

- an index outside the array, like `cart[4].name` in a cart of four items.
- the result of `find` when no item matches. Check it with `if (found === undefined)` first.
- a callback with brackets, `cart.forEach(showItem())`, which calls the function at once with no
  argument. Give the function without brackets: `cart.forEach(showItem)`.

See "A property of `undefined`".

### A property gives `undefined`

The object does not have a property with that name. Check the spelling: `item.Price` is not
`item.price`. Also check that the value is an object, and not an array of objects: the result of
`filter` is an array, so `bargains.price` is `undefined`.

### The new array is full of `undefined`

The callback of `map` does not return a value. Add `return`. See "Make a new array: `map`".

### The result is `undefined`, but the callback returns a value

You used `forEach`, which always returns `undefined`. To get a new array, use `map`.

### `filter` returns `[]`, but you expected items

Log the property that the condition reads, for each item. Compare it with the value in the
condition: `"Pen"` is not `"pen"`.

### The wrong item was removed

`findIndex` returned `-1`, and `splice(-1, 1)` removed the last item. Check for `-1` before you
use the index. See "Find a position: `findIndex`".

### The cart changed after a `map` or a `forEach`

The callback points a property of `item` to a new value, for example `item.price = 4`. `item`
is the object in the cart, so the cart changes. Return a new object instead.

## Explain what you learned

Each question uses code that is not in the lesson. Work out the answer first, then check it with
Node.

Your working folder already has `answers.md`, with these questions. Write your answers in
the file:

````markdown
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


## 5. The receipt must show the names as `notebook, pen, bag`. A classmate writes this code. What does it print? What do they change?

```js
const names = ["notebook", "pen", "bag"];
console.log(names.toString());
```


## 6. `showBargains(cart, maxPrice)` returns one line with every item that costs `maxPrice` or less, for example `pen RM5, pencil RM8`, or `No bargains today` when there are none. A classmate's version keeps the items with `item.price < maxPrice`. Which call in this table gives a wrong result with their version? What does it return?

The cart is notebook RM12, pen RM5, bag RM30 and pencil RM8.

| Call | Result |
| --- | --- |
| `showBargains(cart, 10)` | `pen RM5, pencil RM8` |
| `showBargains(cart, 12)` | `notebook RM12, pen RM5, pencil RM8` |
| `showBargains(cart, 4)` | `No bargains today` |
| `showBargains([], 10)` | `No bargains today` |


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

````

1. Open `answers.md` in your working folder.
2. Write your answer below each question. One to three sentences for each answer is enough.
3. Save the file.

Keep `answers.md` and your `script.js` with the challenge in your working folder. You submit
them with the exercise (see the exercises).

## What comes next

Next, do the exercise (see the exercises).

In D004, your code changes the web page itself, so you work in the browser again. The page is
made of objects too. A line like `heading.textContent = "Your cart";` points a property of a
page element to a new value, as `item.price = 4;` did in this lesson. And `forEach` puts each
item of an array on the page.

## References

The lesson gives all the explanation that you need for the exercise. To understand JavaScript
more deeply, spend some of your own time on these two free resources. They explain each idea in
much more detail than this lesson.

- [Just JavaScript](https://justjavascript.com/learn): a free course by Dan Abramov and Maggie
  Appleton. It builds a clear picture of how values and variables work in JavaScript. The wire
  picture in this lesson comes from this course.
- [Eloquent JavaScript](https://eloquentjavascript.net/): a free book by Marijn Haverbeke that
  you can read online. It starts from the basics of programming and goes far beyond them.

Use MDN as your reference:

- [MDN: JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript): the documentation
  of JavaScript. When you want to know exactly what an operator, a statement or a built-in
  function does, look it up here.
