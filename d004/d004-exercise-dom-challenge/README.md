# E07: DOM Manipulation Challenge

A small page has a heading, a description, a red box and a note. Your script changes all of
them: it changes the text, turns the box blue with a class from the CSS, adds a button, and
removes the note. Then you write two functions that add and remove elements, and check what
they do when an element is not there.

## What you practise

- Finding an element with `querySelector`, and checking for `null`.
- Changing the text of an element, and its look with a class.
- Making a new element, setting its text and an attribute, and putting it on the page.
- Removing an element from the page.

## Make your working folder

1. Copy the folder `d004-exercise-dom-challenge`
   to a place outside the lesson folder. This is your working folder for the exercise. It has
   `README.md` with these instructions, the starter files `index.html`, `style.css` and `script.js`, and `answers.md` with the questions that you answer.
2. Open `d004-exercise-dom-challenge` in VS Code.
3. Open `index.html` in Chrome, and open the Console with `Ctrl+Shift+J` (Windows) or
   `Cmd+Option+J` (macOS).

After each change to `script.js`, save, and reload the page with `Ctrl+R` (Windows) or `Cmd+R`
(macOS), as in the lesson.

If you want to start again, copy the folder again.

## The starter page

The page shows the heading "Challenge", the paragraph "Starting description", a red box with
the text "Box", and the note "Remove this note with JavaScript." `script.js` has only two
comments, so the page does not change yet.

This is the part of `index.html` that your script works with:

~~~html
<main>
  <h1 id="heading">Challenge</h1>
  <p id="description">Starting description</p>
  <div id="container">
    <div id="box">Box</div>
    <p id="removable-note">Remove this note with JavaScript.</p>
  </div>
</main>
~~~

`style.css` makes the box red. It also has a rule for a blue box:

~~~css
#box.is-blue {
  background: blue;
}
~~~

The selector `#box.is-blue` means "the element with the id `box`, when it also has the class
`is-blue`". So the box turns blue when it gets the class `is-blue`.

Do not change `index.html` or `style.css`. Write all your code in `script.js`.

## Part 1: Change the page

Do these steps in order, in `script.js`. Log each element with `console.log()` after you find
it, before you change it.

1. Find `#heading`, and change its text to `DOM Manipulation Challenge`.
2. Find `#description`, and change its text to `Use JavaScript to modify this webpage`.
3. Find `#box`, and turn it blue with the class from `style.css`.
4. Make a new `button` element.
5. Set its text to `Click Me`, and its attribute `type` to `button`.
6. Append the button to `#container`.
7. Find `#removable-note`, and remove it from the page.

When you are done, reload the page. It shows the new heading and description, a blue box, and
one "Click Me" button under the box. The note is gone. In the Elements panel, the button is
`<button type="button">Click Me</button>`, inside `<div id="container">`.

The button does nothing when you click it. In D005, you learn how to make a button respond.

## If you get stuck

Try each step yourself first. After you read a hint, change your code yourself and reload
again.

<details>
<summary>The Console shows <code>null</code> for an element</summary>

Compare the selector in your code with the id in `index.html`. Does an id selector start with
`#`? Is each letter the same?

</details>

<details>
<summary>The box has the class, but it is still red</summary>

Look at the box in the Elements panel. Which class does it have? Compare it with the class in
the CSS rule `#box.is-blue`. Does the name in `classList.add` have a dot?

</details>

<details>
<summary>The button is not on the page</summary>

Log the button after you make it. If the Console shows it, the button exists in your script.
Which line puts it into the tree of the page, and into which element?

</details>

If the hints do not help, show your instructor three things: the result that you expected, the
result that you got, and the line of code that you are following. Ask for a question that helps
you find the problem.

## Extra rules

Do this part after Part 1 gives the page above, and after you answer question 1 in `answers.md`.

Write two new functions in `script.js`, below the code of Part 1:

- `addButton(label)` makes a new button with the text `label` and the attribute `type` set to
  `button`, and appends it to `#container`. When `label` is an empty string, `""`, it adds no
  button. In both cases, it returns the number of buttons in `#container` after the call.
- `removeById(id)` removes the element with the id `id` from the page, and returns `true`. When
  the page has no element with that id, it removes nothing and returns `false`. The id comes
  without `#`, for example `removeById("box")`.

Copy these lines to the bottom of `script.js`, and save:

~~~js
console.log(addButton("Save"));
console.log(addButton(""));
console.log(addButton("Cancel"));
console.log(removeById("box"));
console.log(removeById("box"));
console.log(removeById("removable-note"));
console.log(removeById("heading"));
~~~

This part gives no expected results. Check each output, and the page, against the rules
yourself.

## Write your answers

Your working folder already has `answers.md`, with these questions. Read them before you
start, so that you know what to look for. Write your answers in the file:

````markdown
# DOM manipulation challenge: my answers

## 1. After Part 1, what does the Console show for the elements that you logged? What does the Elements panel show inside `<div id="container">`?


## 2. What was the output of the seven calls in "Extra rules"? What does the page show after them?


## 3. A classmate wants to turn the box blue. The CSS has the rule `#box.is-blue { background: blue; }`. The box stays red, and the Console shows no error. Why? What do they change?

```js
const box = document.querySelector("#box");
box.classList.add(".is-blue");
```


## 4. A classmate wants to remove the note `<p id="removable-note">`. What happens when this code runs? Why? What do they change?

```js
const notes = document.querySelectorAll("#removable-note");
notes.remove();
```


## 5. A classmate writes this code to change the heading `<h1 id="heading">`. What does the Console show? Why? What do they change?

```js
const heading = document.querySelector("heading");
heading.textContent = "DOM Manipulation Challenge";
```
````

1. Open `answers.md` in your working folder.
2. Write your answer below each question. For questions 1 and 2, copy the lines from the
   Console. For questions 3 to 5, one to three sentences are enough.
3. Save the file.

## What you submit

- Your completed `script.js`, with Part 1 and the two functions of the extra rules.
- Your `answers.md`.

Your instructor tells you how to submit your working folder.

You can ask an AI tool for questions that help you find a wrong selector. Do not use finished
code from an AI tool, because you must be able to explain each line.
