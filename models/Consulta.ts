import mongoose from 'mongoose';

const consultaSchema = new mongoose.Schema({
  paciente: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Paciente',
    required: true,
  },
  medico: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Medico',
    required: true,
  },
  data: {
    type: Date,
    required: true,
  },
  hora: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ['agendada', 'confirmada', 'realizada', 'cancelada'],
    default: 'agendada',
  },
  observacoes: {
    type: String,
  },
}, {
  timestamps: true,
});

// Índice para evitar agendamentos duplicados no mesmo horário
consultaSchema.index({ medico: 1, data: 1, hora: 1 }, { unique: true });

export default mongoose.models.Consulta || mongoose.model('Consulta', consultaSchema);