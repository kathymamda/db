
const express = require('express');
const bcrypt = require('bcrypt');
const Usuario = require('../models/Usuario');

const router = express.Router();

// Registrar un usuario
router.post('/registro', async (req, res) => {
    try {
        console.log('Petición de registro recibida');
console.log('Datos recibidos:', {
    nombre: req.body.nombre,
    correo: req.body.correo,
    password: 'OCULTA'
});
        const { nombre, correo, password } = req.body;

        // Validar los datos
        if (!nombre || !correo || !password) {
            return res.status(400).json({
                mensaje: 'Todos los campos son obligatorios'
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                mensaje: 'La contraseña debe tener al menos 8 caracteres'
            });
        }

        // Comprobar si el correo ya existe
        const usuarioExistente = await Usuario.findOne({
            correo: correo.trim().toLowerCase()
        });

        if (usuarioExistente) {
            return res.status(409).json({
                mensaje: 'Este correo ya está registrado'
            });
        }

        // Proteger la contraseña
        const passwordHash = await bcrypt.hash(password, 12);

        // Crear el usuario
        const nuevoUsuario = new Usuario({
            nombre: nombre.trim(),
            correo: correo.trim().toLowerCase(),
            password: passwordHash
        });

        await nuevoUsuario.save();

        res.status(201).json({
            mensaje: '¡Cuenta creada correctamente!',
            usuario: {
                id: nuevoUsuario._id,
                nombre: nuevoUsuario.nombre,
                correo: nuevoUsuario.correo
            }
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                mensaje: 'Este correo ya está registrado'
            });
        }

        console.error('Error en el registro:', error.message);

        res.status(500).json({
            mensaje: 'Ocurrió un error al registrar el usuario'
        });
    }
});

module.exports = router;
