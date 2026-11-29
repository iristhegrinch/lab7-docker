
const express = require('express');

const app = express();

const PORT = 3000;

app.get('/', (req, res) => {
  res.send(`
    <html>
      <head>
        <title>Shop Easy App - Lab 7</title>
      </head>
      <body style="font-family: Arial; text-align: center; margin-top: 100px;">
        <h1>Welcome to Shop Easy App!</h1>
        <p>Docker Lab 7 Successful.</p>
        <p>Version 2 - Updated Release</p>
      </body>
    </html>
  `);
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Shop Easy App running on port ${PORT}`);
});
