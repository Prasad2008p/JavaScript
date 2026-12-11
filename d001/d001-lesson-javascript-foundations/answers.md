# JavaScript foundations: my answers

## 1. After this code, what does each name point to? Explain each line with the wire picture.

In the wire picture, a variable is a wire from a name to a value. `=` moves the wire of a name
to a new value.

```js
let price = 20; -Creates price with a wire pointing to 20.
let oldPrice = price; -Creates oldPrice with a wire pointing to the same value 20 (not wired to price).
price = price - 5; -Evaluates 20 - 5 (15) and moves price's wire to 15. oldPrice still points to 20.
oldPrice = price + 1; -Evaluates 15 + 1 (16) and moves oldPrice's wire to 16. price still points to 15.
```


## 2. What are the two lines of output? Why is `total` not 41?

```js
function getFee(subtotal) {
  if (subtotal < 50) {
    console.log(5);
  } else {
    console.log(0);
  }
}

const total = 36 + getFee(36);
console.log(total); -total is not 41: getFee(36) prints 5 to the console, but has no return statement, so it returns undefined. Adding 36 + undefined evaluates to NaN (Not-a-Number), not 41.
``` 


## 3. The shop changes its rule to "free delivery for more than 50". What do you change in this function? Which of these calls change their result?

The function calculates what a customer pays. `unitPrice` is the price of one item, and
`quantity` is the number of items. Delivery costs RM5, and it is free when the order is RM50 or
more. For a quantity of 0 or less, the function returns `null`.

```js
function calculateOrderTotal(unitPrice, quantity) {
  if (quantity <= 0) {
    return null;
  }

  const subtotal = unitPrice * quantity;

  if (subtotal >= 50) {
    return subtotal;
  }

  return subtotal + 5;
}
```

The calls: `calculateOrderTotal(10, 5)`, subtotal is 50. Previously 50 (free delivery); now 55 (RM5 fee applies because 50 is not greater than 50).
 `calculateOrderTotal(49, 1)`, subtotal is 50. Previously 50 (free delivery); now 55 (RM5 fee applies).
`calculateOrderTotal(51, 1)` Unchanged (54, fee applied both ways).
 `calculateOrderTotal(25, 2)`.Unchanged (51, free delivery both ways).


## 4. A classmate moves the guard below the free-delivery check. For a unit price of 0 or more, does any call now give a wrong result? Give the call, or explain why no such call exists.

This is the original function. It calculates what a customer pays: delivery costs RM5, and it is
free when the order is RM50 or more. The first `if` is the guard: it returns `null` for a quantity
of 0 or less, because that is not an order.

```js
function calculateOrderTotal(unitPrice, quantity) {
  if (quantity <= 0) {
    return null;
  }

  const subtotal = unitPrice * quantity;

  if (subtotal >= 50) {
    return subtotal;
  }

  return subtotal + 5;
}
```

This is the classmate's version:

```js
function calculateOrderTotal(unitPrice, quantity) {
  const subtotal = unitPrice * quantity;

  if (subtotal >= 50) {
    return subtotal;
  }

  if (quantity <= 0) {
    return null;
  }

  return subtotal + 5;
}
```
Ans:If quantity <= 0 and unitPrice >= 0, subtotal = unitPrice * quantity is 0 or negative (less than 50).The if (subtotal >= 50) check is false, so execution reaches if (quantity <= 0) and still returns null.

## 5. What happens when you call `calculateOrderTotal(12, 3)` with this version? How do you fix it?

```js
function calculateOrderTotal(unitPrice, quantity) {
  if (quantity > 0) {
    const subtotal = unitPrice * quantity;
  }

  if (subtotal >= 50) {
    return subtotal;
  }

  return subtotal + 5;
}
```


## 6. The shop changes delivery: below RM30 it costs RM8, from RM30 to RM49 it costs RM5, from RM50 it is free. Write the smallest list of subtotals that tests every boundary, with the delivery fee that you expect for each.


## 7. A classmate puts the member check before the guard. Which call in the table gives a wrong result? What does it return, and why?

In the challenge, you wrote `calculateMemberTotal(unitPrice, quantity, isMember)` with these
rules:

- Members always get free delivery. Other customers pay RM5 for delivery, and it is free
  when the order is RM50 or more.
- For an order of 10 items or more, each item costs RM1 less.
- The limit for free delivery (RM50) applies to the subtotal after that discount.
- A quantity of 0 or less is not an order, also for a member. The function returns `null`.

The guard is the check that returns `null` for a quantity of 0 or less. The member check is the
check that returns the subtotal, with no delivery, when `isMember` is `true`.

| Call | Result |
| --- | --- |
| `calculateMemberTotal(12, 3, false)` | 41 |
| `calculateMemberTotal(12, 3, true)` | 36 |
| `calculateMemberTotal(12, 0, true)` | `null` |
| `calculateMemberTotal(6, 9, false)` | 54 |
| `calculateMemberTotal(6, 10, false)` | 50 |
| `calculateMemberTotal(5, 10, false)` | 45 |
| `calculateMemberTotal(5, 10, true)` | 40 |
