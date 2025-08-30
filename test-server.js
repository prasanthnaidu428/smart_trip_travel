const express = require('express');
const app = express();
const PORT = 3001; // Using a different port to avoid conflicts

app.get('/', (req, res) => {
  res.send('Test server is running!');
});

app.listen(PORT, () => {
  console.log(`[INFO] Test server is listening on http://localhost:${PORT}`);
});

console.log('[DEBUG] End of test-server.js script.');
