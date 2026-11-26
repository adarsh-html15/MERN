const divide = (dividend, divisor) =>
  new Promise((resolve, reject) => {
    if (typeof dividend !== "number" || !Number.isFinite(dividend)) {
      reject(new TypeError("The dividend must be a finite number."));
      return;
    }

    if (typeof divisor !== "number" || !Number.isFinite(divisor)) {
      reject(new TypeError("The divisor must be a finite number."));
      return;
    }

    if (divisor === 0) {
      reject(new Error("Division by zero is not allowed."));
      return;
    }

    resolve(dividend / divisor);
  });

const examples = [
  [10, 2],
  [10, 0],
  [7, 3],
  [-12, 4],
  [0, 5],
];

const results = document.querySelector("#results");

examples.forEach(([dividend, divisor]) => {
  const item = document.createElement("li");
  item.textContent = `Dividing ${dividend} by ${divisor}...`;
  results.append(item);

  divide(dividend, divisor)
    .then((result) => {
      item.textContent += ` Result: ${result}`;
    })
    .catch((error) => {
      item.textContent += ` Error: ${error.message}`;
    });
});