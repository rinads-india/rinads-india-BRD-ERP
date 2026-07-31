import { NextRequest } from 'next/server';
import { handlePipelineList } from '@/server/booking-pipeline-api';

export async function GET(request: NextRequest) {
  return handlePipelineList(request);
}
