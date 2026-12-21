function showShelf(cart, maxPrice) {
  const shelf = document.querySelector("#shelf");
  const title = document.querySelector("#shelf-title");

  if (!shelf || !title) {
    console.log("Missing #shelf or #shelf-title");
    return;
  }

  shelf.innerHTML = "";

  const bargains = cart.filter((item) => Number(item.price) <= maxPrice);

  if (bargains.length === 0) {
    const li = document.createElement("li");
    li.textContent = "No bargains today";
    shelf.appendChild(li);
    title.textContent = "Bargains (0)";
    console.log("Shelf: No bargains today | Heading: Bargains (0)");
    return;
  }

  const lines = [];
  for (const item of bargains) {
    const text = `${item.name} RM${item.price}`;
    const li = document.createElement("li");
    li.textContent = text;
    shelf.appendChild(li);
    lines.push(text);
  }

  const heading = `Bargains (${bargains.length})`;
  title.textContent = heading;
  console.log(`Shelf: ${lines.join(", ")} | Heading: ${heading}`);
}

// Run the required calls in order and check cart afterwards
showShelf(cart, 10);
showShelf(cart, 12);
showShelf(cart, 4);
showShelf([], 10);
showShelf(cart, 30);
console.log("cart:", cart);