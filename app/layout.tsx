import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Clínica Saúde & Bem-estar',
  description: 'Sistema de agendamento de consultas',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        {/* Navbar */}
        <nav className="bg-blue-600 text-white shadow-lg">
          <div className="container mx-auto px-4 py-3">
            <div className="flex flex-col sm:flex-row justify-between items-center">
              <div className="flex items-center space-x-2 mb-3 sm:mb-0">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <span className="text-blue-600 font-bold">C</span>
                </div>
                <h1 className="text-xl font-bold">Clínica Saúde & Bem-estar</h1>
              </div>
              
              <div className="flex flex-wrap gap-4 sm:gap-6 justify-center">
                <a 
                  href="/" 
                  className="hover:bg-blue-700 px-3 py-2 rounded-md transition duration-200 font-medium"
                >
                  🏠 Home
                </a>
                <a 
                  href="/pacientes" 
                  className="hover:bg-blue-700 px-3 py-2 rounded-md transition duration-200 font-medium"
                >
                  👥 Pacientes
                </a>
                <a 
                  href="/medicos" 
                  className="hover:bg-blue-700 px-3 py-2 rounded-md transition duration-200 font-medium"
                >
                  🩺 Médicos
                </a>
                <a 
                  href="/agendamentos" 
                  className="hover:bg-blue-700 px-3 py-2 rounded-md transition duration-200 font-medium"
                >
                  📅 Agendamentos
                </a>
                <a 
                  href="/agenda" 
                  className="hover:bg-blue-700 px-3 py-2 rounded-md transition duration-200 font-medium"
                >
                  📋 Agenda
                </a>
              </div>
            </div>
          </div>
        </nav>

        {/* Conteúdo principal */}
        <main className="min-h-screen bg-gray-50">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-gray-800 text-white py-6 mt-8">
          <div className="container mx-auto px-4 text-center">
            <p className="text-sm">
              © 2024 Clínica Saúde & Bem-estar - Sistema de Agendamento de Consultas
            </p>
            <p className="text-xs text-gray-400 mt-2">
              Desenvolvido com Next.js, TypeScript e MongoDB
            </p>
          </div>
        </footer>
      </body>
    </html>
  )
}