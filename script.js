function extractNumbers(str) {
    const result = [];
    for (let iIndex = 0; iIndex < str.length; iIndex++) {
        const letter = str[iIndex];
        if (letter >= '0' && letter <= '9') {
            result.push(Number(letter));
        }
    }
    return result;
}

function printFibonacciWithDelay(current, next) {
    if (current > 144) {
        return;
    }
    console.log(current);
    setTimeout(function() {
        printFibonacciWithDelay(next, current + next);
    }, 1000);
}

async function fetchTitles() {
    try {
        const response = await fetch('https://fakestoreapi.com/products');
        const data = await response.json();
        for (let x = 0; x < data.length; x++) {
            console.log(data[x].title);
        }
    } catch (error) {
        console.log('ошибка запроса', error);
    }
}

async function requestJson() {
    try {
        const response = await fetch('./hello.json');
        const data = await response.json();
        console.log('json data', data);
    } catch (err) {
        console.log('ошибка json', err);
    }
}

const colorButtons = document.getElementById('color-buttons');
if (colorButtons) {
    colorButtons.addEventListener('click', function(event) {
        if (event.target && event.target.tagName == 'BUTTON') {
            const colorName = event.target.innerText;
            document.body.style.backgroundColor = colorName;
        }
    });
}

const toggleButton = document.getElementById('toggle-block');
const colorBlock = document.getElementById('color-block');
if (toggleButton && colorBlock) {
    toggleButton.addEventListener('click', function() {
        if (colorBlock.style.display == 'none') {
            colorBlock.style.display = 'block';
            toggleButton.innerText = 'Скрыть блок';
        } else {
            colorBlock.style.display = 'none';
            toggleButton.innerText = 'Показать блок';
        }
    });
}

const counterArea = document.getElementById('counter-area');
let countValue = 0;
let counterTimer = setInterval(function() {
    countValue = countValue + 1;
    if (counterArea) {
        counterArea.innerText = countValue;
    }
    if (countValue >= 100) {
        clearInterval(counterTimer);
    }
}, 1);

const jsonButton = document.getElementById('json-request');
if (jsonButton) {
    jsonButton.addEventListener('click', function() {
        requestJson();
    });
}

async function searchUser() {
    const login = document.getElementById('loginInput').value.trim();
    const userCard = document.getElementById('userCard');
    const message = document.getElementById('message');

    userCard.innerHTML = '';
    message.textContent = '';

    if (!login) {
        message.textContent = 'Введите логин';
        return;
    }

    try {
        const response = await fetch('./users.json');
        const users = await response.json();
        const user = users.find(u => u.login === login);

        if (user) {
            userCard.innerHTML = `
                <div style="border: 1px solid #ccc; padding: 10px; margin: 10px 0;">
                    <h3>${user.login}</h3>
                    <p>Роль: ${user.role}</p>
                    <p>Email: ${user.email}</p>
                    ${user.image ? `<img src="${user.image}" alt="${user.login}">` : ''}
                </div>
            `;
        } else {
            message.textContent = 'Пользователь не найден';
        }
    } catch (err) {
        message.textContent = 'Ошибка загрузки данных';
        console.log('ошибка поиска пользователя', err)
    }
}

const checkBtn = document.getElementById('checkBtn');
if (checkBtn) {
    checkBtn.addEventListener('click', searchUser);
}

console.log(extractNumbers('a1fg5hj6'));
printFibonacciWithDelay(1, 1);
fetchTitles();
