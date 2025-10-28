// app/page.tsx
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Stats {
  pacientes: number;
  medicos: number;
  consultasHoje: number;
}

export default function HomePage() {
  const [stats, setStats] = useState<Stats>({
    pacientes: 0,
    medicos: 0,
    consultasHoje: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      
      // Buscar dados para as estatísticas
      const hoje = new Date().toISOString().split('T')[0];
      
      const [pacientesRes, medicosRes, consultasRes] = await Promise.all([
        fetch('/api/pacientes'),
        fetch('/api/medicos'),
        fetch(`/api/consultas?data=${hoje}`)
      ]);

      const pacientesData = await pacientesRes.json();
      const medicosData = await medicosRes.json();
      const consultasData = await consultasRes.json();

      setStats({
        pacientes: pacientesData.data?.length || 0,
        medicos: medicosData.data?.length || 0,
        consultasHoje: consultasData.data?.length || 0,
      });
    } catch (error) {
      console.error('Erro ao buscar estatísticas:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto p-6">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Carregando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      {/* Header Hero */}
      <div className="text-center mb-12 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-2xl p-8 shadow-lg">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Clínica Saúde & Bem-estar
        </h1>
        <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto">
          Sistema de Agendamento de Consultas
        </p>
        <p className="text-lg opacity-80 mt-4 max-w-2xl mx-auto">
          Gerencie pacientes, médicos e agendamentos de forma simples e eficiente
        </p>
      </div>

      {/* Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 text-center hover:shadow-xl transition-all duration-300">
          <div className="text-4xl font-bold text-blue-600 mb-3">{stats.pacientes}</div>
          <div className="text-3xl mb-3">👥</div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Pacientes Cadastrados</h3>
          <p className="text-gray-600 text-sm mb-4">Total no sistema</p>
          <Link 
            href="/pacientes" 
            className="inline-block bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg transition duration-200"
          >
            Gerenciar
          </Link>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 text-center hover:shadow-xl transition-all duration-300">
          <div className="text-4xl font-bold text-green-600 mb-3">{stats.medicos}</div>
          <div className="text-3xl mb-3">🩺</div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Médicos Cadastrados</h3>
          <p className="text-gray-600 text-sm mb-4">Total no sistema</p>
          <Link 
            href="/medicos" 
            className="inline-block bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg transition duration-200"
          >
            Gerenciar
          </Link>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 text-center hover:shadow-xl transition-all duration-300">
          <div className="text-4xl font-bold text-purple-600 mb-3">{stats.consultasHoje}</div>
          <div className="text-3xl mb-3">📅</div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Consultas Hoje</h3>
          <p className="text-gray-600 text-sm mb-4">Agendadas para hoje</p>
          <Link 
            href="/agenda" 
            className="inline-block bg-purple-500 hover:bg-purple-600 text-white px-6 py-2 rounded-lg transition duration-200"
          >
            Ver Agenda
          </Link>
        </div>
      </div>

      {/* Ações Rápidas */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 shadow-lg border border-blue-100">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Ações Rápidas</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link 
            href="/agendamentos" 
            className="bg-white p-6 rounded-xl shadow text-center hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-blue-300 group"
          >
            <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">📅</div>
            <h3 className="font-semibold text-lg text-gray-800 mb-2">Agendar Consulta</h3>
            <p className="text-gray-600 text-sm">Nova consulta</p>
          </Link>
          
          <Link 
            href="/pacientes" 
            className="bg-white p-6 rounded-xl shadow text-center hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-green-300 group"
          >
            <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">👥</div>
            <h3 className="font-semibold text-lg text-gray-800 mb-2">Cadastrar Paciente</h3>
            <p className="text-gray-600 text-sm">Novo paciente</p>
          </Link>
          
          <Link 
            href="/medicos" 
            className="bg-white p-6 rounded-xl shadow text-center hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-purple-300 group"
          >
            <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">🩺</div>
            <h3 className="font-semibold text-lg text-gray-800 mb-2">Cadastrar Médico</h3>
            <p className="text-gray-600 text-sm">Novo médico</p>
          </Link>
          
          <Link 
            href="/agenda" 
            className="bg-white p-6 rounded-xl shadow text-center hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-orange-300 group"
          >
            <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">📋</div>
            <h3 className="font-semibold text-lg text-gray-800 mb-2">Ver Agenda</h3>
            <p className="text-gray-600 text-sm">Consultas do dia</p>
          </Link>
        </div>
      </div>

      {/* Informações do Sistema */}
      <div className="mt-12 bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Sobre o Sistema</h2>
        <div className="grid md:grid-cols-3 gap-6 text-center">
          <div className="p-4">
            <div className="text-3xl mb-3">⚡</div>
            <h3 className="font-semibold text-lg mb-2">Rápido e Eficiente</h3>
            <p className="text-gray-600">Agilize o agendamento de consultas</p>
          </div>
          <div className="p-4">
            <div className="text-3xl mb-3">🔒</div>
            <h3 className="font-semibold text-lg mb-2">Sistema Seguro</h3>
            <p className="text-gray-600">Dados protegidos e organizados</p>
          </div>
          <div className="p-4">
            <div className="text-3xl mb-3">📊</div>
            <h3 className="font-semibold text-lg mb-2">Relatórios em Tempo Real</h3>
            <p className="text-gray-600">Acompanhe estatísticas importantes</p>
          </div>
        </div>
      </div>

      {/* Rodapé da Home */}
      <div className="mt-8 text-center text-gray-500">
        <p>© 2024 Clínica Saúde & Bem-estar - Desenvolvido com Next.js, TypeScript e MongoDB</p>
      </div>
    </div>
  );
}