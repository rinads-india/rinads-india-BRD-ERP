import { NextRequest } from 'next/server';
import { refresh } from '@/lib/auth-routes';

export async function POST(request: NextRequest) {
  return refresh(request);
}
