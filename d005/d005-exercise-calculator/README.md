# E08: Simple Calculator

A small calculator page has two number boxes and four buttons: Add, Subtract, Multiply and
Divide. A click on a button calculates with the two numbers in the boxes, and shows the result
on the page. The calculator also refuses input that is not a number, and a division by zero.

## What you practise

- Registering a click listener on several buttons.
- Reading the `value` of a box inside the listener, and converting it with `Number()`.
- Checking the input before you calculate, with `||`.
- Writing functions that return a value, and showing the returned value on the page.

## Make your working folder

1. Copy the folder `d005-exercise-calculator`
   to a place outside the lesson folder. This is your working folder for the exercise. It has
   `README.md` with these instructions, the starter files `index.html` and `script.js`, and `answers.md` with the questions that you answer.
2. Open `d005-exercise-calculator` in VS Code.
3. Open `index.html` in Chrome, and open the Console with `Ctrl+Shift+J` (Windows) or
   `Cmd+Option+J` (macOS).

After each change, save, and reload the page with `Ctrl+R` (Windows) or `Cmd+R` (macOS), as in
the lesson.

If you want to start again, copy the folder again.

## The starter files

The page shows two boxes, "First number" and "Second number", the four buttons, and an empty
paragraph for the result. These are the ids in `index.html`:

| Element | id |
| --- | --- |
| the box "First number" | `first-number` |
| the box "Second number" | `second-number` |
| the four buttons | `add`, `subtract`, `multiply`, `divide` |
| the paragraph for the result | `result` |

`script.js` already finds the two boxes and the result paragraph. It has four functions with no
code in them yet: `add`, `subtract`, `multiply` and `divide`. The buttons do nothing yet.

## Part 1: Make the calculator work

1. Complete the four functions. Each one takes two numbers, and returns the result:
   `add(10, 5)` returns `15`. `divide` returns `null` when the second number is 0, because you
   cannot divide by zero.
2. Find the four buttons.
3. Register a click listener on each button.
4. In each listener, read the two boxes, and convert them to numbers.
5. If a box is empty, or its text is not a number, show `Enter two numbers.` in the result
   paragraph, and do not calculate.
6. Otherwise, call the function of the button, and show the returned number in the result
   paragraph, for example `15`.
7. If `divide` returns `null`, show `Cannot divide by zero.`

Then do these tests. For each one, type the two numbers, click the button, and write down what
the result paragraph shows:

- `10` and `5`, with each of the four buttons
- `1.5` and `2`, Multiply
- `-4` and `3`, Add
- an empty first box and `5`, Add
- `abc` and `5`, Subtract
- `8` and `0`, Divide
- `0` and `8`, Divide

## If you get stuck

Try each step yourself first. After you read a hint, change your code yourself and reload
again.

<details>
<summary>Add shows <code>105</code>, not <code>15</code></summary>

What type is the `value` of a box? What does `+` do with two strings? Log the two values, and
`typeof` of each, inside the listener.

</details>

<details>
<summary>An empty box gives a result</summary>

What is `Number("")`? Check the text of the box before you convert it, as the lesson does for
the price.

</details>

<details>
<summary>The result always uses the first numbers that I typed, or is always empty</summary>

Where does your code read `value`: inside the listener, or once when the page loads?

</details>

<details>
<summary>Four listeners repeat the same check</summary>

You can write the reading and the check once, in a function of your own that the four
listeners call. Give the function a parameter for the operation, or let it return the two
numbers. This is not required: four listeners that work are fine.

</details>

If the hints do not help, show your instructor three things: the result that you expected, the
result that you got, and the line of code that you are following. Ask for a question that helps
you find the problem.

## Extra rules

Do this part after Part 1 works, and after you answer question 1 in `answers.md`.

1. Add a "Clear" button. In your own `index.html`, copy this line below the
   Divide button:

   ~~~html
   <button id="clear" type="button">Clear</button>
   ~~~

   A click on "Clear" empties both boxes and the result paragraph.

2. Pressing Enter in the box "Second number" does the same as a click on Add.

Then do these actions, in this order, without a reload. After each action, write down what the
two boxes and the result paragraph show:

1. Type `7` and `2`, and press Enter in the box "Second number".
2. Click Divide.
3. Click "Clear".
4. Click Multiply.
5. Type `6` in the box "First number" only, and press Enter in the box "First number".
6. Type `3` in the box "Second number", and press Enter there.

This part gives no expected results. Check each result against the rules yourself.

## Write your answers

Your working folder already has `answers.md`, with these questions. Read them before you
start, so that you know what to look for. Write your answers in the file:

````markdown
# Simple calculator: my answers

## 1. What did the result paragraph show for each test of Part 1?

| Numbers | Button | Result |
| --- | --- | --- |
| `10` and `5` | Add |  |
| `10` and `5` | Subtract |  |
| `10` and `5` | Multiply |  |
| `10` and `5` | Divide |  |
| `1.5` and `2` | Multiply |  |
| `-4` and `3` | Add |  |
| (empty) and `5` | Add |  |
| `abc` and `5` | Subtract |  |
| `8` and `0` | Divide |  |
| `0` and `8` | Divide |  |

## 2. What did the boxes and the result paragraph show after each of the six actions in "Extra rules"?


## 3. A classmate's Add button shows `105` for `10` and `5`. What is wrong? What do they change?

```js
addButton.addEventListener("click", function () {
  const sum = add(firstNumberInput.value, secondNumberInput.value);
  result.textContent = sum;
});
```


## 4. A classmate checks the input with the line below, after they convert both boxes with `Number()`. Which tests of Part 1 give a wrong result with their check? What do those tests show, and why?

```js
if (Number.isNaN(firstNumber) || Number.isNaN(secondNumber)) {
  result.textContent = "Enter two numbers.";
  return;
}
```
````

1. Open `answers.md` in your working folder.
2. Fill in the table, and write your answer below each other question. For questions 3 and 4,
   one to three sentences are enough.
3. Save the file.

## What you submit

- Your `index.html`, with the "Clear" button.
- Your completed `script.js`, with Part 1 and the extra rules.
- Your `answers.md`.

Your instructor tells you how to submit your working folder.

You can ask an AI tool for more test numbers, or for questions that help you find a mistake. Do
not use finished code from an AI tool, because you must be able to explain each line.
