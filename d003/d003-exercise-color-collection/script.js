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

function colorLengthGreaterThanFour(color) {
  return color.length > 4;
}

// Part 1
// 1. Print each color with forEach().
colors.forEach((color) => {
  console.log(color);
});

// 3. Copy colors with slice(), then remove items longer than 4 chars from the end with splice().
const splicedColors = colors.slice();
for (let i = splicedColors.length - 1; i >= 0; i--) {
  if (colorLengthGreaterThanFour(splicedColors[i])) {
    splicedColors.splice(i, 1);
  }
}

// 4. Use filter() and the predicate without mutating colors.
const shortColors = colors.filter((color) => !colorLengthGreaterThanFour(color));

// 5. Print splicedColors, shortColors, and colors.
console.log(splicedColors);
console.log(shortColors);
console.log(colors);

// 6. Add "black" to the end.
shortColors.push("black");

// 7. Add "aqua" to the beginning.
shortColors.unshift("aqua");

// 8. Slice the first three items into selectedColors.
const selectedColors = shortColors.slice(0, 3);

// 9. Print each item of selectedColors with forEach().
selectedColors.forEach((color) => {
  console.log(color);
});

// Part 2
// 1. First color equal to "pink"
const firstPink = shortColors.find((color) => color === "pink");
console.log(firstPink);

// 2. Index of "gray"
const grayIndex = shortColors.indexOf("gray");
console.log(grayIndex);

// 3. Check if any color is equal to "black"
const hasBlack = shortColors.includes("black");
console.log(hasBlack);

// 4. New array with each color in uppercase
const upperColors = shortColors.map((color) => color.toUpperCase());
console.log(upperColors);

// 5. One string from selectedColors with ", " separator
const selectedSummary = selectedColors.join(", ");
console.log(selectedSummary);


// Extra rules
function findColor(list, name) {
  const target = name.toLowerCase();

  for (const color of list) {
    if (color.toLowerCase() === target) {
      return color;
    }
  }

  return "not found";
}

function colorsLongerThan(list, length) {
  const result = [];

  for (const color of list) {
    if (color.length > length) {
      result.push(color);
    }
  }

  return result;
}

console.log(findColor(shortColors, "pink"));
console.log(findColor(shortColors, "Pink"));
console.log(findColor(shortColors, "brown"));
console.log(findColor([], "red"));
console.log(colorsLongerThan(colors, 5));
console.log(colorsLongerThan(colors, 6));
console.log(colorsLongerThan(shortColors, 4));