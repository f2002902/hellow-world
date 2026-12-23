const express = require('express');
const app = express();
const PORT = process.env.PORT || 8080;

app.get('/', (req, res) => {
  res.send('<h1>Good Afternoon from Docker on AWS!</h1>');
});

app.listen(PORT, () => console.log(`Running on port ${PORT}`));