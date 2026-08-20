function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        return "Error";
    }
    return a / b;
}

let firstNumber = "";
let operator = "";
let secondNumber = "";
function operate(operator, a, b) {
if (operator === "+"){
    return add(a, b);
}
else if (operator === "-"){
    return subtract(a, b);
}
else if (operator === "*"){
    return multiply(a, b);
}
else if (operator === "/"){
    return divide(a, b);
}
}

let displayValue = 0;
const display = document.querySelector(".current-operand");
const numberButtons = document.querySelectorAll(".btn-number");
function updateDisplay(){
    display.textContent = displayValue;
}
numberButtons.forEach(button => {
button.addEventListener("click", () => {

    const digits = button.textContent;
    if(displayValue === "0"){
        displayValue = digits;
    }
    else {
        displayValue += digits;
    }
    updateDisplay();
});
});
