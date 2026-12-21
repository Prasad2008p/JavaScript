const itemInput = document.querySelector("#item");
const addButton = document.querySelector("#add-item");
const clearButton = document.querySelector("#clear-list");
const message = document.querySelector("#message");
const shoppingList = document.querySelector("#shopping-list");

const items = [];

function renderItems() {
  shoppingList.textContent = "";

  items.forEach((item, index) => {
    const li = document.createElement("li");
    li.textContent = `${item} `;

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.textContent = "Remove";
    removeButton.addEventListener("click", () => {
      items.splice(index, 1);
      renderItems();
      message.textContent = `${item} removed.`;
    });

    li.appendChild(removeButton);
    shoppingList.appendChild(li);
  });
}

function addItem() {
  const value = itemInput.value.trim();

  if (value === "") {
    message.textContent = "Enter an item.";
    return;
  }

  const normalized = value.toLowerCase();
  const exists = items.some((item) => item.toLowerCase() === normalized);

  if (exists) {
    message.textContent = `${value} is already on the list.`;
    return;
  }

  items.push(value);
  renderItems();
  itemInput.value = "";
  message.textContent = `${value} added.`;
}

addButton.addEventListener("click", addItem);

itemInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addItem();
  }
});

clearButton.addEventListener("click", () => {
  items.splice(0, items.length);
  renderItems();
  message.textContent = "List cleared.";
});