let num1 = 10;
let num2 = 5;

let operator = "+";

function calculate(a, b, op) {
  if (op === "-") {
    return a - b;
  } else {
    return a + b;
  }
}

console.log(`${num1} ${operator} ${num2} = ${calculate(num1, num2, operator)}`);

operator = "-";
console.log(`${num1} ${operator} ${num2} = ${calculate(num1, num2, operator)}`);

console.log(`${num1} (no operator) ${num2} = ${calculate(num1, num2)}`);