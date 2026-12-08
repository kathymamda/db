
const express = require('express');
const router = express.Router();

const Producto = require('../models/producto');


// =================================
// CONSULTAR TODOS LOS PRODUCTOS
// =================================

router.get('/', async (req, res) => {

    try {

        const productos = await Producto.find().sort({
            createdAt: -1
        });

        res.json(productos);

    } catch (error) {

        res.status(500).json({
            mensaje: 'Error al consultar los productos.'
        });

    }

});


// =================================
// REGISTRAR UN PRODUCTO
// =================================

router.post('/', async (req, res) => {

    try {

        const { nombre, categoria, precio, stock } = req.body;

        const nuevoProducto = new Producto({
            nombre,
            categoria,
            precio,
            stock
        });

        await nuevoProducto.save();

        res.status(201).json({
            mensaje: 'Producto registrado correctamente.',
            producto: nuevoProducto
        });

    } catch (error) {

        res.status(400).json({
            mensaje: error.message
        });

    }

});


// =================================
// ACTUALIZAR UN PRODUCTO
// =================================

router.put('/:id', async (req, res) => {

    try {

        const { nombre, categoria, precio, stock } = req.body;

        const producto = await Producto.findByIdAndUpdate(
            req.params.id,
            {
                nombre,
                categoria,
                precio,
                stock
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!producto) {

            return res.status(404).json({
                mensaje: 'Producto no encontrado.'
            });

        }

        res.json({
            mensaje: 'Producto actualizado correctamente.',
            producto
        });

    } catch (error) {

        res.status(400).json({
            mensaje: error.message
        });

    }

});


// =================================
// MODIFICAR EXISTENCIAS
// =================================

router.patch('/:id/stock', async (req, res) => {

    try {

        const { cantidad } = req.body;

        if (!Number.isInteger(cantidad)) {

            return res.status(400).json({
                mensaje: 'La cantidad debe ser un número entero.'
            });

        }

        const producto = await Producto.findById(
            req.params.id
        );

        if (!producto) {

            return res.status(404).json({
                mensaje: 'Producto no encontrado.'
            });

        }

        if (producto.stock + cantidad < 0) {

            return res.status(400).json({
                mensaje: 'No hay suficientes existencias.'
            });

        }

        producto.stock += cantidad;

        await producto.save();

        res.json({
            mensaje: 'Existencias actualizadas.',
            producto
        });

    } catch (error) {

        res.status(400).json({
            mensaje: error.message
        });

    }

});


// =================================
// ELIMINAR UN PRODUCTO
// =================================

router.delete('/:id', async (req, res) => {

    try {

        const producto = await Producto.findByIdAndDelete(
            req.params.id
        );

        if (!producto) {

            return res.status(404).json({
                mensaje: 'Producto no encontrado.'
            });

        }

        res.json({
            mensaje: 'Producto eliminado correctamente.'
        });

    } catch (error) {

        res.status(400).json({
            mensaje: error.message
        });

    }

});


module.exports = router;
