# E04: Array and Loop Problems

Programs work with lists all the time: the prices in a cart, the words in a message, the
letters in a word game. In this exercise, you write four small functions. Each one goes through
an array and builds one result: a total, a joined string, or a count. Each function returns its
result, so that another part of a program can use it.

## What you practise

- Going through an array with a `for` loop.
- Keeping a result between iterations in an accumulator: a number or a string.
- Checking each item with a condition.
- Testing an empty array, and an array with no match.

## Make your working folder

1. Copy the folder `d002-exercise-loop-problems`
   to a place outside the lesson folder. This is your working folder for the exercise. It has
   three files: `README.md`, these instructions, `script.js`, the starter code, and `answers.md`, the questions that you answer. The folder `assets/` holds the pictures of these instructions.
2. Open `d002-exercise-loop-problems` in VS Code, and open the terminal with `` Ctrl+` ``.
3. Run `node --watch script.js`, as in the section
   Run your first array of the D002 lesson.
   Now each save runs the script again.

If you want to start again, copy the folder again.

## The starter code

Run the starter before you change anything. It prints `undefined` four times, because the
functions have no `return` yet.

The starter gives you the function names and the test data. The accumulators, the loop
conditions, the updates and the `return` statements are yours to write. Complete all four
functions.

![Three loops, each with a different accumulator. For [4, 7, 2], total starts at 0 and becomes 4, 11 and 13. For ["a", "b", "c"], text starts at "" and becomes "a", "ab" and "abc". To count "a" in ["a", "b", "a"], count starts at 0, becomes 1, stays 1 for "b", and becomes 2.](assets/visuals/01-three-accumulators.png)

*Figure: the accumulator can hold a number, a string or a count. It starts before the loop, and
each iteration can change it. When an item does not match, the count stays the same.*

## What the functions must do

### 1. Add all the numbers

`sumArray(numbers)` returns the sum of all the numbers.

- Input: `[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]`
- Expected result: `55`
- Result for an empty array: `0`

### 2. Add the even numbers

`sumEvenNumbers(numbers)` returns the sum of only the even numbers.

To find an even number, use `%`. `%` gives the remainder of a division: `7 % 2` is `1`, and
`8 % 2` is `0`. A number is even when the remainder after a division by 2 is 0, so
`number % 2 === 0` is `true` for an even number.

- Input: `[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]`
- Expected result: `30`
- Result when the array has no even numbers: `0`

### 3. Join the strings

`concatenateStrings(strings)` returns one string with all the items of the array, in order.

- Input: `["Hello", "World", "in", "JavaScript"]`
- Expected result: `"HelloWorldinJavaScript"`
- Result for an empty array: `""`

### 4. Count a letter

`countSpecificLetterFrequency(letters, specificLetter)` returns how many items of `letters`
are exactly the same as `specificLetter`.

- Letters: `["a", "b", "a", "c", "b", "a", "d"]`
- Letter to count: `"a"`
- Expected result: `3`
- Result when no letter matches: `0`

## If you get stuck

Try each step yourself first. After you read a hint, change your code yourself and run it
again.

<details>
<summary>The result has the wrong type, or has only the first item</summary>

Which type must the caller receive? Which start value is correct for an empty array? Find where
the code makes the accumulator, and where the function returns. Does the function return before
it has gone through all the items?

</details>

<details>
<summary>The condition counts or adds the wrong things</summary>

Does the comparison look at the current item, or at the whole array? For a match, does the task
need the value of the item, or one more in the count? For an item that does not match, what
must stay the same?

</details>

If the hints do not help, show your instructor three things: the result that you expected, the
result that you got, and the line of code that you are following. Ask for a question that helps
you find the problem.

## Required tests

The starter already has the first four calls. Copy these lines to the bottom of `script.js`,
and save:

~~~js
console.log(sumArray([]));
console.log(sumEvenNumbers([1, 3, 5]));
console.log(concatenateStrings([]));
console.log(countSpecificLetterFrequency(["b", "c"], "a"));
~~~

| Call | Expected result |
| --- | --- |
| `sumArray([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])` | `55` |
| `sumEvenNumbers([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])` | `30` |
| `concatenateStrings(["Hello", "World", "in", "JavaScript"])` | `HelloWorldinJavaScript` |
| `countSpecificLetterFrequency(["a", "b", "a", "c", "b", "a", "d"], "a")` | `3` |
| `sumArray([])` | `0` |
| `sumEvenNumbers([1, 3, 5])` | `0` |
| `concatenateStrings([])` | an empty line |
| `countSpecificLetterFrequency(["b", "c"], "a")` | `0` |

An empty string shows as an empty line in the output.

Run the calls. If an output is different from the expected result, find the line that causes it
before you change anything.

When all eight outputs are correct, copy them into question 1 of `answers.md` now. The extra
rules change some of these outputs, so after the extra rules you cannot copy them any more.

## Extra rules

Do this part after all eight required tests give the expected results, and after you answer
question 1 in `answers.md`.

Add these three rules to the same functions:

- `sumArray` and `sumEvenNumbers` skip every item that is not a number, for example the string
  `"5"`. `typeof` tells you the kind of a value: `typeof 5` is `"number"`, and `typeof "5"` is
  `"string"`.
- `concatenateStrings` puts one space between two items. The result has no space at the start
  and no space at the end.
- `countSpecificLetterFrequency` returns `null` when `specificLetter` is not a string.

Copy these lines to the bottom of `script.js`, and save:

~~~js
console.log(sumArray([1, "2", 3]));
console.log(sumArray(["a", "b"]));
console.log(sumEvenNumbers([2, "4", 6]));
console.log(sumEvenNumbers([-4, 3, "8"]));
console.log(concatenateStrings(["Hello", "World", "in", "JavaScript"]));
console.log(concatenateStrings(["one"]));
console.log(concatenateStrings([]));
console.log(countSpecificLetterFrequency(["a", "b", "a"], 1));
console.log(countSpecificLetterFrequency([], "a"));
~~~

This part gives no expected results. Check each output against the rules yourself. The test
`concatenateStrings(["Hello", "World", "in", "JavaScript"])` now shows the words with spaces.
That is correct, because of the second rule. The other required tests must still give their
expected results.

## Write your answers

Your working folder already has `answers.md`, with these questions. Read them before you
start, so that you know what to look for. Write your answers in the file:

````markdown
# Array and loop problems: my answers

## 1. What was the output of the required tests, before the extra rules?

Answer this question before you start the extra rules.


## 2. What was the output of the nine calls in "Extra rules"?


## 3. A classmate's `sumArray` must return the sum of all the numbers in the array. What does `sumArray([1, 2, 3])` print with this version? In which iteration does it go wrong, and why? Which character do you change to fix it?

```js
function sumArray(numbers) {
  let total = 0;
  for (let index = 0; index <= numbers.length; index += 1) {
    total = total + numbers[index];
  }
  return total;
}

console.log(sumArray([1, 2, 3]));
```


## 4. A classmate's function must return how many items of `letters` are exactly the same as `specificLetter`. What happens when you call it? Why? How do you fix it?

```js
function countSpecificLetterFrequency(letters, specificLetter) {
  for (let index = 0; index < letters.length; index += 1) {
    let count = 0;
    if (letters[index] === specificLetter) {
      count = count + 1;
    }
  }
  return count;
}

console.log(countSpecificLetterFrequency(["a", "b", "a"], "a"));
```
````

1. Open `answers.md` in your working folder.
2. Write your answer below each question. You answered question 1 before the extra rules. For
   question 2, copy the lines from the terminal. For questions 3 and 4, one to three sentences
   are enough.
3. Save the file.

## What you submit

- Your completed `script.js`, with all four functions.
- Your `answers.md`.

Your instructor tells you how to submit your working folder.

You can ask an AI tool for more input arrays, or for questions that help you follow a loop. Do
not use finished functions from an AI tool, because you must be able to explain each line.
