function determineGrade(score) {
  if (!Number.isFinite(score) || score < 0 || score > 100) {
    return null;
  }

  let grade;
  if (score >= 95) {
    grade = "A+";
  } else if (score >= 90) {
    grade = "A";
  } else if (score >= 80) {
    grade = "B";
  } else if (score >= 70) {
    grade = "C";
  } else if (score >= 60) {
    grade = "D";
  } else {
    grade = "F";
  }

  return `Score ${score}: ${grade}`;
}

const testScores = [95, 90, 89.5, 89, 80, 79, 70, 69, 60, 59, -1, 101, "eighty"];

for (const score of testScores) {
  console.log(determineGrade(score));
}



console.log(determineGrade(95));
console.log(determineGrade(94.5));
console.log(determineGrade(89.5));
console.log(determineGrade(59.5));
console.log(determineGrade(100.5));
console.log(determineGrade("85"));
