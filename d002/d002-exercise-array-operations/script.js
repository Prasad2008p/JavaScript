const favoriteFoods = ["pizza", "sushi", "nasi lemak", "roti canai", "ice cream"];

function printItems(items) {
  if (items.length === 0) {
    console.log("No items");
    return;
  }

  for (let index = 0; index < items.length; index += 1) {
    console.log(`${index + 1}. ${items[index]}`);
  }
}

// 1. Print each item of the start array
printItems(favoriteFoods);

// 2. push: add "laksa" to the end
let result = favoriteFoods.push("laksa");
console.log("push returned:", result);
console.log("array:", favoriteFoods);

// 3. pop: remove the last item
result = favoriteFoods.pop();
console.log("pop returned:", result);
console.log("array:", favoriteFoods);

// 4. shift: remove the first item
result = favoriteFoods.shift();
console.log("shift returned:", result);
console.log("array:", favoriteFoods);

// 5. unshift: add "cendol" to the beginning
result = favoriteFoods.unshift("cendol");
console.log("unshift returned:", result);
console.log("array:", favoriteFoods);

// 6. splice: remove the second item (index 1, remove 1 item)
result = favoriteFoods.splice(1, 1);
console.log("splice returned:", result);
console.log("array:", favoriteFoods);

// 7. slice: make selectedFoods with the first three items
const selectedFoods = favoriteFoods.slice(0, 3);

// 8. Print favoriteFoods, then selectedFoods
console.log(favoriteFoods);
console.log(selectedFoods);

const snacks = ["satay", "kuih"];
console.log(snacks.pop());
console.log(snacks.shift());
console.log(snacks.pop());
printItems(snacks);

const drinks = ["teh tarik", "kopi", "sirap", "milo"];
console.log(drinks.splice(1, 2));
printItems(drinks);
console.log(drinks.slice(0, 5));