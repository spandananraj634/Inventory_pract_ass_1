// Import express and mongoose
const express = require('express');
const mongoose = require('mongoose');
const app = express();

// Middleware to read JSON body
app.use(express.json());

// Import routes
const itemsRouter = require('./routes/items');
app.use('/api/items', itemsRouter);

// Connect to MongoDB (change URL if needed)
mongoose.connect('mongodb://127.0.0.1:27017/inventory', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.log('Error: ', err));

// Start server
app.listen(3000, () => {
  console.log('Server running on port 3000');
});
