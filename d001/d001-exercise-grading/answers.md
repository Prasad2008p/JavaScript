# Grading system: my answers

## 1. What was the output of the required tests, before the extra rules?
A
B
B
C
C
D
D
F
null
null
null

## 2. What was the output of the six calls in "Extra rules"?
Score 95: A+
Score 94.5: A
Score 89.5: B
Score 59.5: F
null
null

## 3. A classmate wrote the checks from the lowest grade up. Which grades can this function return? Give one score that gets a wrong grade, and explain why.

```js
function determineGrade(score) {
  if (score >= 60) {
    return "D";
  }
  if (score >= 70) {
    return "C";
  }
  if (score >= 80) {
    return "B";
  }
  if (score >= 90) {
    return "A";
  }
  return "F";
}
```
Ans:Only "D" and "F". ("C", "B", and "A" can never be reached, and null is never returned because invalid inputs are not checked.)A score of 95 returns "D" instead of "A" because first and immediately executes return "D". Since every score of 70, 80, or 90 and above is also greater than or equal to 60, the first condition is always true for any passing score, exiting the function before the higher grade checks ever run. Any score below 60 (as well as invalid inputs like -1 or "eighty") fails all >= checks and falls through to return "F".