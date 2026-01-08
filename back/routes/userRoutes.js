const express = require('express');
const router = express.Router();

const {
  getUsers,
  createUser,
  getUserById,
  updateUser,
  deleteUser,
  loginUser
} = require('../controllers/userController');

router.post('/login', loginUser);
// Route pour récupérer tous les utilisateurs
router.get('/', getUsers);

// Route pour créer un nouvel utilisateur
router.post('/', createUser);

// Route pour récupérer un utilisateur par son ID
router.get('/:id', getUserById);

// Route pour mettre à jour un utilisateur
router.put('/:id', updateUser);

// Route pour supprimer un utilisateur
router.delete('/:id', deleteUser);

module.exports = router;
