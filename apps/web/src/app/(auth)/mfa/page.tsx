'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { ShieldCheck } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useAuthStore } from '@/stores/auth-store';

const mfaSchema = z.object({
  code: z.string().regex(/^\d{6}$/, 'Enter the 6 digit authenticator code'),
});

type MfaForm = z.infer<typeof mfaSchema>;

export default function MfaPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const setSession = useAuthStore((state) => state.setSession);
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<MfaForm>({
    resolver: zodResolver(mfaSchema),
    defaultValues: { code: '' },
  });

  async function onSubmit(values: MfaForm) {
    const sessionId = searchParams.get('sessionId');

    if (!sessionId) {
      setFormError('Missing session id. Start sign-in again.');
      return;
    }

    setIsSubmitting(true);
    setFormError(null);

    try {
      const response = await fetch('/api/v1/auth/mfa', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
        },
        body: JSON.stringify({
          sessionId,
          code: values.code,
        }),
      });
      const payload = (await response.json()) as {
        ok?: boolean;
        data?: {
          accessToken?: string;
          refreshToken?: string;
          user?: {
            id: string;
            name: string;
            role: string;
            branch: string;
          };
        };
        error?: { message?: string };
      };

      if (!response.ok || !payload.ok || !payload.data?.accessToken || !payload.data.refreshToken || !payload.data.user) {
        throw new Error(payload.error?.message ?? 'Unable to verify authenticator code');
      }

      setSession({
        user: payload.data.user,
        accessToken: payload.data.accessToken,
        refreshToken: payload.data.refreshToken,
      });
      router.push('/dashboard');
    } catch (error) {
      setFormError(error instanceof Error ? error.message : 'Unable to verify authenticator code');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="grid min-h-screen place-items-center px-6 py-12">
      <Card className="w-full max-w-xl p-8 md:p-10">
        <div className="mx-auto grid size-16 place-items-center rounded-3xl bg-[#171325] text-[#F1EEFB]">
          <ShieldCheck className="size-8 text-[#7C3AED]" />
        </div>
        <div className="mt-6 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#7C3AED]">MFA required</p>
          <h1 className="mt-2 font-display text-4xl font-semibold">Approve BRD CAR WORLD session</h1>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Confirm your authenticator code before accessing BRD Group tenant data.
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mt-8 space-y-5"
        >
          <label className="block space-y-2">
            <span className="text-sm font-semibold">Authenticator code</span>
            <Input inputMode="numeric" maxLength={6} className="text-center text-2xl tracking-[0.5em]" {...register('code')} />
            {errors.code ? <span className="text-xs text-destructive">{errors.code.message}</span> : null}
          </label>
          {formError ? <p className="rounded-2xl bg-destructive/10 p-3 text-sm text-destructive">{formError}</p> : null}
          <Button type="submit" variant="copper" className="w-full">
            {isSubmitting ? 'Verifying...' : 'Enter command center'}
          </Button>
        </form>
      </Card>
    </main>
  );
}
