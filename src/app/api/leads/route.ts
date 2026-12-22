import { NextRequest, NextResponse } from 'next/server';
import { readCmsData, writeCmsData, LeadItem } from '@/lib/cms';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = readCmsData();

    const newLead: LeadItem = {
      id: `lead-${Date.now()}`,
      name: String(body.name || '').trim(),
      email: String(body.email || '').trim(),
      phone: String(body.phone || '').trim(),
      interest: String(body.interest || 'Geral').trim(),
      message: String(body.message || '').trim(),
      sourcePage: String(body.sourcePage || '/').trim(),
      createdAt: new Date().toISOString(),
      pdfSent: data.formSettings.attachedPdfName || undefined,
    };

    data.leads = [newLead, ...(data.leads || [])];
    writeCmsData(data);

    return NextResponse.json({
      ok: true,
      lead: newLead,
      destinationEmail: data.formSettings.destinationEmail || 'info@bondandpartners.com',
      attachedPdfName: data.formSettings.attachedPdfName,
      attachedPdfUrl: data.formSettings.attachedPdfUrl,
      autoReplySubject: data.formSettings.autoReplySubject,
      autoReplyMessage: data.formSettings.autoReplyMessage,
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Erro ao enviar formulário' },
      { status: 400 }
    );
  }
}
