const express = require('express');
const router = express.Router();

const { 
  getAllContacts,
  createContact,
  getContactById,
  updateContact,
  deleteContact
} = require('../controllers/contactController');

// CORRECT : Utilisez '/' car le préfixe '/api/contacts' est déjà géré par server.js
router.get('/', getAllContacts); // URL finale : /api/contacts

// Route pour créer un nouveau contact
router.post('/', createContact); // URL finale : /api/contacts

// Route pour récupérer un contact par son ID
router.get('/:id', getContactById); // URL finale : /api/contacts/:id

// Route pour mettre à jour un contact
router.put('/:id', updateContact);

// Route pour supprimer un contact
router.delete('/:id', deleteContact);

module.exports = router;