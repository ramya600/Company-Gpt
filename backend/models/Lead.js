const mongoose =
  require('mongoose');

const leadSchema =
  new mongoose.Schema({

    name: {
      type: String
    },

    company: {
      type: String
    },

    email: {
      type: String,
      unique: true,
      sparse: true
    },

    phone: {
      type: String
    },

    requirement: {
      type: String
    },

    priority: {
      type: String
    },

    hubspotContactId: {
      type: String,
      default: ''
    }

  }, {

    timestamps: true

  });

module.exports =
  mongoose.model(
    'Lead',
    leadSchema
  );