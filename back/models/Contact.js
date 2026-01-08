const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Le nom est obligatoire.'],
    trim: true // Enlève les espaces inutiles au début et à la fin
  },
  email: {
    type: String,
    required: [true, 'L\'email est obligatoire.'],
    trim: true
  },
  phone: {
    type: String,
    required: [true, 'Le téléphone est obligatoire.'],
    trim: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Contact', contactSchema);

