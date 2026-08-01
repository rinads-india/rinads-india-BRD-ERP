'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { ShieldCheck, Sparkles } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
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
  return (
    <Suspense fallback={<MfaPageFallback />}>
      <MfaPageContent />
    </Suspense>
  );
}

function MfaPageFallback() {
  return (
    <main className="grid min-h-screen place-items-center px-6 py-12">
      <Card className="w-full max-w-xl p-8 md:p-10">
        <div className="mx-auto grid size-16 place-items-center rounded-3xl bg-[#171325] text-[#F1EEFB]">
          <ShieldCheck className="size-8 text-[#7C3AED]" />
        </div>
        <div className="mt-6 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#7C3AED]">MFA required</p>
          <h1 className="mt-2 font-display text-4xl font-semibold">Approve BRD CAR WORLD session</h1>
        </div>
      </Card>
    </main>
  );
}

function MfaPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const setSession = useAuthStore((state) => state.setSession);
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [demoCode, setDemoCode] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<MfaForm>({
    resolver: zodResolver(mfaSchema),
    defaultValues: { code: '' },
  });

  useEffect(() => {
    const sessionId = searchParams.get('sessionId');

    if (!sessionId) {
      return;
    }

    let cancelled = false;

    const pollDemoCode = async () => {
      try {
        const response = await fetch(`/api/v1/auth/mfa/demo-code?sessionId=${encodeURIComponent(sessionId)}`);
        const payload = (await response.json()) as { ok?: boolean; data?: { code?: string | null } };

        if (!cancelled && payload.ok && payload.data?.code) {
          setDemoCode(payload.data.code);
        }
      } catch {
        // Demo helper is best-effort only; ignore failures.
      }
    };

    pollDemoCode();
    const interval = setInterval(pollDemoCode, 4000);

    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [searchParams]);

  function fillDemoCode() {
    if (demoCode) {
      setValue('code', demoCode, { shouldValidate: true });
    }
  }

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

        {demoCode ? (
          <div className="mx-auto mt-6 w-full max-w-sm">
            <button
              type="button"
              onClick={fillDemoCode}
              className="flex w-full items-center justify-between gap-3 rounded-2xl border border-[#7C3AED]/30 bg-[#7C3AED]/10 px-4 py-3 text-left transition hover:border-[#7C3AED]/60 hover:bg-[#7C3AED]/15"
            >
              <span className="flex items-center gap-2 text-xs font-semibold text-[#7C3AED]">
                <Sparkles className="size-3.5" /> Demo authenticator code
              </span>
              <span className="font-mono text-lg font-bold tracking-[0.3em] text-foreground">{demoCode}</span>
            </button>
            <p className="mt-1.5 text-center text-[0.68rem] text-muted-foreground">Tap to auto-fill · demo/local mode only</p>
          </div>
        ) : null}

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mt-6 space-y-5"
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
