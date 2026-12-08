
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

require('dotenv').config();

const app = express();


// =================================
// CONFIGURACIÓN
// =================================

app.use(cors());

app.use(express.json());


// =================================
// RUTAS DEL BACKEND
// =================================

// Usuarios de Lovebook (se conserva)
const usuariosRoutes = require('./BACKEND/routes/usuarios');

app.use('/api/usuarios', usuariosRoutes);


// Productos de Paperie (nueva ruta)
const productosRoutes = require('./BACKEND/routes/productos');

app.use('/api/productos', productosRoutes);


// =================================
// FRONTEND
// =================================

app.use(express.static(
    path.join(__dirname, 'frontend')
));

app.get('/', (req, res) => {

    res.sendFile(
        path.join(__dirname, 'frontend', 'index.html')
    );

});


// =================================
// CONEXIÓN A MONGODB
// =================================

const PORT = process.env.PORT || 3000;

async function iniciarServidor() {

    try {

        await mongoose.connect(process.env.MONGODB_URI);

        console.log('MongoDB conectado correctamente');

        app.listen(PORT, () => {

            console.log(
                `PAPERIE funcionando en http://localhost:${PORT}`
            );

        });

    } catch (error) {

        console.error(
            'Error al conectar MongoDB:',
            error
        );

    }

}

iniciarServidor();
