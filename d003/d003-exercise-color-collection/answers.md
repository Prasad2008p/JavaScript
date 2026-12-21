# Color collection methods: my answers

## 1. For each task in Part 2, which method did you use, and what was the output?

| Task | Method | Output |
| --- | --- | --- |
| 1. pink | find() | "pink" |
| 2. gray |indexOf()  | 4  |
| 3. black | includes() | true |
| 4. uppercase | map() | ["AQUA", "RED", "BLUE", "PINK", "GRAY", "CYAN", "BLACK"] |
| 5. one string | join()  | "aqua, red, blue" |

## 2. What was the output of the seven calls in "Extra rules"?

pink
pink
not found
not found
[ 'yellow', 'purple', 'orange' ]
[]
[ 'black' ]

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
=The code prints [ 'large', 'tiny' ]—leaving 'large' in by mistake because mutating the array with splice() while looping forward shifts remaining items left and skips the next index—and can be fixed either by looping backward with splice() or by using filter() to keep only items with length <= 4.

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
=The code prints No black because filter() returns an array (["black"]) rather than a boolean, making ["black"] === true false, so they must use includes() instead.
