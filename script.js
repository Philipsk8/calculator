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
        return "nice try";
    }
    return a / b;
}

function roundResult(number) {
    return Math.round(number * 10000) / 10000;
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

const previousDisplay = document.querySelector("#previous-operand");
const display = document.querySelector("#current-operand");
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

function setOperation(operator){

    const symbolMap = { "/": "÷", "*": "×", "-": "-", "+": "+" };
    previousDisplay.textContent = `${firstNumber} ${symbolMap[operator]}`;

    if(currentOperator !== null && shouldResetScreen){
        currentOperator = operator;
        return;
    }

    if(currentOperator !== null){
        evaluate();
    }

    firstNumber = display.textContent;
    currentOperator = operator;
    shouldResetScreen = true;
}
function evaluate(){

    const symbolMap = { "/": "÷", "*": "×", "-": "-", "+": "+" };
    previousDisplay.textContent = `${firstNumber} ${symbolMap[currentOperator]} ${secondNumber} =`;

    if(currentOperator === null || shouldResetScreen) return;
    secondNumber = display.textContent;
    const result = operate(
        currentOperator,
        Number(firstNumber),
        Number(secondNumber)
    );

    display.textContent = result;
    currentOperator = null;
    shouldResetScreen = true;
}

function clear(){

    previousDisplay.textContent = "";
    display.textContent = "0"
    display.textContent = "0";
    firstNumber = "";
    secondNumber = "";
    currentOperator = null;
    shouldResetScreen = false;
}

function deleteNumber(){
    if(shouldResetScreen || display.textContent === "nice try"){
        clear();
        return;
    }

    display.textContent = display.textContent.slice(0, -1);
    if(display.textContent === ""){
        display.textContent = "0";
    }
}

operatorButtons.forEach((button) => {
    button.addEventListener("click", () => {
      setOperation(button.dataset.operator);
    });
  });

equalsButton.addEventListener("click", evaluate);
clearButton.addEventListener("click", clear);
backspaceButton.addEventListener("click", deleteNumber);

