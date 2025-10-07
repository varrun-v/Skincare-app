// backend/index.js
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;
const fs = require('fs');
const axios = require('axios');

app.use(cors());
app.use(express.json());

// Load rules from JSON file
const rules = JSON.parse(fs.readFileSync('../data/rules.json', 'utf-8'));

const path = '../data/rules.json';

app.post('/api/addrule', (req, res) => {
  const newRule = req.body;
  try {
    const current = JSON.parse(fs.readFileSync(path, 'utf-8'));
    current.push(newRule);
    fs.writeFileSync(path, JSON.stringify(current, null, 2));
    res.json({ message: 'Rule added successfully!' });
  } catch (err) {
    console.error('Error writing rule:', err);
    res.status(500).json({ error: 'Failed to add rule.' });
  }
});


app.get('/api/weather', async (req, res) => {
  const { lat, lon } = req.query;
  const apiKey = '04278cf264f249b4ad263529252306'; 

  try {
    const response = await axios.get(`http://api.weatherapi.com/v1/current.json`, {
      params: {
        key: apiKey,
        q: `${lat},${lon}`,
        aqi: 'yes'
      }
    });

    const current = response.data.current;

    const weatherData = {
      temperature: current.temp_c,
      humidity: current.humidity,
      uvIndex: current.uv,
      airQuality: current.air_quality.pm2_5,
    };

    res.json(weatherData);
  } catch (err) {
    console.error('Weather fetch failed:', err);
    res.status(500).json({ error: 'Failed to fetch weather data' });
  }
});


// Recommendation engine with category-based suggestions
app.post('/api/recommend', (req, res) => {
  const { skinType, weather } = req.body;
  const { humidity, temperature, uvIndex, airQuality } = weather;

  const matched = {
    cleanser: [],
    moisturizer: [],
    spf: [],
    treatment: []
  };

  rules.forEach(rule => {
    if (rule.skinType && rule.skinType !== skinType) return;

    const conditions = rule.conditions || {};
    let matches = true;

    if (conditions.humidity) {
      if (conditions.humidity.min && humidity < conditions.humidity.min) matches = false;
      if (conditions.humidity.max && humidity > conditions.humidity.max) matches = false;
    }
    if (conditions.temperature) {
      if (conditions.temperature.min && temperature < conditions.temperature.min) matches = false;
      if (conditions.temperature.max && temperature > conditions.temperature.max) matches = false;
    }
    if (conditions.uvIndex) {
      if (conditions.uvIndex.min && uvIndex < conditions.uvIndex.min) matches = false;
      if (conditions.uvIndex.max && uvIndex > conditions.uvIndex.max) matches = false;
    }
    if (conditions.airQuality) {
      if (conditions.airQuality.max && airQuality > conditions.airQuality.max) matches = false;
    }

    if (matches && rule.recommendations) {
      Object.keys(rule.recommendations).forEach(category => {
        if (matched[category]) {
          matched[category].push(...rule.recommendations[category]);
        }
      });
    }
  });

  const empty = Object.values(matched).every(arr => arr.length === 0);

  if (empty) {
    matched.cleanser.push("Use a gentle cleanser suitable for your skin type");
    matched.moisturizer.push("Apply a balanced moisturizer");
    matched.spf.push("Use a broad-spectrum SPF 30+");
  }

  res.json({ recommendation: matched });
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
