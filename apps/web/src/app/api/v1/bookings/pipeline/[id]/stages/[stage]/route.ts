import { NextRequest } from 'next/server';
import { handlePipelineStageWorkspace } from '@/server/booking-pipeline-api';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; stage: string }> },
) {
  const { id, stage } = await params;
  return handlePipelineStageWorkspace(request, id, stage);
}
