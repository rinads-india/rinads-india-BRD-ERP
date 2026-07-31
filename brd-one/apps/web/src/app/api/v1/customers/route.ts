import { NextRequest } from 'next/server';
import { handleResourceGet, handleResourcePost } from '@/server/api-resource-routes';

export async function GET(request: NextRequest) {
  return handleResourceGet(request, 'customers');
}

export async function POST(request: NextRequest) {
  return handleResourcePost(request, 'customers');
}
