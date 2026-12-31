const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  phone: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    lowercase: true,
    trim: true,
  },
  businessName: {
    type: String,
    trim: true,
  },
  serviceRequired: {
    type: String,
    trim: true,
  },
  url: {
    type: String,
    trim: true,
  },
  message: {
    type: String,
    trim: true,
  },
  status: {
    type: String,
    enum: ['new', 'read', 'replied', 'resolved'],
    default: 'new',
  },
}, {
  timestamps: true, // Adds createdAt and updatedAt fields
});

const contactModel = mongoose.model("Contact", contactSchema);

module.exports = contactModel;