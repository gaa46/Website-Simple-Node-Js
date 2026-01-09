const express = require('express');
const path = require('path');
const app = express();
const PORT = 8080;

// Serve static files (CSS, Images, etc.) from a 'public' folder
app.use(express.static('public'));

// Route for the home page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});