# Array operations: my answers

## 1. In the required sequence, before the extra rules: does each method change `favoriteFoods`? What does it return? What does the array have after it?

| Method | Changes favoriteFoods? | Returns | Array after |
| --- | --- | --- | --- |
| push |  |  |  |
| pop |  |  |  |
| shift |  |  |  |
| unshift |  |  |  |
| splice |  |  |  |
| slice |  |  |  |

## 2. What was the output of the lines in "Extra rules"?


## 3. A classmate wants the first two foods in a new array, and wants to keep `foods` as it is. What are the two lines of output? What went wrong, and which method must they use?

```js
const foods = ["pizza", "sushi", "laksa", "cendol"];
const firstTwo = foods.splice(0, 2);
console.log(firstTwo);
console.log(foods);
```


## 4. What happens on each line of this code? Why does the `push()` work, but line 4 does not?

```js
const foods = ["pizza", "sushi"];
foods.push("laksa");
console.log(foods);
foods = ["cendol"];
console.log(foods);
```
