document.addEventListener('DOMContentLoaded', () => {
    // Поля параметров подключения (общие)
    const idInstanceInput = document.getElementById('idInstance');
    const apiTokenInstanceInput = document.getElementById('apiTokenInstance');

    // Поля для sendMessage
    const phoneSendMessage = document.getElementById('phoneSendMessage');
    const messageText = document.getElementById('messageText');

    // Поля для sendFileByUrl
    const phoneSendFile = document.getElementById('phoneSendFile');
    const urlFile = document.getElementById('urlFile');

    // Кнопки
    const btnGetSettings = document.getElementById('btnGetSettings');
    const btnGetStateInstance = document.getElementById('btnGetStateInstance');
    const btnSendMessage = document.getElementById('btnSendMessage');
    const btnSendFileByUrl = document.getElementById('btnSendFileByUrl');

    // Поле вывода ответа
    const responseOutput = document.getElementById('responseOutput');

    // API URL
    const API_URL = 'https://api.green-api.com';

    // Функция вывода ответа в textarea
    function showResponse(data) {
        responseOutput.value = JSON.stringify(data, null, 2);
    }

    // Функция вывода ошибки
    function showError(method, error) {
        responseOutput.value = `Ошибка при вызове ${method}:\n${error.message || error}`;
    }

    // Универсальная функция запроса
    async function callApi(method, body = null) {
        const idInstance = idInstanceInput.value.trim();
        const apiTokenInstance = apiTokenInstanceInput.value.trim();

        if (!idInstance || !apiTokenInstance) {
            responseOutput.value = 'Ошибка: введите ID Instance и API Token Instance';
            return;
        }

        const url = `${API_URL}/waInstance${idInstance}/${method}/${apiTokenInstance}`;

        const options = {
            method: body ? 'POST' : 'GET',
            headers: { 'Content-Type': 'application/json' },
        };

        if (body) {
            options.body = JSON.stringify(body);
        }

        try {
            const response = await fetch(url, options);
            const data = await response.json();
            showResponse(data);
        } catch (error) {
            showError(method, error);
        }
    }

    // getSettings
    btnGetSettings.addEventListener('click', () => {
        callApi('getSettings');
    });

    // getStateInstance
    btnGetStateInstance.addEventListener('click', () => {
        callApi('getStateInstance');
    });

    // sendMessage
    btnSendMessage.addEventListener('click', () => {
        const chatId = phoneSendMessage.value.trim();
        const message = messageText.value.trim();

        if (!chatId || !message) {
            responseOutput.value = 'Ошибка: введите номер телефона и текст сообщения';
            return;
        }

        callApi('sendMessage', {
            chatId: `${chatId}@c.us`,
            message: message,
        });
    });

    // sendFileByUrl
    btnSendFileByUrl.addEventListener('click', () => {
        const chatId = phoneSendFile.value.trim();
        const urlFileValue = urlFile.value.trim();

        if (!chatId || !urlFileValue) {
            responseOutput.value = 'Ошибка: введите номер телефона и URL файла';
            return;
        }

        // Извлекаем имя файла из URL
        const fileName = urlFileValue.split('/').pop().split('?')[0] || 'file';

        callApi('sendFileByUrl', {
            chatId: `${chatId}@c.us`,
            urlFile: urlFileValue,
            fileName: fileName,
        });
    });
});