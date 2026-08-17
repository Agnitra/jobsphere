import { NextRequest, NextResponse } from 'next/server';
import { getCompanyById } from '@/lib/services/company.service';

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const company = await getCompanyById(id);

  if (!company) {
    return NextResponse.json(
      { success: false, message: 'Company not found' },
      { status: 404 }
    );
  }

  return NextResponse.json({
    success: true,
    data: company,
  });
}
