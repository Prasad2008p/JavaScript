function temperatureConverter(temperature, unit) {
  if (typeof temperature !== "number" || Number.isNaN(temperature)) {
    return null;
  }

  let result;

  if (unit === "C" || unit === "c") {
    if (temperature < -273.15) {
      return null;
    }
    result = (temperature * 9 / 5) + 32;
  } else if (unit === "F" || unit === "f") {
    if (temperature < -459.67) {
      return null;
    }
    result = (temperature - 32) * 5 / 9;
  } else {
    return null;
  }

  return Math.round(result * 100) / 100;
}

console.log(temperatureConverter(30, "C")); // Expected: 86
console.log(temperatureConverter(90, "F")); // Expected: approximately 32.2222
console.log(temperatureConverter(0, "C")); // Expected: 32
console.log(temperatureConverter(10, "K")); // Expected: null


console.log(temperatureConverter(100, "c"));
console.log(temperatureConverter(-40, "f"));
console.log(temperatureConverter(-273.15, "C"));
console.log(temperatureConverter(-273.16, "C"));
console.log(temperatureConverter(-460, "F"));
console.log(temperatureConverter("30", "C"));
