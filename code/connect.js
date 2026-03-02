const mongoose = require("mongoose");

async function connectToMongoDB(url) {
  mongoose.connect(url).then(
    () => {
      console.log('Connected to MongoDB');
    }).catch((err) => {
      console.error('Error connecting to MongoDB:', err);
    });
} 

module.exports = {
  connectToMongoDB,
};