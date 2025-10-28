'use client';
import { useState, useEffect } from 'react';

interface Medico {
  _id: string;
  nome: string;
  especialidade: string;
  telefone: string;
  email: string;
  createdAt: string;
}

export default function MedicosPage() {
  const [medicos, setMedicos] = useState<Medico[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    nome: '',
    especialidade: '',
    telefone: '',
    email: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchMedicos();
  }, []);

  const fetchMedicos = async () => {
    try {
      const response = await fetch('/api/medicos');
      const data = await response.json();
      setMedicos(data.data);
    } catch (error) {
      console.error('Erro ao buscar médicos:', error);
      alert('Erro ao carregar médicos');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/medicos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      const result = await response.json();
      
      if (response.ok) {
        setFormData({ nome: '', especialidade: '', telefone: '', email: '' });
        setShowForm(false);
        fetchMedicos();
        alert('Médico cadastrado com sucesso!');
      } else {
        alert(result.error || 'Erro ao cadastrar médico');
      }
    } catch (error) {
      console.error('Erro ao criar médico:', error);
      alert('Erro ao cadastrar médico');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-6">
      {/* Cabeçalho */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Médicos</h1>
        <button
          onClick={() => setShowForm(true)}
          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition duration-200"
        >
          + Novo Médico
        </button>
      </div>

      {/* Modal do Formulário */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg w-full max-w-md">
            <div className="p-6">
              <h2 className="text-xl font-bold mb-4">Cadastrar Médico</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nome *
                  </label>
                  <input
                    type="text"
                    value={formData.nome}
                    onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                    className="w-full p-2 border border-gray-300 rounded-md"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Especialidade *
                  </label>
                  <input
                    type="text"
                    value={formData.especialidade}
                    onChange={(e) => setFormData({ ...formData, especialidade: e.target.value })}
                    className="w-full p-2 border border-gray-300 rounded-md"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Telefone *
                  </label>
                  <input
                    type="tel"
                    value={formData.telefone}
                    onChange={(e) => setFormData({ ...formData, telefone: e.target.value })}
                    className="w-full p-2 border border-gray-300 rounded-md"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email *
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full p-2 border border-gray-300 rounded-md"
                    required
                  />
                </div>

                <div className="flex gap-2 pt-4">
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 rounded-md disabled:opacity-50"
                  >
                    {loading ? 'Salvando...' : 'Salvar'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="flex-1 bg-gray-500 hover:bg-gray-600 text-white py-2 rounded-md"
                  >
                    Cancelar
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Lista de Médicos */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {medicos.map((medico) => (
          <div key={medico._id} className="border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
            <h3 className="font-semibold text-lg text-gray-800 mb-2">Dr. {medico.nome}</h3>
            <p className="text-green-600 font-medium mb-1">{medico.especialidade}</p>
            <p className="text-gray-600 mb-1">📞 {medico.telefone}</p>
            <p className="text-gray-600 mb-2">✉️ {medico.email}</p>
            <p className="text-xs text-gray-400">
              Cadastrado em: {new Date(medico.createdAt).toLocaleDateString('pt-BR')}
            </p>
          </div>
        ))}
      </div>

      {/* Mensagem quando não há médicos */}
      {medicos.length === 0 && !showForm && (
        <div className="text-center py-8">
          <p className="text-gray-500">Nenhum médico cadastrado ainda.</p>
        </div>
      )}
    </div>
  );
}