const submitButton = document.querySelector("#submit-answer");
const result = document.querySelector("#result");

let tries = 0;
let quizOver = false;

function checkAnswer(selectedValue) {
  if (selectedValue === "D") {
    return "Correct!";
  }
  return "Incorrect.";
}

submitButton.addEventListener("click", () => {
  if (quizOver) {
    result.textContent = "The quiz is over.";
    return;
  }

  const chosenAnswer = document.querySelector('input[name="answer"]:checked');

  if (!chosenAnswer) {
    result.textContent = "Select an answer.";
    return;
  }

  tries += 1;
  const message = checkAnswer(chosenAnswer.value);
  result.textContent = `${message} Tries: ${tries}`;

  if (message === "Correct!") {
    quizOver = true;
  }
});