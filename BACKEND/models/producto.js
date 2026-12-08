
const mongoose = require('mongoose');

const productoSchema = new mongoose.Schema({

    nombre: {
        type: String,
        required: true,
        trim: true
    },

    categoria: {
        type: String,
        required: true,
        enum: [
            'Cuadernos',
            'Plumas',
            'Copias',
            'Memorias USB',
            'Otros'
        ]
    },

    precio: {
        type: Number,
        required: true,
        min: 0
    },

    stock: {
        type: Number,
        required: true,
        min: 0,
        validate: {
            validator: Number.isInteger,
            message: 'Las existencias deben ser un número entero.'
        }
    }

}, {
    timestamps: true
});

module.exports = mongoose.model('Producto', productoSchema);
