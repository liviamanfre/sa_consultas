import mongoose from 'mongoose';

const pacienteSchema = new mongoose.Schema({
  nome: {
    type: String,
    required: [true, 'Nome é obrigatório'],
    trim: true,
  },
  telefone: {
    type: String,
    required: [true, 'Telefone é obrigatório'],
    trim: true,
  },
  email: {
    type: String,
    trim: true,
    lowercase: true,
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
}, {
  timestamps: true, // Cria createdAt e updatedAt automaticamente
});

// Evita que o model seja recompilado no hot-reload
export default mongoose.models.Paciente || mongoose.model('Paciente', pacienteSchema);