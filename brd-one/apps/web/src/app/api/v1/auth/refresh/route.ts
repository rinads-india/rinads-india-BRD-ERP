import { refresh } from '@/lib/auth-routes';

export async function POST() {
  return refresh();
}
