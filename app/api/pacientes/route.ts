import { NextRequest, NextResponse } from 'next/server';
import { connect } from '@/dbConfig/dbConfig';
import Paciente from '@/models/Paciente';

// Conecta ao MongoDB
connect();

export async function POST(request: NextRequest) {
  try {
    const reqBody = await request.json();
    const { nome, telefone, email } = reqBody;

    // Validação simples
    if (!nome || !telefone) {
      return NextResponse.json(
        { error: 'Nome e telefone são obrigatórios' },
        { status: 400 }
      );
    }

    const paciente = new Paciente({
      nome,
      telefone,
      email,
      createdBy: '657a8b9c1a2b3c4d5e6f7a8b' // Temporário - depois usaremos auth
    });

    await paciente.save();

    return NextResponse.json({
      message: 'Paciente criado com sucesso!',
      success: true,
      data: paciente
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
    const pacientes = await Paciente.find().sort({ nome: 1 });
    return NextResponse.json({
      success: true,
      data: pacientes
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}