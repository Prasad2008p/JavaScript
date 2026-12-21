function sumArray(numbers) {
  let total = 0;
  for (const num of numbers) {
    if (typeof num === "number") {
      total += num;
    }
  }
  return total;
}

function sumEvenNumbers(numbers) {
  let total = 0;
  for (const num of numbers) {
    if (typeof num === "number" && num % 2 === 0) {
      total += num;
    }
  }
  return total;
}

function concatenateStrings(strings) {
  let result = "";
  for (let i = 0; i < strings.length; i++) {
    if (i > 0) {
      result += " ";
    }
    result += strings[i];
  }
  return result;
}

function countSpecificLetterFrequency(letters, specificLetter) {
  if (typeof specificLetter !== "string") {
    return null;
  }
  let count = 0;
  for (const letter of letters) {
    if (letter === specificLetter) {
      count++;
    }
  }
  return count;
}

console.log(sumArray([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])); // 55
console.log(sumEvenNumbers([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])); // 30
console.log(concatenateStrings(["Hello", "World", "in", "JavaScript"])); // HelloWorldinJavaScript
console.log(
  countSpecificLetterFrequency(["a", "b", "a", "c", "b", "a", "d"], "a"),
); // 3


console.log(sumArray([]));
console.log(sumEvenNumbers([1, 3, 5]));
console.log(concatenateStrings([]));
console.log(countSpecificLetterFrequency(["b", "c"], "a"));


console.log(sumArray([1, "2", 3]));
console.log(sumArray(["a", "b"]));
console.log(sumEvenNumbers([2, "4", 6]));
console.log(sumEvenNumbers([-4, 3, "8"]));
console.log(concatenateStrings(["Hello", "World", "in", "JavaScript"]));
console.log(concatenateStrings(["one"]));
console.log(concatenateStrings([]));
console.log(countSpecificLetterFrequency(["a", "b", "a"], 1));
console.log(countSpecificLetterFrequency([], "a"));