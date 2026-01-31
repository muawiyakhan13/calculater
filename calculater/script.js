const display = document.getElementById("display");

// Append value to the display
function appendValue(value) {
  const current = display.innerText;
  const lastChar = current.slice(-1);
  const operators = ["+", "-", "*", "/", "%"];

  // Prevent multiple operators in a row
  if (operators.includes(value)) {
    if (operators.includes(lastChar)) {
      display.innerText = current.slice(0, -1) + value;
      return;
    }
  }

  // Prevent multiple decimals in one number
  if (value === ".") {
    const parts = current.split(/[\+\-\*\/%]/);
    const lastNumber = parts[parts.length - 1];
    if (lastNumber.includes(".")) return;
  }

  // Replace initial zero
  if (current === "0" && value !== ".") {
    display.innerText = value;
  } else {
    display.innerText += value;
  }
}

// Clear the display
function clearDisplay() {
  display.innerText = "0";
}

// Delete last character
function deleteLast() {
  display.innerText = display.innerText.slice(0, -1) || "0";
}

// Calculate the expression
function calculate() {
  try {
    let expression = display.innerText;

    // Replace % with /100
    expression = expression.replace(/%/g, "/100");

    display.innerText = eval(expression);
  } catch {
    display.innerText = "Error";
  }
}

// Keyboard support
document.addEventListener("keydown", (event) => {
  const key = event.key;

  if (!isNaN(key) || key === ".") {
    appendValue(key);
  } else if (["+", "-", "*", "/", "%"].includes(key)) {
    appendValue(key);
  } else if (key === "Enter") {
    event.preventDefault();
    calculate();
  } else if (key === "Backspace") {
    deleteLast();
  } else if (key.toLowerCase() === "c") {
    clearDisplay();
  }
});
