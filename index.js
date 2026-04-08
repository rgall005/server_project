const dotenv = require('dotenv').config();
const express = require('express');
const productRoutes = require('./routes/product.route.js');
const connectDB = require('./config/db.js');

const PORT = 3000 || process.env.PORT;
const app = express();

app.use(express.json());
app.use(express.urlencoded({extended: false})); //enables other content types like form data

connectDB();

app.use('/api/products', productRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
