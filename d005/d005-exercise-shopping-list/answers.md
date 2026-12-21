# Shopping list: my answers

## 1. What did the list and the message show after each of the seven actions in Part 1?

=1.After typing rice with spaces and clicking Add, the list showed rice and the message showed rice added.

2.After typing tea and clicking Add, the list showed rice and tea, and the message showed tea added.

3.After typing only spaces and clicking Add, the list stayed rice and tea, and the message showed Enter an item.

4.After typing tea and clicking Add again, the list showed rice, tea, and tea, and the message showed tea added.

5.After clicking Clear, the list became empty and the message showed List cleared.

6.After clicking Clear again, the list remained empty and the message showed List cleared.

7.After typing milk and clicking Add, the list showed milk and the message showed milk added.

## 2. What did the list and the message show after each of the eight actions in "Extra rules"?

=1. After typing `rice` and pressing Enter, the list showed `rice` with a Remove button, and the message showed `rice added.`
2. After typing `Rice` and clicking Add, the list stayed `rice` with a Remove button, and the message showed `Rice is already on the list.`
3. After typing `tea` and pressing Enter, the list showed `rice` and `tea` (each with a Remove button), and the message showed `tea added.`
4. After typing `eggs` and pressing Enter, the list showed `rice`, `tea`, and `eggs` (each with a Remove button), and the message showed `eggs added.`
5. After clicking Remove on `tea`, the list showed `rice` and `eggs` (each with a Remove button), and the message showed `tea removed.`
6. After clicking Remove on `eggs`, the list showed `rice` with a Remove button, and the message showed `eggs removed.`
7. After typing `TEA` and pressing Enter, the list showed `rice` and `TEA` (each with a Remove button), and the message showed `TEA added.`
8. After clicking Clear, typing `rice`, and pressing Enter, the list showed `rice` with a Remove button, and the message showed `rice added.` (Right after clicking Clear, before adding `rice`, the list was empty and the message showed `List cleared.`)

## 3. A classmate's Clear button is below. The list has `rice` and `tea`. The user clicks Clear, then types `milk` and clicks Add. What does the list show after each action? Why? What do they change?

```js
clearButton.addEventListener("click", function () {
  shoppingList.replaceChildren();
  message.textContent = "List cleared.";
});
```
=After clicking Clear, the list shows empty, and after typing milk and clicking Add, the list shows rice, tea, and milk (with Remove buttons if using the Extra rules) because the listener only clears the DOM with shoppingList.replaceChildren() without emptying the items array, so renderItems() re-renders the old items alongside milk—and they should change the listener to empty items with items.splice(0, items.length) and call renderItems().


## 4. A classmate's `renderItems()` is below. The user adds `rice`, then `tea`, then `milk`. How many lines does the list show after the third Add? Why? What do they change?

```js
function renderItems() {
  items.forEach(function (item) {
    const line = document.createElement("li");
    line.textContent = item;
    shoppingList.append(line);
  });
}
```

=After the third Add, the list shows 6 lines (rice, tea, rice, tea, rice, tea, milk—wait: rice once, rice + tea twice, then rice + tea + milk three times = 6 lines total) because renderItems() does not clear shoppingList before appending, so each render stacks duplicates on top of the existing items—and they should add shoppingList.replaceChildren(); (or shoppingList.textContent = "";) at the start of renderItems().

