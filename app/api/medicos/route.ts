import { NextRequest, NextResponse } from 'next/server';
import { connect } from '@/dbConfig/dbConfig';
import Medico from '@/models/Medico';

connect();

export async function POST(request: NextRequest) {
  try {
    const reqBody = await request.json();
    const { nome, especialidade, telefone, email } = reqBody;

    // Verificar se médico já existe pelo email
    const medicoExistente = await Medico.findOne({ email });
    if (medicoExistente) {
      return NextResponse.json(
        { error: 'Já existe um médico cadastrado com este email' },
        { status: 400 }
      );
    }

    const medico = new Medico({
      nome,
      especialidade,
      telefone,
      email,
    });

    await medico.save();

    return NextResponse.json({
      message: 'Médico criado com sucesso!',
      success: true,
      data: medico
    });

  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const medicos = await Medico.find().sort({ nome: 1 });
    return NextResponse.json({
      success: true,
      data: medicos
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}