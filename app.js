// --- 1. DOM ELEMENTS (Selecting HTML elements) ---
const resultDisplay = document.querySelector(".result");
const buttons = document.querySelectorAll(".btn");

// --- 2. STATE VARIABLES (The memory of the calculator) ---
let currentInputValue = "0"; // What is currently being typed or shown
let previousInputValue = ""; // The first number stored before clicking an operator
let selectedOperator = null; // Stores the operator (+, -, *, /)
let shouldResetScreen = false; // Flag to clear the screen when a new number is typed after an operator

// --- 3. MAIN EVENT LOOP (Listening to all button clicks) ---
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const buttonText = button.innerText;

    // Route the click based on the type of button
    if (button.classList.contains("number")) {
      handleNumber(buttonText);
    } else if (button.classList.contains("orange") && buttonText !== "=") {
      handleOperator(buttonText);
    } else if (button.classList.contains("equal")) {
      handleCalculate();
    } else if (button.classList.contains("clear")) {
      handleClear();
    } else if (button.classList.contains("delete")) {
      handleDelete();
    }

    // Update the visual display after every single action
    updateDisplay();
  });
});

// --- 4. CORE FUNCTIONS (The logic behind the buttons) ---

// Updates the HTML text with our current state
function updateDisplay() {
  resultDisplay.innerText = currentInputValue;
}

// Handles when a number button (0-9) is clicked
function handleNumber(number) {
  // If an operator was just clicked, clear the screen for the second number
  if (shouldResetScreen) {
    currentInputValue = number;
    shouldResetScreen = false;
  } else {
    // Prevent multiple leading zeros (e.g., "000" stays "0")
    if (currentInputValue === "0") {
      currentInputValue = number;
    } else {
      currentInputValue += number; // Append the number as string (e.g., "1" + "2" = "12")
    }
  }
}

// Handles when +, -, *, or / is clicked
function handleOperator(operator) {
  // If the user chain-calculates (e.g., 5 + 3 + 2), calculate the intermediate result first
  if (selectedOperator !== null && !shouldResetScreen) {
    handleCalculate();
  }

  previousInputValue = currentInputValue;
  selectedOperator = operator;
  shouldResetScreen = true; // Next number typed will reset the view
}

// Handles when the Equal (=) button is clicked
function handleCalculate() {
  // Do nothing if no operator was chosen or if we are waiting for the second number
  if (selectedOperator === null || shouldResetScreen) return;

  const prev = parseFloat(previousInputValue);
  const current = parseFloat(currentInputValue);
  let calculationResult = 0;

  // Perform the math based on the stored operator
  switch (selectedOperator) {
    case "+":
      calculationResult = prev + current;
      break;
    case "-":
      calculationResult = prev - current;
      break;
    case "*":
      calculationResult = prev * current;
      break;
    case "/":
      if (current === 0) {
        calculationResult = "Error"; // Prevent division by zero
      } else {
        calculationResult = prev / current;
      }
      break;
    default:
      return;
  }

  // Update state with the result and reset operator tracking
  currentInputValue = calculationResult.toString();
  selectedOperator = null;
  shouldResetScreen = false;
  previousInputValue = "";
}

// Handles the 'C' button (Reset everything)
function handleClear() {
  currentInputValue = "0";
  previousInputValue = "";
  selectedOperator = null;
  shouldResetScreen = false;
}

// Handles the backspace button (🔙)
function handleDelete() {
  if (currentInputValue.length > 1) {
    currentInputValue = currentInputValue.slice(0, -1); // Remove the last character
  } else {
    currentInputValue = "0"; // If it's the last digit, reset to 0
  }
}
