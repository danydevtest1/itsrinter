const mongoose = require("mongoose");

const interesadoSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true,
    trim: true,
  },
  escuela: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, "Email inválido"],
  },
  telefono: {
    type: String,
    required: true,
  },
  gustos: {
    type: [String],
    default: [],
  },
  estudiarSistemas: {
    type: Boolean,
    required: true,
  },
  fechaRegistro: {
    type: Date,
    default: Date.now,
  },
  activo: {
    type: Boolean,
    default: true,
  },
});

module.exports = mongoose.model("Interesado", interesadoSchema);