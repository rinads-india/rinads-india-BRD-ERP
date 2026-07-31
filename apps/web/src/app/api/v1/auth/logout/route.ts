import { NextRequest } from 'next/server';
import { logout } from '@/lib/auth-routes';

export async function POST(request: NextRequest) {
  return logout(request);
}
