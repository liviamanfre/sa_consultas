'use client';
import { useState, useEffect } from 'react';

interface Consulta {
  _id: string;
  paciente: {
    nome: string;
    telefone: string;
  };
  medico: {
    nome: string;
    especialidade: string;
  };
  data: string;
  hora: string;
  status: string;
  observacoes?: string;
}

export default function AgendaPage() {
  const [consultas, setConsultas] = useState<Consulta[]>([]);
  const [selectedDate, setSelectedDate] = useState(() => {
    // Data atual como padrão
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  const [medicos, setMedicos] = useState<any[]>([]);
  const [selectedMedico, setSelectedMedico] = useState('');

  useEffect(() => {
    fetchConsultas();
    fetchMedicos();
  }, [selectedDate, selectedMedico]);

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
      let url = '/api/consultas';
      const params = new URLSearchParams();
      
      if (selectedDate) params.append('data', selectedDate);
      if (selectedMedico) params.append('medico', selectedMedico);
      
      if (params.toString()) url += `?${params.toString()}`;

      const response = await fetch(url);
      const data = await response.json();
      setConsultas(data.data);
    } catch (error) {
      console.error('Erro ao buscar consultas:', error);
    }
  };

  const getStatusColor = (status: string) => {
    const colors = {
      agendada: 'bg-blue-100 text-blue-800 border-blue-200',
      confirmada: 'bg-green-100 text-green-800 border-green-200',
      realizada: 'bg-gray-100 text-gray-800 border-gray-200',
      cancelada: 'bg-red-100 text-red-800 border-red-200'
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100';
  };

  const getStatusIcon = (status: string) => {
    const icons = {
      agendada: '📅',
      confirmada: '✅',
      realizada: '✔️',
      cancelada: '❌'
    };
    return icons[status as keyof typeof icons] || '📋';
  };

  // Agrupar consultas por médico
  const consultasPorMedico = consultas.reduce((acc, consulta) => {
    const medicoNome = consulta.medico.nome;
    if (!acc[medicoNome]) {
      acc[medicoNome] = [];
    }
    acc[medicoNome].push(consulta);
    return acc;
  }, {} as Record<string, Consulta[]>);

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Agenda</h1>

      {/* Filtros */}
      <div className="bg-white p-4 rounded-lg shadow-md mb-6">
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Data
            </label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Médico
            </label>
            <select
              value={selectedMedico}
              onChange={(e) => setSelectedMedico(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md"
            >
              <option value="">Todos os médicos</option>
              {medicos.map((medico) => (
                <option key={medico._id} value={medico._id}>
                  Dr. {medico.nome} - {medico.especialidade}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-end">
            <button
              onClick={() => {
                setSelectedDate(new Date().toISOString().split('T')[0]);
                setSelectedMedico('');
              }}
              className="w-full bg-gray-500 hover:bg-gray-600 text-white py-2 rounded-md"
            >
              Limpar Filtros
            </button>
          </div>
        </div>
      </div>

      {/* Estatísticas */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg shadow text-center">
          <div className="text-2xl font-bold text-blue-600">{consultas.length}</div>
          <div className="text-sm text-gray-600">Total</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow text-center">
          <div className="text-2xl font-bold text-blue-600">
            {consultas.filter(c => c.status === 'agendada').length}
          </div>
          <div className="text-sm text-gray-600">Agendadas</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow text-center">
          <div className="text-2xl font-bold text-green-600">
            {consultas.filter(c => c.status === 'confirmada').length}
          </div>
          <div className="text-sm text-gray-600">Confirmadas</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow text-center">
          <div className="text-2xl font-bold text-gray-600">
            {consultas.filter(c => c.status === 'realizada').length}
          </div>
          <div className="text-sm text-gray-600">Realizadas</div>
        </div>
      </div>

      {/* Agenda */}
      {Object.keys(consultasPorMedico).length > 0 ? (
        <div className="space-y-6">
          {Object.entries(consultasPorMedico).map(([medicoNome, consultasMedico]) => (
            <div key={medicoNome} className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="bg-blue-600 text-white p-4">
                <h2 className="text-xl font-semibold">Dr. {medicoNome}</h2>
                <p className="text-blue-100">{consultasMedico[0].medico.especialidade}</p>
              </div>
              
              <div className="p-4">
                <div className="grid gap-3">
                  {consultasMedico.map((consulta) => (
                    <div
                      key={consulta._id}
                      className={`border-l-4 p-3 rounded-r-lg ${getStatusColor(consulta.status)}`}
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span>{getStatusIcon(consulta.status)}</span>
                            <h3 className="font-semibold text-lg">{consulta.paciente.nome}</h3>
                            <span className={`px-2 py-1 rounded text-xs ${getStatusColor(consulta.status)}`}>
                              {consulta.status}
                            </span>
                          </div>
                          <p className="text-gray-600">
                            🕒 {consulta.hora} • 📞 {consulta.paciente.telefone}
                          </p>
                          {consulta.observacoes && (
                            <p className="text-sm text-gray-700 mt-2">
                              📝 {consulta.observacoes}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <div className="text-6xl mb-4">📅</div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">
            Nenhuma consulta agendada
          </h3>
          <p className="text-gray-500">
            {selectedDate === new Date().toISOString().split('T')[0] 
              ? "Não há consultas para hoje." 
              : `Não há consultas para ${new Date(selectedDate).toLocaleDateString('pt-BR')}.`
            }
          </p>
          <a
            href="/agendamentos"
            className="inline-block mt-4 bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-md"
          >
            Agendar Nova Consulta
          </a>
        </div>
      )}
    </div>
  );
}