// app/pacientes/page.tsx
'use client';
import { useState, useEffect } from 'react';

interface Paciente {
  _id: string;
  nome: string;
  telefone: string;
  email?: string;
  createdAt: string;
}

export default function PacientesPage() {
  const [pacientes, setPacientes] = useState<Paciente[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    nome: '',
    telefone: '',
    email: ''
  });
  const [loading, setLoading] = useState(false);

  // Buscar pacientes ao carregar a página
  useEffect(() => {
    fetchPacientes();
  }, []);

  const fetchPacientes = async () => {
    try {
      const response = await fetch('/api/pacientes');
      const data = await response.json();
      setPacientes(data.data);
    } catch (error) {
      console.error('Erro ao buscar pacientes:', error);
      alert('Erro ao carregar pacientes');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/pacientes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      if (response.ok) {
        // Limpar formulário e recarregar lista
        setFormData({ nome: '', telefone: '', email: '' });
        setShowForm(false);
        fetchPacientes();
        alert('Paciente cadastrado com sucesso!');
      } else {
        throw new Error('Erro ao cadastrar paciente');
      }
    } catch (error) {
      console.error('Erro ao criar paciente:', error);
      alert('Erro ao cadastrar paciente');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-6">
      {/* Cabeçalho */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Pacientes</h1>
        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition duration-200"
        >
          + Novo Paciente
        </button>
      </div>

      {/* Modal do Formulário */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg w-full max-w-md">
            <div className="p-6">
              <h2 className="text-xl font-bold mb-4">Cadastrar Paciente</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nome *
                  </label>
                  <input
                    type="text"
                    value={formData.nome}
                    onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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

      {/* Lista de Pacientes */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {pacientes.map((paciente) => (
          <div key={paciente._id} className="border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
            <h3 className="font-semibold text-lg text-gray-800 mb-2">{paciente.nome}</h3>
            <p className="text-gray-600 mb-1">📞 {paciente.telefone}</p>
            {paciente.email && (
              <p className="text-gray-600 mb-2">✉️ {paciente.email}</p>
            )}
            <p className="text-xs text-gray-400">
              Cadastrado em: {new Date(paciente.createdAt).toLocaleDateString('pt-BR')}
            </p>
          </div>
        ))}
      </div>

      {/* Mensagem quando não há pacientes */}
      {pacientes.length === 0 && !showForm && (
        <div className="text-center py-8">
          <p className="text-gray-500">Nenhum paciente cadastrado ainda.</p>
        </div>
      )}
    </div>
  );
}