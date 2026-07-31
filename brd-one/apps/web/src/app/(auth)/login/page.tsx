'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight, Building2, KeyRound } from 'lucide-react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

const loginSchema = z.object({
  tenant: z.string().min(2, 'Tenant is required'),
  email: z.string().email('Use your BRD ONE email'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

type LoginForm = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      tenant: 'BRD Group',
      email: 'dealer.principal@brdgroup.in',
      password: 'DemoPass123',
    },
  });

  function onSubmit() {
    window.location.href = '/mfa';
  }

  return (
    <main className="grid min-h-screen place-items-center px-6 py-12">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/50 bg-card/80 shadow-command backdrop-blur lg:grid-cols-[0.95fr_1.05fr]">
        <section className="bg-[#0B3D3A] p-8 text-[#F4EBDD] md:p-10">
          <Link href="/" className="font-display text-5xl font-semibold tracking-[-0.07em]">
            BRD ONE
          </Link>
          <div className="mt-24 space-y-5">
            <p className="text-sm uppercase tracking-[0.28em] text-[#B87333]">Secure access</p>
            <h1 className="font-display text-5xl font-semibold leading-tight">
              Dealer-grade command, governed by tenant and branch.
            </h1>
            <p className="text-[#F4EBDD]/68">
              Sign in to BRD Group with MFA, role scope, branch context, and audit-ready sessions.
            </p>
          </div>
        </section>

        <section className="p-8 md:p-10">
          <Card className="border-0 bg-transparent p-0 shadow-none">
            <div className="mb-8">
              <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#B87333]">Login</p>
              <h2 className="mt-2 font-display text-3xl font-semibold">Continue to BRD ONE</h2>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <label className="block space-y-2">
                <span className="text-sm font-semibold">Tenant</span>
                <div className="relative">
                  <Building2 className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input className="pl-11" {...register('tenant')} />
                </div>
                {errors.tenant ? <span className="text-xs text-destructive">{errors.tenant.message}</span> : null}
              </label>

              <label className="block space-y-2">
                <span className="text-sm font-semibold">Email</span>
                <Input type="email" {...register('email')} />
                {errors.email ? <span className="text-xs text-destructive">{errors.email.message}</span> : null}
              </label>

              <label className="block space-y-2">
                <span className="text-sm font-semibold">Password</span>
                <div className="relative">
                  <KeyRound className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input className="pl-11" type="password" {...register('password')} />
                </div>
                {errors.password ? (
                  <span className="text-xs text-destructive">{errors.password.message}</span>
                ) : null}
              </label>

              <Button type="submit" variant="copper" className="w-full">
                Verify identity <ArrowRight className="size-4" />
              </Button>
            </form>
          </Card>
        </section>
      </div>
    </main>
  );
}
