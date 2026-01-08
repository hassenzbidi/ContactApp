require('dotenv').config(); // 1. Charger l'environnement
const express = require('express');
const cors = require('cors'); // 2. Importer CORS (Semaine 10)
const connectDB = require('./config/db');

// 3. Initialiser l'application AVANT de l'utiliser
const app = express(); 

// 4. Connexion à la base de données
connectDB();

const PORT = process.env.PORT || 3000;

// 5. Middlewares (Configuration dans l'ordre)
app.use(cors()); // Autorise le frontend à appeler l'API (CORS doit être ici)
app.use(express.json()); // Pour lire le corps des requêtes JSON

// 6. Import des routes
const contactRoutes = require('./routes/contactRoutes');
const userRoutes = require('./routes/userRoutes');

// Route de test
app.get('/', (req, res) => {
  res.status(200).send('<h1>Page d\'accueil de notre API de Contacts !</h1>');
});

// 7. Utilisation des routes
app.use('/api/contacts', contactRoutes);
app.use('/api/users', userRoutes);

app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});