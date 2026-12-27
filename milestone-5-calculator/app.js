const firstInput = document.getElementById('a');
const secondInput = document.getElementById('b');
const result = document.getElementById('result');

// Four explicit arithmetic functions.
function add(first, second) {
  return first + second;
}

function subtract(first, second) {
  return first - second;
}

function multiply(first, second) {
  return first * second;
}

function divide(first, second) {
  return first / second;
}

function showMessage(message) {
  result.textContent = message;
}

document.getElementById('operations').addEventListener('click', (event) => {
  const operation = event.target.dataset.op;
  if (!operation) return;

  const firstText = firstInput.value.trim();
  const secondText = secondInput.value.trim();

  // Empty fields must be checked before Number(), because Number('') is 0.
  if (firstText === '' || secondText === '') {
    showMessage('Please enter a number in both fields.');
    return;
  }

  const first = Number(firstText);
  const second = Number(secondText);

  if (!Number.isFinite(first) || !Number.isFinite(second)) {
    showMessage('Please enter valid numbers in both fields.');
    return;
  }

  if (operation === '/' && second === 0) {
    showMessage('Cannot divide by zero. Please enter a non-zero second number.');
    return;
  }

  let answer;

  switch (operation) {
    case '+':
      answer = add(first, second);
      break;
    case '-':
      answer = subtract(first, second);
      break;
    case '*':
      answer = multiply(first, second);
      break;
    case '/':
      answer = divide(first, second);
      break;
    default:
      showMessage('Please choose a valid operation.');
      return;
  }

  showMessage(`Result: ${answer}`);
});
