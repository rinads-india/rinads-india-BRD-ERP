import { NextRequest } from 'next/server';
import { handlePipelineAdvance } from '@/server/booking-pipeline-api';

export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return handlePipelineAdvance(request, id);
}
