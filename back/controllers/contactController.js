const Contact = require('../models/Contact');

// @desc Récupérer tous les contacts
// @route GET /api/contacts
const getAllContacts = async (req, res) => {
  try {
    // await met en pause la fonction jusqu'à ce que Contact.find() retourne un résultat
    const contacts = await Contact.find();
    res.status(200).json({
      success: true,
      contacts
    });
  } catch (err) {
    // Si une erreur se produit, elle est capturée ici
    res.status(500).json({ 
      message: "Erreur lors de la récupération des contacts.", 
      error: err.message 
    });
  }
};

// @desc Créer un nouveau contact
// @route POST /api/contacts
const createContact = async (req, res) => {
  // Le bloc try...catch est essentiel pour gérer les erreurs potentielles
  // lors des opérations de base de données (ex: validation échouée).
  try {
    const newContact = new Contact({
      name: req.body.name,
      email: req.body.email,
      phone: req.body.phone
    });

    // await attend que la promesse de .save() soit résolue
    const savedContact = await newContact.save();
    res.status(201).json({
      message: 'Contact créé avec succès !',
      contact: savedContact
    });
  } catch (err) {
    res.status(400).json({ 
      message: "Erreur lors de la création du contact.", 
      error: err.message 
    });
  }
};

// @desc Récupérer un contact par son ID
// @route GET /api/contacts/:id
const getContactById = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);

    // Si le contact n'est pas trouvé, findById retourne null
    if (!contact) {
      return res.status(404).json({ message: "Contact non trouvé." });
    }

    res.status(200).json(contact);
  } catch (err) {
    res.status(500).json({ 
      message: "Erreur serveur.", 
      error: err.message 
    });
  }
};

// @desc Mettre à jour un contact
// @route PUT /api/contacts/:id
const updateContact = async (req, res) => {
  try {
    const updatedContact = await Contact.findByIdAndUpdate(
      req.params.id, // L'ID du contact à mettre à jour
      req.body, // Les nouvelles données du contact
      { new: true, runValidators: true } // Options
    );

    if (!updatedContact) {
      return res.status(404).json({ message: "Contact non trouvé." });
    }

    res.status(200).json({
      message: "Contact mis à jour avec succès",
      contact: updatedContact
    });
  } catch (err) {
    res.status(400).json({ 
      message: "Erreur lors de la mise à jour.", 
      error: err.message 
    });
  }
};

// @desc Supprimer un contact
// @route DELETE /api/contacts/:id
const deleteContact = async (req, res) => {
  try {
    const deletedContact = await Contact.findByIdAndDelete(req.params.id);

    if (!deletedContact) {
      return res.status(404).json({ message: "Contact non trouvé." });
    }

    res.status(200).json({ 
      message: "Contact supprimé avec succès.", 
      id: req.params.id 
    });
  } catch (err) {
    res.status(500).json({ 
      message: "Erreur serveur.", 
      error: err.message 
    });
  }
};

module.exports = {
  getAllContacts,
  createContact,
  getContactById,
  updateContact,
  deleteContact
};
