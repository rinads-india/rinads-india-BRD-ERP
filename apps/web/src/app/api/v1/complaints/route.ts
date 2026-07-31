import { NextRequest } from 'next/server';
import { handleResourceGet, handleResourcePost } from '@/server/api-resource-routes';

export async function GET(request: NextRequest) {
  return handleResourceGet(request, 'complaints');
}

export async function POST(request: NextRequest) {
  return handleResourcePost(request, 'complaints');
}
