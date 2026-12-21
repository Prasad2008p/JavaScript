const cart = [
  { name: "notebook", price: 12 },
  { name: "pen", price: 5 },
  { name: "bag", price: 30 },
  { name: "pencil", price: 8 },
];

function makeSaleCart(cart, discount) {
  const saleCart = [];

  for (const item of cart) {
    let newPrice = item.price - discount;

    if (newPrice < 0) {
      newPrice = 0;
    }

    saleCart.push({
      name: item.name,
      price: newPrice,
    });
  }

  return saleCart;
}

function formatCart(items) {
  if (items.length === 0) {
    return "[]";
  }

  const parts = [];
  for (const item of items) {
    parts.push(`${item.name} ${item.price}`);
  }

  return parts.join(", ");
}

console.log(formatCart(makeSaleCart(cart, 1)));
console.log(formatCart(makeSaleCart(cart, 6)));
console.log(formatCart(makeSaleCart(cart, 0)));
console.log(formatCart(makeSaleCart([], 6)));

console.log(makeSaleCart(cart, 6));
console.log(cart);