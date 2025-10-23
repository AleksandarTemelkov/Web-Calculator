let display = document.getElementById('display');
let currentInput = '0';
let shouldResetDisplay = false;

function updateDisplay() {
    display.value = currentInput;
}

function appendToDisplay(value) {
    if (currentInput === '0' || shouldResetDisplay) {
        currentInput = value;
        shouldResetDisplay = false;
    } else {
        currentInput += value;
    }
    updateDisplay();
}

function clearDisplay() {
    currentInput = '0';
    updateDisplay();
}

function deleteLast() {
    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = '0';
    }   
    updateDisplay();
}

function calculate() {
    try {
        // Replace × with * and ÷ with / for evaluation
        let expression = currentInput.replace(/×/g, '*').replace(/÷/g, '/');
        
        // Validate expression
        if (!/^[0-9+\-*/%.() ]+$/.test(expression)) {
            throw new Error('Invalid expression');
        }
        
        let result = eval(expression);
        
        // Handle division by zero and other errors
        if (!isFinite(result)) {
            throw new Error('Math error');
        }
        
        currentInput = result.toString();
        shouldResetDisplay = true;
        updateDisplay();
    } catch (error) {
        currentInput = 'Error';
        shouldResetDisplay = true;
        updateDisplay();
        
        // Reset after 2 seconds
        setTimeout(() => {
            clearDisplay();
        }, 2000);
    }
}

// Keyboard support
document.addEventListener('keydown', function(event) {
    let key = event.key;
    
    if (key >= '0' && key <= '9') {
        appendToDisplay(key);
    } else if (key === '.') {
        appendToDisplay('.');
    } else if (key === '+' || key === '-' || key === '*' || key === '/' || key === '%') {
        if (key === '*') key = '×';
        else if (key === '/') key = '÷'
        appendToDisplay(key);
    } else if (key === 'Enter' || key === '=') {
        calculate();
    } else if (key === 'Escape' || key === 'c' || key === 'C') {
        clearDisplay();
    } else if (key === 'Backspace') {
        deleteLast();
    }
});

// Initialize display
updateDisplay();