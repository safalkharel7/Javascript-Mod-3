'use strict';

const startBtn = document.getElementById('start');
const resultDisplay = document.getElementById('result');
const calcInput = document.getElementById('calculation');

startBtn.addEventListener('click', () => {
    const input = calcInput.value.trim();
    let result;
    let operator = "";

    // 1. Determine which operator is being used
    if (input.includes('+')) {
        operator = '+';
    } else if (input.includes('-')) {
        operator = '-';
    } else if (input.includes('*')) {
        operator = '*';
    } else if (input.includes('/')) {
        operator = '/';
    } else {
        resultDisplay.textContent = "Please use +, -, *, or /";
        return;
    }

    // 2. Split the string into two parts based on the operator
    // Example: "3+5" becomes ["3", "5"]
    const parts = input.split(operator);

    // Convert the string parts into integers
    const num1 = parseInt(parts[0]);
    const num2 = parseInt(parts[1]);

    // 3. Perform math without using eval()
    if (isNaN(num1) || isNaN(num2)) {
        result = "Invalid input format";
    } else {
        switch (operator) {
            case '+':
                result = num1 + num2;
                break;
            case '-':
                result = num1 - num2;
                break;
            case '*':
                result = num1 * num2;
                break;
            case '/':
                result = num2 !== 0 ? num1 / num2 : "Cannot divide by zero";
                break;
        }
    }

    // 4. Output the result
    resultDisplay.textContent = `Result: ${result}`;
});