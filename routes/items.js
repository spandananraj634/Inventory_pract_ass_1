// Import express and Item model
const express = require('express');
const router = express.Router();
const Item = require('../models/Item');

// -------------------- CREATE ITEM --------------------
router.post('/', async (req, res) => {
  try {
    // Create new item using request body
    const newItem = new Item(req.body);
    // Save to MongoDB
    const savedItem = await newItem.save();
    res.status(201).json(savedItem); // Send back saved item
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// -------------------- GET ALL ITEMS --------------------
router.get('/', async (req, res) => {
  try {
    const items = await Item.find(); // Get all items
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// -------------------- UPDATE ITEM --------------------
router.put('/:id', async (req, res) => {
  try {
    // Find item by id and update
    const updatedItem = await Item.findByIdAndUpdate(
      req.params.id,   // id from URL
      req.body,        // new data
      { new: true }    // return updated data
    );
    res.json(updatedItem);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// -------------------- DELETE ITEM --------------------
router.delete('/:id', async (req, res) => {
  try {
    const deletedItem = await Item.findByIdAndDelete(req.params.id);
    res.json({ message: 'Item deleted successfully', deletedItem });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Export router
module.exports = router;
