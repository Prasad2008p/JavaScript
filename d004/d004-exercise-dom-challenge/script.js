// Inspect index.html, then write the selections and DOM changes from README.md.
// Use the browser checkpoints to verify your work as you go.
// 1. Find #heading, log it, and change its text
const heading = document.querySelector("#heading");
console.log(heading);
heading.textContent = "DOM Manipulation Challenge";

// 2. Find #description, log it, and change its text
const description = document.querySelector("#description");
console.log(description);
description.textContent = "Use JavaScript to modify this webpage";

// 3. Find #box, log it, and turn it blue using the class from style.css
const box = document.querySelector("#box");
console.log(box);
box.classList.add("blue");

// 4–5. Create a button, set its text and type attribute
const button = document.createElement("button");
button.textContent = "Click Me";
button.setAttribute("type", "button");

// 6. Find #container, log it, and append the button
const container = document.querySelector("#container");
console.log(container);
container.append(button);

// 7. Find #removable-note, log it, and remove it from the page
const removableNote = document.querySelector("#removable-note");
console.log(removableNote);
removableNote.remove();

function addButton(label) {
  const container = document.querySelector("#container");

  if (label !== "" && container) {
    const btn = document.createElement("button");
    btn.textContent = label;
    btn.setAttribute("type", "button");
    container.append(btn);
  }

  return container ? container.querySelectorAll("button").length : 0;
}

function removeById(id) {
  const el = document.getElementById(id);

  if (!el) {
    return false;
  }

  el.remove();
  return true;
}

console.log(addButton("Save"));
console.log(addButton(""));
console.log(addButton("Cancel"));
console.log(removeById("box"));
console.log(removeById("box"));
console.log(removeById("removable-note"));
console.log(removeById("heading"));