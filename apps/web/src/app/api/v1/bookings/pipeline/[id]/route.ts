import { NextRequest } from 'next/server';
import { handlePipelineGet } from '@/server/booking-pipeline-api';

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return handlePipelineGet(request, id);
}
