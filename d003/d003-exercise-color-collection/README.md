# E06: Color Collection Methods

A design app keeps a palette: a list of color names. You remove the long names, add new colors,
search the palette and turn it into text. In Part 1, you do this with the methods that each
step names, and you see the difference between changing the palette and making a new array. In
Part 2, you choose the method yourself, from the result that each task needs.

## What you practise

- Writing a callback that returns a boolean, and one that returns a new value.
- Making a new array with `filter()` and `map()`, without a change to the original array.
- Choosing between `find()`, `findIndex()`, `some()`, `map()` and `join()` from the result
  that you need.
- Testing a search with no match.

## Make your working folder

1. Copy the folder `d003-exercise-color-collection`
   to a place outside the lesson folder. This is your working folder for the exercise. It has
   three files: `README.md`, these instructions, `script.js`, the starter code, and `answers.md`, the questions that you answer. The folder `assets/` holds the pictures of these instructions.
2. Open `d003-exercise-color-collection` in VS Code, and open the terminal with `` Ctrl+` ``.
3. Run `node --watch script.js`, as in the section
   Run your first object of the D003 lesson.
   Now each save runs the script again.

If you want to start again, copy the folder again.

## The starter code

The starter gives you an array of ten colors, and a function `colorLengthGreaterThanFour(color)`
with no code in it yet. It prints nothing.

~~~js
const colors = [
  "red",
  "green",
  "blue",
  "yellow",
  "pink",
  "purple",
  "gray",
  "orange",
  "cyan",
  "white",
];
~~~

A function like `colorLengthGreaterThanFour` that returns `true` or `false` for one item is
called a **predicate**. You can give it to `filter()` as the callback, or call it inside a loop.

Node prints a long array of short strings in two columns, for example the ten colors. It is
still one array, in the normal order: read each line from left to right.

### The length of a string

A string has a `length` too: the number of its characters.

~~~js
console.log("pen".length); // 3
console.log("notebook".length); // 8
~~~

### A loop from the end

Part 1 removes items with `splice()` inside a loop. That needs a loop that goes from the last
index to the first. It starts at `length - 1`, runs while the index is 0 or more, and
subtracts 1 after each iteration:

~~~js
const numbers = [1, 2, 3];

for (let index = numbers.length - 1; index >= 0; index -= 1) {
  console.log(index, numbers[index]);
}
~~~

~~~text
2 3
1 2
0 1
~~~

Why from the end? When `splice()` removes an item, every item after it moves one index down.
A loop from the start then goes to the next index, and misses the item that moved into the
current one. A loop from the end has already checked every item after the current one.

![A loop from the start removes the prices over 10 from 12, 30 and 5. In the first iteration, index 0 is 12, and splice(0, 1) removes it. 30 and 5 each move one index down. In the second iteration, index 1 is 5, so 30, now at index 0, is never checked.](assets/visuals/01-forward-splice-skips.png)

*Figure: after `splice()`, the next item moves into the current index, and a loop from the
start goes past it.*

## Part 1: Change and select the colors

Complete these steps in order. Print each result with `console.log()`.

1. Print each color with `forEach()`.
2. Write `colorLengthGreaterThanFour(color)`, so that it returns `true` when the color has more
   than four characters, and `false` otherwise.
3. Make a copy of `colors` with the name `splicedColors`. Use `slice()`, so that `colors` stays
   as it is. Then loop from the last index to the first, and use `splice()` to remove from
   `splicedColors` each color with more than four characters. The result must be
   `[ 'red', 'blue', 'pink', 'gray', 'cyan' ]`.
4. Use `filter()` and your predicate to make `shortColors`, with the same result, without a
   loop and without a change to `colors`.
5. Print `splicedColors`, `shortColors` and `colors`.
6. Add `"black"` to the end of `shortColors` with `push()`.
7. Add `"aqua"` to the beginning of `shortColors` with `unshift()`.
8. Use `slice()` to make `selectedColors` from the first three items of `shortColors`.
9. Print each item of `selectedColors` with `forEach()`. The three lines must be `aqua`, `red`
   and `blue`.

Steps 3 and 4 give the same array in two ways. Step 3 changes an array while the loop runs.
Step 4 leaves the original as it is, and returns a new array.

## Part 2: Choose a method for each task

Use `shortColors` after step 7 for tasks 1 to 4. Task 5 uses `selectedColors`. For each task,
choose the method yourself, and print the result.

1. Get the first color that is equal to `"pink"`.
2. Get the index of `"gray"`.
3. Check if any color is equal to `"black"`: `true` or `false`.
4. Make a new array with each color in uppercase. `"red".toUpperCase()` returns `"RED"`.
5. Make one string from `selectedColors`, with a comma and a space between the colors.

## If you get stuck

Try each step yourself first. After you read a hint, change your code yourself and run it
again.

<details>
<summary>The filter keeps the long colors, not the short ones</summary>

What does your predicate return for `"red"`, and for `"green"`? `filter()` keeps an item when
the callback returns `true`. Which colors must it keep in step 4? How can the callback turn the
answer of the predicate around? A comparison with `=== false` gives `true` when the predicate
says `false`.

</details>

<details>
<summary>The loop with <code>splice()</code> leaves a long color in the array</summary>

Does your loop start at the last index, and does the index go down? After a `splice()`, which
item is at the current index now?

</details>

<details>
<summary>I cannot choose a method, or my result has the wrong type</summary>

Say what the next line of code needs: one item, a position, a yes or a no, a new array, or
text. Then choose the method that returns that. Look separately at what the callback returns
for one item, and at what the whole method returns.

</details>

If the hints do not help, show your instructor three things: the result that you expected, the
result that you got, and the line of code that you are following. Ask for a question that helps
you find the problem.

## Extra rules

Do this part after Part 1 and Part 2 give the results above, and after you answer question 1 in
`answers.md`.

Write two new functions:

- `findColor(list, name)` returns the first color in `list` that is the same as `name`. It does
  not care about capital letters: `findColor(shortColors, "Pink")` finds `"pink"`, and returns
  it as it is in the list. When no color matches, it returns the text `"not found"`.
- `colorsLongerThan(list, length)` returns a new array with every color in `list` that has more
  than `length` characters. It does not change `list`.

Copy these lines to the bottom of `script.js`, and save:

~~~js
console.log(findColor(shortColors, "pink"));
console.log(findColor(shortColors, "Pink"));
console.log(findColor(shortColors, "brown"));
console.log(findColor([], "red"));
console.log(colorsLongerThan(colors, 5));
console.log(colorsLongerThan(colors, 6));
console.log(colorsLongerThan(shortColors, 4));
~~~

This part gives no expected results. Check each output against the rules yourself.

## Write your answers

Your working folder already has `answers.md`, with these questions. Read them before you
start, so that you know what to look for. Write your answers in the file:

````markdown
# Color collection methods: my answers

## 1. For each task in Part 2, which method did you use, and what was the output?

| Task | Method | Output |
| --- | --- | --- |
| 1. pink |  |  |
| 2. gray |  |  |
| 3. black |  |  |
| 4. uppercase |  |  |
| 5. one string |  |  |

## 2. What was the output of the seven calls in "Extra rules"?


## 3. A classmate must remove every size with more than four characters from `sizes`. What does this code print? Which size is wrong, and why? Give two ways to fix it.

```js
const sizes = ["small", "large", "medium", "tiny"];

for (let index = 0; index < sizes.length; index += 1) {
  if (sizes[index].length > 4) {
    sizes.splice(index, 1);
  }
}

console.log(sizes);
```


## 4. A classmate wants to print "Black is in the palette" when the palette has the color black. What does this code print? Why? Which method must they use?

```js
const palette = ["black", "white"];

const hasBlack = palette.filter(function (color) {
  return color === "black";
});

if (hasBlack === true) {
  console.log("Black is in the palette");
} else {
  console.log("No black");
}
```
````

1. Open `answers.md` in your working folder.
2. Fill in the table, and write your answer below each other question. For question 2, copy
   the lines from the terminal. For questions 3 and 4, one to three sentences are enough.
3. Save the file.

## What you submit

- Your completed `script.js`, with Part 1, Part 2 and the two functions of the extra rules.
- Your `answers.md`.

Your instructor tells you how to submit your working folder.

You can ask an AI tool for more test data, or for questions that help you choose a method. Do
not use finished code from an AI tool, because you must be able to explain each line.
