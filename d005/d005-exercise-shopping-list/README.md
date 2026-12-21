# E10: Shopping List

A shopping list page has a box, an Add button and a Clear button. The user types an item and
clicks Add, and the item goes on the list. Clear empties the list. As in the lesson, the list
lives in an array, and a function shows the array on the page.

## What you practise

- Registering click and key listeners.
- Reading and checking the text of a box inside a listener.
- Changing an array in a listener, and then showing the whole array again.
- Making a button for each item, with its own listener.

## Make your working folder

1. Copy the folder `d005-exercise-shopping-list`
   to a place outside the lesson folder. This is your working folder for the exercise. It has
   `README.md` with these instructions, the starter files `index.html` and `script.js`, and `answers.md` with the questions that you answer.
2. Open `d005-exercise-shopping-list` in VS Code.
3. Open `index.html` in Chrome, and open the Console with `Ctrl+Shift+J` (Windows) or
   `Cmd+Option+J` (macOS).

After each change, save, and reload the page with `Ctrl+R` (Windows) or `Cmd+R` (macOS), as in
the lesson.

If you want to start again, copy the folder again.

## The starter files

The page shows the box "Item", the buttons Add and Clear, an empty paragraph for messages, and
an empty list. `script.js` already finds these elements:

~~~js
const itemInput = document.querySelector("#item");
const addButton = document.querySelector("#add-item");
const clearButton = document.querySelector("#clear-list");
const message = document.querySelector("#message");
const shoppingList = document.querySelector("#shopping-list");

const items = [];
~~~

`items` is the array of the list: one string for each item. It starts empty. The starter also
has a function `renderItems()` with no code in it yet. "Render" means "show on the page": it
does the job of `showCart` in the lesson. Keep these lines and the function.

### Empty an array that is a `const`

`items` is a `const`, so you cannot write `items = []`. But you can remove every item from the
array with `splice` from D002. `splice(0, length)` starts at index 0 and removes `length` items:

~~~js
const numbers = [4, 8, 15];
numbers.splice(0, numbers.length);
console.log(numbers); // []
~~~

### Text in lowercase

`"Rice".toLowerCase()` returns `"rice"`. Use it when two texts must count as the same with any
capital letters.

## Part 1: Make the list work

1. Complete `renderItems()`. It empties the list on the page, and appends one `<li>` for each
   string in `items`, with the string as its `textContent`.
2. Register a click listener on Add. It reads the box, and removes the spaces around the text.
   - If the text is empty, it shows `Enter an item.` The list does not change.
   - Otherwise, it adds the text to the end of `items`, calls `renderItems()`, empties the box,
     and shows `<item> added.`, for example `rice added.`
3. Register a click listener on Clear. It empties `items`, calls `renderItems()`, and shows
   `List cleared.`

Then do these actions, in this order, without a reload. After each action, write down what the
list and the message show:

1. Type `  rice ` (with spaces), and click Add.
2. Type `tea`, and click Add.
3. Type only spaces, and click Add.
4. Type `tea`, and click Add.
5. Click Clear.
6. Click Clear again.
7. Type `milk`, and click Add.

## If you get stuck

Try each step yourself first. After you read a hint, change your code yourself and reload
again.

<details>
<summary>The list shows the old items again after each Add</summary>

Does `renderItems()` empty the list first? Which method in D004 removes every child of an
element?

</details>

<details>
<summary>After Clear, the next Add brings back the old items</summary>

Did Clear empty the array, or only the list on the page? `renderItems()` builds the page from
`items`.

</details>

<details>
<summary>An item with only spaces goes on the list</summary>

Do you check the text before or after `trim()`?

</details>

If the hints do not help, show your instructor three things: the result that you expected, the
result that you got, and the line of code that you are following. Ask for a question that helps
you find the problem.

## Extra rules

Do this part after Part 1 works, and after you answer question 1 in `answers.md`.

1. **No item twice.** When the list already has the item, with any capital letters, Add shows
   `<item> is already on the list.`, and the list does not change. `Rice` and `rice` are the same
   item.
2. **Enter adds.** Pressing Enter in the box does the same as a click on Add.
3. **A Remove button on each item.** Each line of the list ends with a button "Remove". A click
   on it removes that item from `items`, shows the list again, and shows `<item> removed.`

Then do these actions, in this order, without a reload. After each action, write down what the
list and the message show:

1. Type `rice`, and press Enter.
2. Type `Rice`, and click Add.
3. Type `tea`, and press Enter.
4. Type `eggs`, and press Enter.
5. Click "Remove" on `tea`.
6. Click "Remove" on `eggs`.
7. Type `TEA`, and press Enter.
8. Click Clear, then type `rice`, and press Enter.

This part gives no expected results. Check each result against the rules yourself.

## Write your answers

Your working folder already has `answers.md`, with these questions. Read them before you
start, so that you know what to look for. Write your answers in the file:

````markdown
# Shopping list: my answers

## 1. What did the list and the message show after each of the seven actions in Part 1?


## 2. What did the list and the message show after each of the eight actions in "Extra rules"?


## 3. A classmate's Clear button is below. The list has `rice` and `tea`. The user clicks Clear, then types `milk` and clicks Add. What does the list show after each action? Why? What do they change?

```js
clearButton.addEventListener("click", function () {
  shoppingList.replaceChildren();
  message.textContent = "List cleared.";
});
```


## 4. A classmate's `renderItems()` is below. The user adds `rice`, then `tea`, then `milk`. How many lines does the list show after the third Add? Why? What do they change?

```js
function renderItems() {
  items.forEach(function (item) {
    const line = document.createElement("li");
    line.textContent = item;
    shoppingList.append(line);
  });
}
```
````

1. Open `answers.md` in your working folder.
2. Write your answer below each question. For questions 1 and 2, write one line for each
   action. For questions 3 and 4, one to three sentences are enough.
3. Save the file.

## What you submit

- Your completed `script.js`, with Part 1 and the extra rules.
- Your `answers.md`.

Your instructor tells you how to submit your working folder.

You can ask an AI tool for more test actions, or for questions that help you find a mistake. Do
not use finished code from an AI tool, because you must be able to explain each line.
