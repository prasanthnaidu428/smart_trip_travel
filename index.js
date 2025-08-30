const http = require('http');
const fs = require('fs');
const path = require('path');
// --- Config and Initialization ---
const PORT = process.env.PORT || 3000;
const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
    console.error('FATAL ERROR: The GEMINI_API_KEY environment variable is not set.');
    process.exit(1);
}

// --- Itinerary Generation Logic ---
const buildPrompt = (preferences) => {
    const { destination, duration, budget, companion, sustainability } = preferences;
    let prompt = `Create a personalized travel itinerary for a trip to ${destination} for ${duration} days with a ${budget} budget. The user's AI companion is a ${companion}. `;
    if (sustainability) {
        prompt += 'Enable Sustainability Mode: recommend eco-friendly options like local homestays, public transport, and community-run experiences. ';
    }
    prompt += `Provide a detailed, day-by-day plan with specific attractions, activities, and food spots. The tone should reflect the chosen companion. Format the response as a single JSON object with a key "itinerary" which is an array of objects. Each day object must have "day", "title", and "activities" keys. Do not include any text outside this JSON object.`;
    return prompt;
};

// --- Main Server Logic ---
const server = http.createServer(async (req, res) => {
    // Set CORS headers for all responses
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
    }

    // API Route: /generate-itinerary
    if (req.url === '/generate-itinerary' && req.method === 'POST') {
        let body = '';
        req.on('data', chunk => { body += chunk.toString(); });
        req.on('end', async () => {
            try {
                const userPreferences = JSON.parse(body);
                const prompt = buildPrompt(userPreferences);

                const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`;

                const requestBody = {
                    contents: [{
                        parts: [{
                            text: prompt
                        }]
                    }]
                };

                const apiResponse = await fetch(apiUrl, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(requestBody)
                });

                if (!apiResponse.ok) {
                    const errorBody = await apiResponse.text();
                    throw new Error(`API request failed with status ${apiResponse.status}: ${errorBody}`);
                }

                const responseData = await apiResponse.json();
                const itineraryText = responseData.candidates[0].content.parts[0].text;
                const itineraryJson = itineraryText.replace(/```json/g, '').replace(/```/g, '').trim();

                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(itineraryJson);

            } catch (error) {
                console.error('--- ERROR ---', error.message);
                res.writeHead(500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'Failed to generate itinerary.' }));
            }
        });
    } 
    // Static File Serving for Frontend
    else {
        let filePath = path.join(__dirname, '../frontend', req.url === '/' ? 'index.html' : req.url);
        const extname = String(path.extname(filePath)).toLowerCase();
        const mimeTypes = {
            '.html': 'text/html',
            '.js': 'text/javascript',
            '.css': 'text/css',
        };
        const contentType = mimeTypes[extname] || 'application/octet-stream';

        fs.readFile(filePath, (error, content) => {
            if (error) {
                res.writeHead(404, { 'Content-Type': 'text/html' });
                res.end('404: File Not Found');
            } else {
                res.writeHead(200, { 'Content-Type': contentType });
                res.end(content, 'utf-8');
            }
        });
    }
});

// --- Start Server ---
server.listen(PORT, () => {
    console.log(`[SUCCESS] Server is running on http://localhost:${PORT}`);
});
