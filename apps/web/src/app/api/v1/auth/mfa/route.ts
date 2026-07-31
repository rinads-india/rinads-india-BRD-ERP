import { NextRequest } from 'next/server';
import { verifyMfa } from '@/lib/auth-routes';

export async function POST(request: NextRequest) {
  return verifyMfa(request);
}
