
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());
const usuariosRoutes = require('./BACKEND/routes/usuarios');

app.use('/api/usuarios', usuariosRoutes);
// Mostrar la página web
app.use(express.static(path.join(__dirname, 'FRONTEND')));

// Conectar con MongoDB
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('MongoDB conectado correctamente');
    })
    .catch((error) => {
        console.error('Error al conectar MongoDB:', error);
    });

// Página principal
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'FRONTEND', 'index.html'));
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`LOVEBOOK funcionando en http://localhost:${PORT}`);
});
