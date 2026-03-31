// Get the display element
const display = document.getElementById('display');

/**
 * Adds a number or operator to the screen
 */
function appendValue(input) {
    // If there was an error previously, clear it
    if (display.value === "Error") {
        display.value = "";
    }
    display.value += input;
}

/**
 * Clears the whole screen
 */
function clearDisplay() {
    display.value = "";
}

/**
 * Deletes the last character typed
 */
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

/**
 * Evaluates the math expression
 */
function calculate() {
    try {
        // eval() takes a string like "2+2" and returns 4
        let result = eval(display.value);

        // Check for division by zero or invalid numbers
        if (result === Infinity || isNaN(result)) {
            display.value = "Error";
        } else {
            display.value = result;
        }
    } catch (error) {
        // If user enters invalid syntax like "5++5"
        display.value = "Error";
    }
}

/**
 * KEYBOARD SUPPORT
 */
document.addEventListener('keydown', (event) => {
    const key = event.key;

    // Numbers and Operators
    if (/[0-9]/.test(key) || ['+', '-', '*', '/', '.'].includes(key)) {
        appendValue(key);
    } 
    // Enter key for result
    else if (key === 'Enter') {
        event.preventDefault();
        calculate();
    } 
    // Backspace for deleting
    else if (key === 'Backspace') {
        deleteLast();
    } 
    // Escape to clear
    else if (key === 'Escape') {
        clearDisplay();
    }
});