const passwordField = document.getElementById('password');
const copyBtn = document.getElementById('copyBtn');
const generateBtn = document.getElementById('generateBtn');
const lengthSlider = document.getElementById('lengthSlider');
const lengthValue = document.getElementById('lengthValue');
const currentLength = document.getElementById('currentLength');
const notification = document.getElementById('notification');

const uppercase = document.getElementById('uppercase');
const lowercase = document.getElementById('lowercase');
const numbers = document.getElementById('numbers');
const symbols = document.getElementById('symbols');

const charSets = {
    uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lowercase: 'abcdefghijklmnopqrstuvwxyz',
    numbers: '0123456789',
    symbols: '!@#$%^&*'
};

function updateLengthDisplay() {
    const length = lengthSlider.value;
    lengthValue.textContent = length;
    currentLength.textContent = length;
}

function generatePassword() {
    let availableChars = '';
    
    if (uppercase.checked) availableChars += charSets.uppercase;
    if (lowercase.checked) availableChars += charSets.lowercase;
    if (numbers.checked) availableChars += charSets.numbers;
    if (symbols.checked) availableChars += charSets.symbols;
    
    if (availableChars === '') {
        availableChars = charSets.uppercase + charSets.lowercase + charSets.numbers + charSets.symbols;
        uppercase.checked = true;
        lowercase.checked = true;
        numbers.checked = true;
        symbols.checked = true;
    }
    
    const length = parseInt(lengthSlider.value);
    let password = '';
    
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * availableChars.length);
        password += availableChars[randomIndex];
    }
    
    return password;
}

function displayNewPassword() {
    const newPassword = generatePassword();
    passwordField.textContent = newPassword;
    resetCopyButton();
}

function resetCopyButton() {
    copyBtn.textContent = '📋 Kopiuj hasło';
    copyBtn.style.backgroundColor = '';
    copyBtn.style.color = 'white';
}

async function copyPasswordToClipboard() {
    const password = passwordField.textContent;
    
    if (!password || password === 'Kliknij "Generuj Hasło"') {
        showNotification('Najpierw wygeneruj hasło!', 'error');
        return;
    }
    
    try {
        await navigator.clipboard.writeText(password);
        
        showNotification('Hasło skopiowane!');
        
        copyBtn.textContent = '✅ Skopiowano!';
        copyBtn.style.backgroundColor = '#27ae60';
        
        setTimeout(resetCopyButton, 2000);
        
    } catch (error) {
        console.error('Błąd kopiowania:', error);
        showNotification('Błąd kopiowania!', 'error');
        
        copyBtn.textContent = '❌ Błąd!';
        copyBtn.style.backgroundColor = '#e74c3c';
        
        setTimeout(resetCopyButton, 2000);
    }
}

function showNotification(message, type = 'success') {
    notification.textContent = message;
    
    if (type === 'error') {
        notification.style.backgroundColor = '#e74c3c';
    } else {
        notification.style.backgroundColor = '#27ae60';
    }
    
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// TYLKO aktualizacja wyświetlanej wartości, NIE generowanie
lengthSlider.addEventListener('input', updateLengthDisplay);

// Checkboxy NIE generują automatycznie
[uppercase, lowercase, numbers, symbols].forEach(checkbox => {
    checkbox.addEventListener('change', () => {
        // Tylko reset przycisku kopiowania
        resetCopyButton();
    });
});

// TYLKO przycisk generuje hasło
generateBtn.addEventListener('click', displayNewPassword);

copyBtn.addEventListener('click', copyPasswordToClipboard);

document.addEventListener('keydown', function(event) {
    if ((event.ctrlKey || event.metaKey) && event.key === 'g') {
        event.preventDefault();
        generateBtn.click();
    }
    
    if ((event.ctrlKey || event.metaKey) && event.key === 'c') {
        if (document.activeElement === passwordField) return;
        
        event.preventDefault();
        copyBtn.click();
    }
});

function initializeApp() {
    updateLengthDisplay();
    displayNewPassword();
}

window.addEventListener('DOMContentLoaded', initializeApp);
