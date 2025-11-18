import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { nome, email, azienda, messaggio } = await request.json();

    if (!nome || !email || !messaggio) {
      return NextResponse.json({ error: 'Campi obbligatori mancanti.' }, { status: 400 });
    }

    const payload = {
      nome,
      email,
      azienda: azienda || 'Non specificato',
      messaggio,
      ricevutoIl: new Date().toISOString()
    };

    console.log('Nuova richiesta consulenza AI', payload);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Errore API consultazione', error);
    return NextResponse.json({ error: 'Errore imprevisto.' }, { status: 500 });
  }
}
