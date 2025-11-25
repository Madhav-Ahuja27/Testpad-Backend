require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected for Seeding'));

const categories = ['Electronics', 'Fashion', 'Home', 'Sports'];
const products = [];

for (let i = 1; i <= 100; i++) {
    products.push({
        name: `Premium Product ${i}`,
        description: `This is a high-quality description for product ${i}.`,
        price: Math.floor(Math.random() * 500) + 10, // Price between 10 and 510
        category: categories[Math.floor(Math.random() * categories.length)],
        imageUrl: `https://picsum.photos/id/${i}/300/300` // Placeholder images
    });
}

const seedDB = async () => {
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log('Database Populated!');
    mongoose.connection.close();
};

seedDB();