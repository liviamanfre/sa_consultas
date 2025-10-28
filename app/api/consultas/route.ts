import { NextRequest, NextResponse } from 'next/server';
import { connect } from '@/dbConfig/dbConfig';
import Consulta from '@/models/Consulta';

connect();

export async function POST(request: NextRequest) {
  try {
    const reqBody = await request.json();
    const { paciente, medico, data, hora, observacoes } = reqBody;

    // Validar dados obrigatórios
    if (!paciente || !medico || !data || !hora) {
      return NextResponse.json(
        { error: 'Paciente, médico, data e hora são obrigatórios' },
        { status: 400 }
      );
    }

    // Converter a data para o formato correto
    const dataConsulta = new Date(data);
    
    // Verificar se já existe consulta no mesmo horário
    const consultaExistente = await Consulta.findOne({
      medico,
      data: dataConsulta,
      hora,
      status: { $ne: 'cancelada' } // Ignora consultas canceladas
    });

    if (consultaExistente) {
      return NextResponse.json(
        { error: 'Já existe uma consulta agendada para este médico no horário selecionado' },
        { status: 400 }
      );
    }

    const consulta = new Consulta({
      paciente,
      medico,
      data: dataConsulta,
      hora,
      observacoes,
    });

    await consulta.save();

    // Popular os dados relacionados para retornar
    await consulta.populate('paciente', 'nome telefone');
    await consulta.populate('medico', 'nome especialidade');

    return NextResponse.json({
      message: 'Consulta agendada com sucesso!',
      success: true,
      data: consulta
    });

  } catch (error: any) {
    console.error('Erro ao agendar consulta:', error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const medicoId = searchParams.get('medico');
    const data = searchParams.get('data');

    let filter: any = {};

    if (medicoId) filter.medico = medicoId;
    if (data) {
      const dataFiltro = new Date(data);
      filter.data = {
        $gte: new Date(dataFiltro.setHours(0, 0, 0, 0)),
        $lt: new Date(dataFiltro.setHours(23, 59, 59, 999))
      };
    }

    const consultas = await Consulta.find(filter)
      .populate('paciente', 'nome telefone')
      .populate('medico', 'nome especialidade')
      .sort({ data: 1, hora: 1 });

    return NextResponse.json({
      success: true,
      data: consultas
    });
  } catch (error: any) {
    console.error('Erro ao buscar consultas:', error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}