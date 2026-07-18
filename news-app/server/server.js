const express = require('express');
const axios = require('axios');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());

const PORT = process.env.PORT || 5000;
const API_KEY = process.env.NEWS_API_KEY;

// Endpoint to get news (local & international)
app.get('/api/news', async (req, res) => {
    try {
        const { country = 'us', category = 'general', q = '' } = req.query;
        
        let url = `https://newsapi.org/v2/top-headlines?apiKey=${API_KEY}&country=${country}&category=${category}`;
        
        if (q) {
            url += `&q=${q}`;
        }

        const response = await axios.get(url);
        res.json(response.data);
    } catch (error) {
        console.error("Error fetching news:", error.message);
        res.status(500).json({ error: 'Failed to fetch news' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});