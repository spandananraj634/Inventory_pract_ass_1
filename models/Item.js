// Import mongoose
const mongoose = require('mongoose');

// Define schema for an item
const itemSchema = new mongoose.Schema({
  name: String,       // Item name
  price: Number,      // Item price
  quantity: Number    // How many items available
});

// Create model from schema
const Item = mongoose.model('Item', itemSchema);

// Export model so we can use in routes
module.exports = Item;
