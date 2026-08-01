import { NextRequest } from 'next/server';
import { demoMfaCode } from '@/lib/auth-routes';

export async function GET(request: NextRequest) {
  return demoMfaCode(request);
}
