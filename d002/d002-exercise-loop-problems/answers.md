# Array and loop problems: my answers

## 1. What was the output of the required tests, before the extra rules?

55
30
HelloWorldinJavaScript
3
0
0
empty line
0


## 2. What was the output of the nine calls in "Extra rules"?

55
30
Hello World in JavaScript
3
0
0
empty line
0
4
0
8
-4
Hello World in JavaScript
one
empty line
null
0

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
= it prints NaN,it goes wrong because of the fouth iteration when the index is 3 because the loop condition is index <= numbers.length.The array [1, 2, 3] has length 3,but its valid indexes are only 0,1 and 2.The charactar to change is <= to < (basically delete the = charactar)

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

=The code crashes with a ReferenceError: count is not defined because count is declared with let inside the loop. A variable declared with let only exists inside the curly braces { } where it was created.To fix it, move let count = 0; to above the loop, so it is created once and lives for the whole function.