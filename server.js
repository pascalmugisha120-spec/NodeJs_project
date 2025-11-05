const express = require('express');
const bodyParser = require('body-parser');
const bookRoutes = require('./routes/book_routes');

const app = express();
app.use(bodyParser.json());
app.use('/book', bookRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
