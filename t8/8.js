'use strict';
const startBtn = document.getElementById('start');
const resultDisplay = document.getElementById('result');

startBtn.addEventListener('click', () => {
    // Get current values and convert them to numbers
    const n1 = parseFloat(document.getElementById('num1').value);
    const n2 = parseFloat(document.getElementById('num2').value);
    const operation = document.getElementById('operation').value;

    let result;
    resultDisplay.style.color = "black";

    // Perform the calculation based on the dropdown selection
    switch (operation) {
        case 'add':
            result = n1 + n2;
            break;
        case 'sub':
            result = n1 - n2;
            break;
        case 'multi':
            result = n1 * n2;
            break;
        case 'div':
            // Check for division by zero
            if (n2 === 0) {
                result = "Error: Cannot divide by zero";
            } else {
                result = n1 / n2;
            }
            break;
        case 'rem':
            result = n1 % n2;
            break;
        default:
            result = "Unknown operation";
    }

    // Display the output
    resultDisplay.innerText = `Result: ${result}`;
});