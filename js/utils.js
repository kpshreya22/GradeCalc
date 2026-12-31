
/*
  GradeCalc - Utility Functions
  Common helper functions used throughout the project.
*/

// Format numbers to two decimal places
export function formatNumber(number) {
    return Number(number).toFixed(2);
}

// Format credits
export function formatCredits(credits) {
    return `${credits} ${credits === 1 ? "credit" : "credits"}`;
}

// Generate a unique ID
export function generateId() {
    return "grade-" + Date.now() + "-" +
        Math.floor(Math.random() * 10000);
}

// Get an HTML element using its ID
export function getElement(id) {
    return document.getElementById(id);
}

// Check whether a value is a valid number
export function isValidNumber(value) {
    return value !== "" &&
        Number.isFinite(Number(value));
}

// Round a number to two decimal places
export function roundToTwo(number) {
    return Math.round((number + Number.EPSILON) * 100) / 100;
}

// Get the current date in readable format
export function getCurrentDate() {
    return new Date().toLocaleDateString("en-IN");
}

// Display a message using a callback
export function runAfterDelay(callback, delay = 500) {
    setTimeout(() => {
        callback();
    }, delay);
}

// Create a safe text element
export function setText(element, value) {
    if (element) {
        element.textContent = String(value);
    }
}
