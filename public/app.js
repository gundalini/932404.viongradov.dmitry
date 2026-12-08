
const btn = document.getElementById('getWeatherBtn');
if (btn) {
    btn.addEventListener('click', async () => {
        const city = document.getElementById('citySelect').value;
        const units = document.getElementById('unitsSelect').value;
        const resultDiv = document.getElementById('result');

        try {
            const response = await fetch(`/api/weather/${city}?units=${units}`);
            const data = await response.json();

            if (!response.ok) {
                resultDiv.innerHTML = `<span class="error">Ошибка ${response.status}: ${data.error}</span>`;
                return;
            }

            resultDiv.innerHTML = `
                <strong>Город:</strong> ${data.city}<br>
                <strong>Температура:</strong> ${data.temp}°${data.units}<br>
                <strong>Состояние:</strong> ${data.condition}
            `;
        } catch (err) {
            resultDiv.innerHTML = `<span class="error">Нет соединения с сервером (офлайн-режим)</span>`;
        }
    });
}

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then((reg) => console.log('Service Worker зарегистрирован! Область:', reg.scope))
            .catch((err) => console.error('Ошибка регистрации Service Worker:', err));
    });
}