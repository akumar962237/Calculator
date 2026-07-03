const expressionDisplay = document.getElementById('expression');
const resultDisplay = document.getElementById('result');
const buttons = document.querySelectorAll('.btn');

let currentExpression = '';

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.dataset.value;

        // C button - clear everything
        if (button.id === 'clear') {
            currentExpression = '';
            expressionDisplay.textContent = '';
            resultDisplay.textContent = '0';
            return;
        }

        // = button - calculate result
        if (button.id === 'equal') {
            if (currentExpression === '') return;
            try {
                const calculated = eval(currentExpression.replace('×', '*'));
                if (!isFinite(calculated)) {
                    resultDisplay.textContent = 'Error';
                } else {
                    resultDisplay.textContent = calculated;
                    expressionDisplay.textContent = currentExpression + '=';
                    currentExpression = String(calculated);
                }
            } catch (e) {
                resultDisplay.textContent = 'Error';
                currentExpression = '';
            }
            return;
        }

        // prevent two operators in a row
        const operators = ['+', '-', '*', '/'];
        const lastChar = currentExpression.slice(-1);
        if (operators.includes(value) && operators.includes(lastChar)) {
            return;
        }

        // prevent multiple decimals in one number
        if (value === '.') {
            const parts = currentExpression.split(/[\+\-\*\/]/);
            const lastPart = parts[parts.length - 1];
            if (lastPart.includes('.')) return;
        }

        // number or operator button
        if (value !== null && value !== undefined) {
            currentExpression += value;
            expressionDisplay.textContent = currentExpression;
            resultDisplay.textContent = currentExpression;
        }
    });
});