const mongoose = require('mongoose');

const projetoSchema = new mongoose.Schema(
  {
    titulo: { type: String, required: true, trim: true },
    descricao: { type: String, required: true, trim: true },
    repositorio: { type: String, required: true, trim: true },
    data: { type: Date, required: true }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Projeto', projetoSchema);