const mongoose = require('mongoose');

const sopSchema = new mongoose.Schema({

  title: {
    type: String,
    required: true
  },

  category: {
    type: String,
    required: true
  },

  extractedText: {
    type: String,
    required: true
  },

  reviewDate: {
    type: String
  }

}, {
  timestamps: true
});

module.exports =
  mongoose.model(
    'Sop',
    sopSchema
  );