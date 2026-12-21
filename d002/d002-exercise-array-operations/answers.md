# Array operations: my answers

## 1. In the required sequence, before the extra rules: does each method change `favoriteFoods`? What does it return? What does the array have after it?

| Method | Changes favoriteFoods? | Returns | Array after |

| push("laksa") | Yes  | 6(the new length)  |  |
| pop() | Yes | "laksa"(the removed item) |  |
| shift() |  | Yes | "pizza"(the removed item) |
| unshift("cendol") | Yes | 5 (the new length) |  |
| splice(1, 1) | Yes | ["sushi"](an array of the removed items) |  |
| slice(0, 3) | No | ['cendol"] , "nasi lemak", "roti canai"] (a new array, a copy) | ['cendol"], "nasi lemak" , "roti canai", "ice cream"] (unchanged) |

## 2. What was the output of the lines in "Extra rules"?

1. pizza
2. sushi
3. nasi lemak
4. roti canai
5. ice cream
push returned: 6
array: [ 'pizza', 'sushi', 'nasi lemak', 'roti canai', 'ice cream', 'laksa' ]
pop returned: laksa
array: [ 'pizza', 'sushi', 'nasi lemak', 'roti canai', 'ice cream' ]
shift returned: pizza
array: [ 'sushi', 'nasi lemak', 'roti canai', 'ice cream' ]
unshift returned: 5
array: [ 'cendol', 'sushi', 'nasi lemak', 'roti canai', 'ice cream' ]
splice returned: [ 'sushi' ]
array: [ 'cendol', 'nasi lemak', 'roti canai', 'ice cream' ]
[ 'cendol', 'nasi lemak', 'roti canai', 'ice cream' ]
[ 'cendol', 'nasi lemak', 'roti canai' ]
kuih
satay
undefined
No items
[ 'kopi', 'sirap' ]
1. teh tarik
2. milo
[ 'teh tarik', 'milo' ]

## 3. A classmate wants the first two foods in a new array, and wants to keep `foods` as it is. What are the two lines of output? What went wrong, and which method must they use?

```js
const foods = ["pizza", "sushi", "laksa", "cendol"];
const firstTwo = foods.splice(0, 2);
console.log(firstTwo);
console.log(foods);
```
=the two lines of output ['pizza' , 'sushi'] , ['laksa', 'cendol'].splice(0, 2) does two things at once. It returns the two items it removes (["pizza", "sushi"]), which is why firstTwo looks correct. But it also changes the original array by cutting those two items out. So foods lost "pizza" and "sushi" and now only has ["laksa", "cendol"]. The classmate wanted foods to stay the same, and it didn't.The method that must be used is slice(). It copies a part of the array into a new array and leaves the original alone:

## 4. What happens on each line of this code? Why does the `push()` work, but line 4 does not?

```js
const foods = ["pizza", "sushi"];
foods.push("laksa");
console.log(foods);
foods = ["cendol"];
console.log(foods);
```
1. const foods = ["pizza", "sushi"]; creates a variable foods that points to an array with two items. Because it is const, foods can never be pointed at a different value later.
2. foods.push("laksa"); adds "laksa" to the end of that same array. This works. The array now has three items.
3. console.log(foods); prints [ 'pizza', 'sushi', 'laksa' ].
4. foods = ["cendol"]; tries to make foods point to a brand new array. This fails with TypeError: Assignment to constant variable.
5. console.log(foods); never runs, because the program stopped with the error on line 4.

const locks the variable, not the contents of the array.
=foods.push("laksa") changes what is inside the array. The variable foods still points to the same array, so const has nothing to complain about.foods = ["cendol"] tries to reassign the variable so it points to a different array. That is exactly what const forbids.