import { NextRequest, NextResponse } from 'next/server';
import { readCmsData, writeCmsData, CmsData } from '@/lib/cms';

export async function GET() {
  const data = readCmsData();
  return NextResponse.json(data);
}

export async function PUT(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<CmsData>;
    const current = readCmsData();
    const updated: CmsData = {
      ...current,
      ...body,
    };
    writeCmsData(updated);
    return NextResponse.json({ ok: true, data: updated });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Erro ao salvar dados' },
      { status: 400 }
    );
  }
}
