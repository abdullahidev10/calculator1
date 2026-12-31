const display = document.getElementById("display");

let firstNumber = null;
let operator = null;
let startNewNumber = true;

const buttons = document.querySelectorAll(".buttons button");

buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        const value = button.dataset.value;
        const action = button.dataset.action;

        if (action === "clear") {
            display.value = "0";
            firstNumber = null;
            operator = null;
            startNewNumber = true;
            return;
        }

        if (action === "delete") {
            if (!startNewNumber) {
                display.value = display.value.slice(0, -1) || "0";
            }
            return;
        }

        if (action === "calculate") {
            if (operator === null) return;

            const secondNumber = Number(display.value);
            let result;

            switch (operator) {
                case "+":
                    result = firstNumber + secondNumber;
                    break;

                case "-":
                    result = firstNumber - secondNumber;
                    break;

                case "*":
                    result = firstNumber * secondNumber;
                    break;

                case "/":
                    result = secondNumber === 0
                        ? "Error"
                        : firstNumber / secondNumber;
                    break;
            }

            display.value = Number.isFinite(result)
                ? String(Number(result.toFixed(8)))
                : result;

            firstNumber = null;
            operator = null;
            startNewNumber = true;
            return;
        }

        if (value === "+" || value === "-" ||
            value === "*" || value === "/") {

            firstNumber = Number(display.value);
            operator = value;
            startNewNumber = true;
            return;
        }

        if (value !== undefined) {

            if (startNewNumber) {
                display.value = value === "." ? "0." : value;
                startNewNumber = false;
            } else if (value === "." &&
                       display.value.includes(".")) {
                return;
            } else {
                display.value += value;
            }
        }

    });

});