// Initial counter value
let count = 0;

// Get the counter display element
const countDisplay = document.getElementById("count");

// Increase counter
function increase() {
  count++;
  updateDisplay();
}

// Decrease counter
function decrease() {
  count--;
  updateDisplay();
}

// Reset counter
function reset() {
  count = 0;
  updateDisplay();
}

// Update the displayed value
function updateDisplay() {
  countDisplay.textContent = count;
}
