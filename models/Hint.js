const mongoose = require('mongoose');

const HintSchema = new mongoose.Schema({
  text: { type: String, required: true },
  // Add additional hint-related fields here
});

module.exports = mongoose.model('Hint', HintSchema);