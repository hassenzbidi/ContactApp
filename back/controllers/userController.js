const User = require('../models/user');
const jwt = require('jsonwebtoken');

// --- LOGIN SANS HACHAGE ---
// @desc Authentifier un utilisateur & récupérer un token
// @route POST /api/users/login
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Vérifier si l'utilisateur existe
    const user = await User.findOne({ email });

    // 2. Comparer le mot de passe directement
    if (user && user.password === password) {
      // 3. Générer le token JWT
      const token = jwt.sign(
        { id: user._id }, 
        process.env.JWT_SECRET || 'votre_cle_secrete', 
        { expiresIn: '1d' }
      );

      res.status(200).json({
        success: true,
        _id: user._id,
        username: user.username,
        email: user.email,
        token: token
      });
    } else {
      res.status(401).json({ message: "Email ou mot de passe incorrect." });
    }
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur", error: err.message });
  }
};

// --- CREATEUSER SANS HACHAGE ---
// @desc Créer un nouvel utilisateur
// @route POST /api/users
const createUser = async (req, res) => {
  try {
    const { username, email, password, role } = req.body;

    const newUser = new User({
      username,
      email,
      password, // Mot de passe stocké en clair
      role: role || "user"
    });

    const savedUser = await newUser.save();
    res.status(201).json({ message: "Utilisateur créé avec succès", user: savedUser });
  } catch (err) {
    if (err.code === 11000) return res.status(400).json({ message: "Email ou username déjà utilisé" });
    res.status(400).json({ message: "Erreur", error: err.message });
  }
};

// --- AUTRES FONCTIONS ---
const getUsers = async (req, res) => { /* ... votre code actuel ... */ };
const getUserById = async (req, res) => { /* ... votre code actuel ... */ };
const updateUser = async (req, res) => { /* ... votre code actuel ... */ };
const deleteUser = async (req, res) => { /* ... votre code actuel ... */ };

// EXPORT
module.exports = {
  getUsers,
  createUser,
  getUserById,
  updateUser,
  deleteUser,
  loginUser
};
