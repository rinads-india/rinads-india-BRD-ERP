'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { ShieldCheck } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

const mfaSchema = z.object({
  code: z.string().regex(/^\d{6}$/, 'Enter the 6 digit authenticator code'),
});

type MfaForm = z.infer<typeof mfaSchema>;

export default function MfaPage() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<MfaForm>({
    resolver: zodResolver(mfaSchema),
    defaultValues: { code: '482910' },
  });

  return (
    <main className="grid min-h-screen place-items-center px-6 py-12">
      <Card className="w-full max-w-xl p-8 md:p-10">
        <div className="mx-auto grid size-16 place-items-center rounded-3xl bg-[#0B3D3A] text-[#F4EBDD]">
          <ShieldCheck className="size-8 text-[#B87333]" />
        </div>
        <div className="mt-6 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#B87333]">MFA required</p>
          <h1 className="mt-2 font-display text-4xl font-semibold">Approve BRD ONE session</h1>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Confirm your authenticator code before accessing BRD Group tenant data.
          </p>
        </div>

        <form
          onSubmit={handleSubmit(() => router.push('/executive'))}
          className="mt-8 space-y-5"
        >
          <label className="block space-y-2">
            <span className="text-sm font-semibold">Authenticator code</span>
            <Input inputMode="numeric" maxLength={6} className="text-center text-2xl tracking-[0.5em]" {...register('code')} />
            {errors.code ? <span className="text-xs text-destructive">{errors.code.message}</span> : null}
          </label>
          <Button type="submit" variant="copper" className="w-full">
            Enter command center
          </Button>
        </form>
      </Card>
    </main>
  );
}
