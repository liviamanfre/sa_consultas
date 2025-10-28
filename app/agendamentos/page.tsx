'use client';
import { useState, useEffect } from 'react';

interface Paciente {
  _id: string;
  nome: string;
}

interface Medico {
  _id: string;
  nome: string;
  especialidade: string;
}

interface Consulta {
  _id: string;
  paciente: Paciente;
  medico: Medico;
  data: string;
  hora: string;
  status: string;
  observacoes?: string;
}

export default function AgendamentosPage() {
  const [pacientes, setPacientes] = useState<Paciente[]>([]);
  const [medicos, setMedicos] = useState<Medico[]>([]);
  const [consultas, setConsultas] = useState<Consulta[]>([]);
  const [formData, setFormData] = useState({
    paciente: '',
    medico: '',
    data: '',
    hora: '',
    observacoes: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchPacientes();
    fetchMedicos();
    fetchConsultas();
  }, []);

  const fetchPacientes = async () => {
    try {
      const response = await fetch('/api/pacientes');
      const data = await response.json();
      setPacientes(data.data);
    } catch (error) {
      console.error('Erro ao buscar pacientes:', error);
    }
  };

  const fetchMedicos = async () => {
    try {
      const response = await fetch('/api/medicos');
      const data = await response.json();
      setMedicos(data.data);
    } catch (error) {
      console.error('Erro ao buscar médicos:', error);
    }
  };

  const fetchConsultas = async () => {
    try {
      const response = await fetch('/api/consultas');
      const data = await response.json();
      setConsultas(data.data);
    } catch (error) {
      console.error('Erro ao buscar consultas:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/consultas', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok) {
        alert('Consulta agendada com sucesso!');
        setFormData({
          paciente: '',
          medico: '',
          data: '',
          hora: '',
          observacoes: ''
        });
        fetchConsultas();
      } else {
        alert(result.error || 'Erro ao agendar consulta');
      }
    } catch (error) {
      console.error('Erro ao agendar consulta:', error);
      alert('Erro ao agendar consulta');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    const colors = {
      agendada: 'bg-blue-100 text-blue-800',
      confirmada: 'bg-green-100 text-green-800',
      realizada: 'bg-gray-100 text-gray-800',
      cancelada: 'bg-red-100 text-red-800'
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100';
  };

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Agendar Consulta</h1>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Formulário de Agendamento */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Nova Consulta</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Paciente *
              </label>
              <select
                value={formData.paciente}
                onChange={(e) => setFormData({ ...formData, paciente: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded-md"
                required
              >
                <option value="">Selecione um paciente</option>
                {pacientes.map((paciente) => (
                  <option key={paciente._id} value={paciente._id}>
                    {paciente.nome}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Médico *
              </label>
              <select
                value={formData.medico}
                onChange={(e) => setFormData({ ...formData, medico: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded-md"
                required
              >
                <option value="">Selecione um médico</option>
                {medicos.map((medico) => (
                  <option key={medico._id} value={medico._id}>
                    Dr. {medico.nome} - {medico.especialidade}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Data *
                </label>
                <input
                  type="date"
                  value={formData.data}
                  onChange={(e) => setFormData({ ...formData, data: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-md"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Hora *
                </label>
                <input
                  type="time"
                  value={formData.hora}
                  onChange={(e) => setFormData({ ...formData, hora: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-md"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Observações
              </label>
              <textarea
                value={formData.observacoes}
                onChange={(e) => setFormData({ ...formData, observacoes: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded-md"
                rows={3}
                placeholder="Observações sobre a consulta..."
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-md disabled:opacity-50"
            >
              {loading ? 'Agendando...' : 'Agendar Consulta'}
            </button>
          </form>
        </div>

        {/* Lista de Consultas Agendadas */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Consultas Agendadas</h2>
          <div className="space-y-4">
            {consultas.map((consulta) => (
              <div key={consulta._id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-semibold text-lg">{consulta.paciente.nome}</h3>
                    <p className="text-gray-600">
                      com Dr. {consulta.medico.nome} - {consulta.medico.especialidade}
                    </p>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs ${getStatusColor(consulta.status)}`}>
                    {consulta.status}
                  </span>
                </div>
                <p className="text-sm text-gray-700">
                  📅 {new Date(consulta.data).toLocaleDateString('pt-BR')} 
                  🕒 {consulta.hora}
                </p>
                {consulta.observacoes && (
                  <p className="text-sm text-gray-600 mt-2">
                    📝 {consulta.observacoes}
                  </p>
                )}
              </div>
            ))}
            {consultas.length === 0 && (
              <p className="text-gray-500 text-center py-4">
                Nenhuma consulta agendada.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}