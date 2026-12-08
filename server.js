const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

const weatherData = {
    moscow: { city: "Moscow", tempC: 23, condition: "clear" },
    london: { city: "London", tempC: 15, condition: "rain" },
    tokyo: { city: "Tokyo", tempC: 26, condition: "sunny" },
    berlin: { city: "Berlin", tempC: 18, condition: "cloudy" },
    paris: { city: "Paris", tempC: 20, condition: "partly cloudy" }
};

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'about.html'));
});

app.get('/api/weather/:city', (req, res) => {
    const cityKey = req.params.city.toLowerCase();
    const record = weatherData[cityKey];

    if (!record) {
        return res.status(404).json({ error: "City not found" });
    }

    const unitsQuery = req.query.units || 'metric';
    let temp = record.tempC;
    let unitLabel = 'C';

    if (unitsQuery === 'imperial') {
        temp = Math.round((record.tempC * 9) / 5 + 32);
        unitLabel = 'F';
    }

    res.json({
        city: record.city,
        temp: temp,
        units: unitLabel,
        condition: record.condition
    });
});

app.listen(PORT, () => {
    console.log(`Сервер запущен на http://localhost:${PORT}`);
});