const express = require('express');
const path = require('path');
const app = express();

const port = 3000;

const relicaApp = process.env.APP_ENV

app.use('/images', express.static(path.join(__dirname, 'images')));

app.use('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
    console.log(`Request served by ${relicaApp}`);
})

app.listen(port, () => {
    console.log(`${relicaApp} is listen on port ${port}`);
})