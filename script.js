function add(a, b){
    a + b;
}

function subtract(a, b){
    a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b){
    if (b === 0){
        return "you cannot divide by zero";
    }
    return a/b;
}

function operate(operator, a, b){
    let result;

    switch(operator){
        case "+":
            result = add(a, b);
            break;
        case "-":
            result = subtract(a, b);
            break;
        case "*":
            result = multiply(a, b);
            break;
        case "/":
            result = divide(a, b);
            break;
        default:
            return null;
    }

    if(typeof result === "number"){
        return roundResult(result);
    }
    return result;
}

let firstNumber = "";
let currentOperator = null;
let secondNumber = "";
let shouldResetScreen = false;

const display = document.querySelector("#display");
const digitButton = document.querySelectorAll(".digit");
const decimalButton = document.querySelector("#decimal");

function resetScreen(){
    display.textContent = "";
    shouldResetScreen = false;
}

function appendNumber(number){
    if(display.textContent === "0" || shouldResetScreen){
        resetScreen();
    }
    display.textContent += number;
}
function appendDecimal(){
    if(shouldResetScreen) resetScreen();
    if(display.textContent === "") display.textContent = "0";
    if(display.textContent.includes("."))return;
    display.textContent += ".";
}

digitButton.forEach((button) => {
    button.addEventListener("click", () => {
        appendNumber(button.textContent);
    })
})

decimalButton.addEventListener("click", appendDecimal);

const operatorButtons = document.querySelectorAll(".operator");
const equalsButton = document.querySelector("#equals");
const clearButton = document.querySelector("#clear");
const backspaceButton = document.querySelector("#backspace");