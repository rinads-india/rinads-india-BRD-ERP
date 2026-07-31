import { NextRequest } from 'next/server';
import { handleDomainGet, handleDomainPost } from '@/lib/api-route';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ domain: string }> },
) {
  const { domain } = await params;
  return handleDomainGet(request, domain);
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ domain: string }> },
) {
  const { domain } = await params;
  return handleDomainPost(request, domain);
}
