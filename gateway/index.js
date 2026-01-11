const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORT = 3000;
const AI_SERVICE_URL = 'http://localhost:8000';

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
    res.json({ status: 'Gateway is running' });
});

app.post('/api/generate', async (req, res) => {
    try {
        const { topic, keywords } = req.body;

        if (!topic) {
            return res.status(400).json({ error: 'Topic is required' });
        }

        console.log(`Forwarding request for topic: ${topic}`);

        // Forward to Python Service
        const response = await axios.post(`${AI_SERVICE_URL}/generate`, {
            topic,
            keywords: keywords || []
        });

        res.json(response.data);
    } catch (error) {
        console.error('Error calling AI Service:', error.message);
        if (error.code === 'ECONNREFUSED') {
            return res.status(503).json({
                error: 'AI Service is unavailable. Please make sure the Python service is running on port 8000.'
            });
        }
        res.status(500).json({ error: 'Failed to generate content' });
    }
});

app.listen(PORT, () => {
    console.log(`Gateway running on http://localhost:${PORT}`);
});
