const express = require('express');

const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send(`
    <html>
      <head>
        <title>Docker Lab 5</title>
      </head>
      <body style="font-family: Arial; text-align: center; margin-top: 100px;">
        <h1>Hello from Node.js inside Docker!</h1>
        <p>Lab 5 - Custom Docker Image</p>
        <p>My application is running successfully.</p>
      </body>
    </html>
  `);
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Node.js application running on port ${PORT}`);
});
