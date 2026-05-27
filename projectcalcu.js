let input = document.getElementById("input");
let buttons = document.querySelectorAll("button");

let string = "";
let arr = Array.from(buttons);

// Button click events
arr.forEach(button => {
  button.addEventListener('click', (e) => {
    handleInput(e.target.innerHTML);
  });
});

// Keyboard events
document.addEventListener('keydown', (event) => {
  let key = event.key;

  // Allow digits, operators, and parentheses
  if ((key >= '0' && key <= '9') || "+-*/.%()".includes(key)) {
    string += key;
    input.value = string;
  }
  // Enter key → Evaluate
  else if (key === "Enter" || key === "=") {
    try {
      string = eval(string);
      input.value = string;
    } catch {
      input.value = "Error";
      string = "";
    }
  }
  // Backspace key → Delete last character
  else if (key === "Backspace") {
    string = string.substring(0, string.length - 1);
    input.value = string;
  }
  // Escape key → Clear all (AC)
  else if (key === "Escape") {
    string = "";
    input.value = string;
  }
});

// Function to handle both button & key input
function handleInput(value) {
  if (value == '=') {
    try {
      string = eval(string);
      input.value = string;
    } catch {
      input.value = "Error";
      string = "";
    }
  } else if (value == 'AC') {
    string = "";
    input.value = string;
  } else if (value == 'X') {
    string = string.substring(0, string.length - 1);
    input.value = string;
  } else {
    string += value;
    input.value = string;
  }
}

