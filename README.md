### 🏥 Sistema de Agendamento de Consultas - Clínica Saúde & Bem-estar

### 📋 Sobre o Projeto
    Sistema de gerenciamento interno desenvolvido para a Clínica Saúde & Bem-estar, substituindo o antigo método manual de agendamento em cadernos. A aplicação oferece uma solução moderna e eficiente para o controle de pacientes, médicos e agendamentos de consultas.

### 🎯 Objetivo
    Resolver os problemas de:

    ✅ Rasuras e erros no agendamento manual

    ✅ Dificuldades no reagendamento

    ✅ Falta de organização na agenda médica

### 👥 Público-Alvo
    Recepcionista: Acesso completo à agenda, cadastro de pacientes e agendamentos

    Médico: Visualização da própria agenda de consultas

### 🚀 Funcionalidades Implementadas
    ✅ MVP (Mínimo Produto Viável)
    CRUD de Pacientes (nome, telefone, email)

    CRUD de Médicos (nome, especialidade, telefone, email)

    Sistema de Agendamentos com validações

    Prevenção de conflitos de horários

    Interface responsiva e intuitiva

### 🎁 Diferenciais Implementados
    Sistema de status das consultas (Agendada, Confirmada, Realizada, Cancelada)

    Agenda visual organizada por médico

    Estatísticas em tempo real

    Filtros por data e médico

    Design moderno com Tailwind CSS

### 🛠️ Tecnologias Utilizadas
    Frontend: Next.js 14, TypeScript, Tailwind CSS

    Backend: Next.js API Routes, Mongoose

    Banco de Dados: MongoDB

    Autenticação: JWT (estrutura preparada)

    Deploy: Vercel (preparado)

### 📁 Estrutura do Projeto
    text
    sa_consultas/
    ├── app/
    │   ├── page.tsx                 # Home page com estatísticas
    │   ├── layout.tsx               # Layout principal com navegação
    │   ├── pacientes/
    │   │   └── page.tsx            # Gerenciamento de pacientes
    │   ├── medicos/
    │   │   └── page.tsx            # Gerenciamento de médicos
    │   ├── agendamentos/
    │   │   └── page.tsx            # Agendamento de consultas
    │   ├── agenda/
    │   │   └── page.tsx            # Visualização da agenda
    │   └── api/
    │       ├── pacientes/
    │       │   └── route.ts        # API de pacientes
    │       ├── medicos/
    │       │   └── route.ts        # API de médicos
    │       └── consultas/
    │           └── route.ts        # API de consultas
    ├── models/
    │   ├── Paciente.ts             # Model do paciente
    │   ├── Medico.ts               # Model do médico
    │   └── Consulta.ts             # Model da consulta
    └── dbConfig/
        └── dbConfig.ts             # Configuração do MongoDB

### 🗄️ Modelagem de Dados
    Paciente
    typescript
    {
    nome: string,
    telefone: string,
    email?: string,
    createdAt: Date
    }
    Médico
    typescript
    {
    nome: string,
    especialidade: string,
    telefone: string,
    email: string,
    createdAt: Date
    }
    Consulta
    typescript
    {
    paciente: ObjectId,
    medico: ObjectId,
    data: Date,
    hora: string,
    status: 'agendada' | 'confirmada' | 'realizada' | 'cancelada',
    observacoes?: string,
    createdAt: Date
    }

### ⚡ Como Executar o Projeto
    Pré-requisitos
    Node.js 

    MongoDB

    npm ou yarn

    Instalação
    bash
    # Clone o repositório
    git clone https://github.com/liviamanfre/sa_consultas.git

    # Entre na pasta do projeto
    cd sa_consultas

    # Instale as dependências
    npm install

    # Configure as variáveis de ambiente
    cp .env.example .env
    # Edite o .env com suas configurações

    # Execute o projeto
    npm run dev
    Variáveis de Ambiente (.env)
    env
    MONGODB_URI=mongodb://localhost:27017/sa_consultas
    NEXTAUTH_SECRET=sua_chave_secreta_aqui 

### 🎮 Como Usar
    Cadastrar Pacientes: Acesse /pacientes

    Cadastrar Médicos: Acesse /medicos

    Agendar Consultas: Acesse /agendamentos

    Visualizar Agenda: Acesse /agenda

### 🔒 Funcionalidades de Segurança
    ✅ Validação de dados de entrada

    ✅ Prevenção de agendamentos duplicados

    ✅ Estrutura para autenticação JWT

    ✅ Tratamento de erros

    📊 Status do Projeto
    ✅ COMPLETO - PRONTO PARA PRODUÇÃO

    CRUD de Pacientes

    CRUD de Médicos

    Sistema de Agendamentos

    Validações de Negócio

    Interface Responsiva

    Status das Consultas

    Agenda Visual

    Estatísticas

### 🚀 Próximas Melhorias
    Sistema completo de autenticação

    Edição e exclusão de registros

    Relatórios avançados

    Notificações por email

    App mobile

### 👨‍💻 Desenvolvido por
    Lívia Manfré - Como parte do projeto de Desenvolvimento Full-Stack
