# Quiz application: my answers

## 1. What did the result paragraph show for each test of Part 1?

| Test | Result |
| --- | --- |
| no answer chosen | Select an answer. |
| Earth | Incorrect |
| Venus | Incorrect |
| Mercury | Correct |
| Mars | Incorrect |
| Earth, then Mercury | first:incorrect , then:Correct |

## 2. What did the result paragraph show after each of the six actions in "Extra rules"?

=After each of the six actions in "Extra rules" without reloading, the result paragraph shows: Select an answer. (action 1), Incorrect. Tries: 1 (action 2), Incorrect. Tries: 2 (action 3), Incorrect. Tries: 3 (action 4), Correct! Tries: 4 (action 5), and The quiz is over. (action 6).

## 3. A classmate's Submit listener is below. It works when an answer is chosen. What happens when the user clicks Submit with no answer chosen? Why? What do they change?

```js
submitButton.addEventListener("click", function () {
  const chosen = document.querySelector('input[name="answer"]:checked');
  result.textContent = checkAnswer(chosen.value);
});
```

=When no answer is chosen, the code throws a TypeError (unable to read value of null) and leaves the result paragraph unchanged because querySelector returns null, so they should add an if (!chosen) guard that sets result.textContent = "Select an answer."; and returns early before calling checkAnswer(chosen.value).


## 4. A classmate counts the tries with the code below. The user chooses Earth and clicks Submit, then chooses Venus and clicks Submit. What does the result paragraph show after each click? Why? What do they change?

```js
submitButton.addEventListener("click", function () {
  let tries = 0;
  const chosen = document.querySelector('input[name="answer"]:checked');
  if (chosen === null) {
    result.textContent = "Select an answer.";
    return;
  }
  tries = tries + 1;
  result.textContent = checkAnswer(chosen.value) + " Tries: " + tries;
});
```

=After the first click (Earth), the result paragraph shows Incorrect. Tries: 1, and after the second click (Venus), it still shows Incorrect. Tries: 1 because let tries = 0; is declared inside the click listener and resets to 0 on every click; they should move let tries = 0; outside (above) the click listener so the count persists across clicks.