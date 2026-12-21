let cart = [
  { name: "notebook", price: 10 },
  { name: "pen", price: 3 },
  { name: "bag", price: 25 },
  { name: "pencil", price: 2 },
];

let lastRemoved = null; // { item, index } | null

const cartListEl = document.getElementById("cart-list");
const messageEl = document.getElementById("message");
const itemNameEl = document.getElementById("item-name");
const itemPriceEl = document.getElementById("item-price");
const addItemBtn = document.getElementById("add-item");
const undoBtn = document.getElementById("undo");
const checkoutBtn = document.getElementById("checkout");

function setMessage(text) {
  messageEl.textContent = text;
}

function renderCart() {
  cartListEl.innerHTML = "";

  cart.forEach((item, index) => {
    const li = document.createElement("li");
    if (item.price <= 5) {
      li.classList.add("bargain");
    }

    const label = document.createElement("span");
    label.textContent = `${item.name} (RM ${item.price}) `;

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.textContent = "Remove";
    removeBtn.addEventListener("click", () => removeItem(index));

    li.append(label, removeBtn);
    cartListEl.appendChild(li);
  });
}

function removeItem(index) {
  if (index < 0 || index >= cart.length) return;

  const [removed] = cart.splice(index, 1);
  lastRemoved = { item: removed, index };
  setMessage("");
  renderCart();
}

function addItem() {
  const name = itemNameEl.value.trim();
  const price = Number(itemPriceEl.value);

  if (!name || Number.isNaN(price)) {
    setMessage("Please enter a valid item name and price.");
    return;
  }

  // Does not overwrite lastRemoved
  cart.push({ name, price });
  itemNameEl.value = "";
  itemPriceEl.value = "";
  setMessage("");
  renderCart();
}

function undoRemove() {
  if (!lastRemoved) {
    setMessage("Nothing to undo.");
    return;
  }

  const { item, index } = lastRemoved;
  const safeIndex = Math.min(Math.max(index, 0), cart.length);
  cart.splice(safeIndex, 0, item);
  lastRemoved = null;

  renderCart();
  setMessage(`${item.name} is back.`);
}

function checkout() {
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  setMessage(`Checked out ${cart.length} item(s) for RM ${total}.`);
}

addItemBtn.addEventListener("click", addItem);
undoBtn.addEventListener("click", undoRemove);
checkoutBtn.addEventListener("click", checkout);

renderCart();