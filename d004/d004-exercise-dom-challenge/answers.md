# DOM manipulation challenge: my answers

## 1. After Part 1, what does the Console show for the elements that you logged? What does the Elements panel show inside `<div id="container">`?

=The Console logs the DOM element references (reflecting the updated elements when expanded in DevTools, including the detached #removable-note), while the Elements panel inside <div id="container"> shows #box (with the blue class) and <button type="button">Click Me</button> without #removable-note.

## 2. What was the output of the seven calls in "Extra rules"? What does the page show after them?

2
2
3
true
false
false
true

## 3. A classmate wants to turn the box blue. The CSS has the rule `#box.is-blue { background: blue; }`. The box stays red, and the Console shows no error. Why? What do they change?

```js
const box = document.querySelector("#box");
box.classList.add(".is-blue");
```
=classList.add(".is-blue") adds a literal class named .is-blue instead of is-blue because it expects a class name rather than a selector, so they should change it to box.classList.add("is-blue");.

## 4. A classmate wants to remove the note `<p id="removable-note">`. What happens when this code runs? Why? What do they change?

```js
const notes = document.querySelectorAll("#removable-note");
notes.remove();
```
=It throws a TypeError because querySelectorAll returns a NodeList (which has no .remove() method), so they should change it to document.querySelector("#removable-note")?.remove(); or loop with notes.forEach((note) => note.remove());.

## 5. A classmate writes this code to change the heading `<h1 id="heading">`. What does the Console show? Why? What do they change?

```js
const heading = document.querySelector("heading");
heading.textContent = "DOM Manipulation Challenge";
```
=The Console shows a TypeError because document.querySelector("heading") looks for a <heading> tag instead of an ID and returns null, so they should change it to document.querySelector("#heading");.
