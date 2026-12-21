# E09: Quiz Application

A quiz page asks one question, with four answers to choose from. The student chooses an answer
and clicks Submit, and the page says if the answer is correct. Then the quiz counts the tries,
and stops after the correct answer.

## What you practise

- Registering a click listener, and reading the choice of the user inside it.
- Checking for `null` before you read a property.
- Writing a function that returns a message, and showing it on the page.
- Keeping a value between two clicks.

## Make your working folder

1. Copy the folder `d005-exercise-quiz`
   to a place outside the lesson folder. This is your working folder for the exercise. It has
   `README.md` with these instructions, the starter files `index.html` and `script.js`, and `answers.md` with the questions that you answer.
2. Open `d005-exercise-quiz` in VS Code.
3. Open `index.html` in Chrome, and open the Console with `Ctrl+Shift+J` (Windows) or
   `Cmd+Option+J` (macOS).

After each change, save, and reload the page with `Ctrl+R` (Windows) or `Cmd+R` (macOS), as in
the lesson.

If you want to start again, copy the folder again.

## The starter files

The page asks "Which planet is closest to the Sun?", with four answers, a Submit button, and an
empty paragraph for the result. This is the part of `index.html` with the answers:

~~~html
<fieldset>
  <legend>Which planet is closest to the Sun?</legend>
  <label><input type="radio" name="answer" value="A" /> Earth</label>
  <label><input type="radio" name="answer" value="B" /> Venus</label>
  <label><input type="radio" name="answer" value="C" /> Mercury</label>
  <label><input type="radio" name="answer" value="D" /> Mars</label>
</fieldset>
<button id="submit-answer" type="button">Submit</button>
<p id="result" aria-live="polite"></p>
~~~

Each answer is an `<input type="radio">`, a **radio button**. The four radio buttons have the
same `name`, `"answer"`, so they are one group: the user can choose only one of them. Each one
has its own `value`, a letter. The correct answer, Mercury, has the value `"C"`.

`script.js` already finds the Submit button and the result paragraph. It has a function
`checkAnswer(selectedValue)` with no code in it yet. Submit does nothing yet.

### Find the chosen radio button

In CSS, the selector `:checked` matches a radio button that is chosen. So `querySelector` with
`:checked` finds the chosen answer. Here is an example with a different group, a choice of
size:

~~~html
<label><input type="radio" name="size" value="S" /> Small</label>
<label><input type="radio" name="size" value="L" /> Large</label>
~~~

~~~js
const chosenSize = document.querySelector('input[name="size"]:checked');
~~~

- `input[name="size"]` matches each `<input>` with the attribute `name="size"`. The square
  brackets select by an attribute. The selector is in single quotes, because it has double
  quotes inside it.
- `:checked` keeps only the radio button that is chosen.
- When the user chose "Large", `chosenSize.value` is `"L"`.
- When the user chose nothing, `querySelector` finds no match, and returns `null`, as in D004.

## Part 1: Make the quiz work

1. Complete `checkAnswer(selectedValue)`, so that it returns `"Correct!"` when `selectedValue`
   is `"C"`, and `"Incorrect."` for any other value.
2. Register a click listener on the Submit button.
3. In the listener, find the chosen radio button of the group `answer`.
4. If no answer is chosen, show `Select an answer.` in the result paragraph.
5. Otherwise, give the `value` of the chosen answer to `checkAnswer`, and show the returned
   message in the result paragraph.

Then do these tests, and write down what the result paragraph shows. Reload before each test:

- Click Submit with no answer chosen.
- Choose each of the four answers, and click Submit.
- Choose Earth, click Submit, then choose Mercury, and click Submit again.

## If you get stuck

Try each step yourself first. After you read a hint, change your code yourself and reload
again.

<details>
<summary>Submit with no answer stops with a <code>TypeError</code></summary>

What does `querySelector` return when no radio button is chosen? Can you read `.value` of that?
Check for it before you read the value.

</details>

<details>
<summary>The result is always the same, whatever I choose</summary>

Where does your code find the chosen radio button: inside the listener, or once when the page
loads? When the page loads, no answer is chosen yet.

</details>

<details>
<summary>The correct answer gives <code>Incorrect.</code></summary>

Log the value that you give to `checkAnswer`. Is it the letter `"C"`, or the text "Mercury"?

</details>

If the hints do not help, show your instructor three things: the result that you expected, the
result that you got, and the line of code that you are following. Ask for a question that helps
you find the problem.

## Extra rules

Do this part after Part 1 works, and after you answer question 1 in `answers.md`.

1. **Count the tries.** Each click on Submit with an answer chosen is one try. A click with no
   answer is not a try. The message shows the number of tries so far, for example
   `Incorrect. Tries: 1` and `Correct! Tries: 2`. `checkAnswer` stays as it is: add the number
   in the listener.
2. **The quiz ends after the correct answer.** After a correct answer, each later click on
   Submit shows `The quiz is over.`, and does not count as a try.
3. **A new question.** Change the question to "Which planet is the largest?", with these four
   answers: `A` Earth, `B` Venus, `C` Mars, `D` Jupiter. The correct answer is Jupiter. Change
   the question and the answers in your own `index.html`, and change
   `checkAnswer` so that the new correct answer gives `"Correct!"`. The listener does not
   change.

Then do these actions, in this order, without a reload. After each action, write down what the
result paragraph shows:

1. Click Submit with no answer chosen.
2. Choose Mars, and click Submit.
3. Choose Earth, and click Submit.
4. Click Submit again, with Earth still chosen.
5. Choose Jupiter, and click Submit.
6. Choose Venus, and click Submit.

This part gives no expected results. Check each result against the rules yourself.

## Write your answers

Your working folder already has `answers.md`, with these questions. Read them before you
start, so that you know what to look for. Write your answers in the file:

````markdown
# Quiz application: my answers

## 1. What did the result paragraph show for each test of Part 1?

| Test | Result |
| --- | --- |
| no answer chosen |  |
| Earth |  |
| Venus |  |
| Mercury |  |
| Mars |  |
| Earth, then Mercury | first: , then: |

## 2. What did the result paragraph show after each of the six actions in "Extra rules"?


## 3. A classmate's Submit listener is below. It works when an answer is chosen. What happens when the user clicks Submit with no answer chosen? Why? What do they change?

```js
submitButton.addEventListener("click", function () {
  const chosen = document.querySelector('input[name="answer"]:checked');
  result.textContent = checkAnswer(chosen.value);
});
```


## 4. A classmate counts the tries with the code below. The user chooses Earth and clicks Submit, then chooses Venus and clicks Submit. What does the result paragraph show after each click? Why? What do they change?

```js
submitButton.addEventListener("click", function () {
  let tries = 0;
  const chosen = document.querySelector('input[name="answer"]:checked');
  if (chosen === null) {
    result.textContent = "Select an answer.";
    return;
  }
  tries = tries + 1;
  result.textContent = checkAnswer(chosen.value) + " Tries: " + tries;
});
```
````

1. Open `answers.md` in your working folder.
2. Fill in the table, and write your answer below each other question. For questions 3 and 4,
   one to three sentences are enough.
3. Save the file.

## What you submit

- Your `index.html`, with the new question.
- Your completed `script.js`, with Part 1 and the extra rules.
- Your `answers.md`.

Your instructor tells you how to submit your working folder.

You can ask an AI tool for more quiz questions, or for questions that help you find a mistake.
Do not use finished code from an AI tool, because you must be able to explain each line.
