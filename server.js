require('dotenv').config();
const app = require('./app');
const connectDB = require('./db');

const PORT = 5000;
connectDB().then(() => {
    app.listen(PORT, '0.0.0.0', () => console.log(`Listening on ${PORT}`));
});