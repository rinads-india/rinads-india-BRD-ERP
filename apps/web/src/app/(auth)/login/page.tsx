'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import {
  ArrowRight,
  BarChart3,
  Bot,
  Building2,
  Cloud,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  Smartphone,
  Layers,
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { BrdLogo, BrdMark } from '@/components/brand/brd-logo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

const loginSchema = z.object({
  tenant: z.string().min(2, 'Tenant is required'),
  email: z.string().email('Use your BRD CAR WORLD email'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

type LoginForm = z.infer<typeof loginSchema>;

const features = [
  { label: 'Unified Platform', copy: 'All departments, one system', icon: Layers },
  { label: 'Real-time Insights', copy: 'Live dashboards and analytics', icon: BarChart3 },
  { label: 'AI Powered', copy: 'Intelligent automation and predictions', icon: Bot },
  { label: 'Secure & Compliant', copy: 'Enterprise grade security', icon: ShieldCheck },
  { label: 'Scalable SaaS', copy: 'Built for growth, designed for scale', icon: Cloud },
  { label: 'Anytime, Anywhere', copy: 'Web and mobile experience', icon: Smartphone },
];

const ssoProviders = ['Google', 'Microsoft', 'Okta'];

export default function LoginPage() {
  const router = useRouter();
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      tenant: 'BRD Group',
      email: 'dealer.principal@brdgroup.in',
      password: 'DemoPass123!',
    },
  });

  async function onSubmit(values: LoginForm) {
    setIsSubmitting(true);
    setFormError(null);

    try {
      const response = await fetch('/api/v1/auth/login', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
        },
        body: JSON.stringify({
          tenantSlug: values.tenant,
          email: values.email,
          password: values.password,
        }),
      });
      const payload = (await response.json()) as {
        ok?: boolean;
        data?: { sessionId?: string };
        error?: { message?: string };
      };

      if (!response.ok || !payload.ok || !payload.data?.sessionId) {
        throw new Error(payload.error?.message ?? 'Unable to start sign-in');
      }

      router.push(`/mfa?sessionId=${encodeURIComponent(payload.data.sessionId)}`);
    } catch (error) {
      setFormError(error instanceof Error ? error.message : 'Unable to start sign-in');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-[#0a0813] px-4 py-8">
      <div className="grid w-full max-w-6xl overflow-hidden rounded-[1.75rem] shadow-[0_40px_120px_rgba(0,0,0,0.45)] lg:grid-cols-[1.1fr_0.9fr]">
        <section className="relative hidden overflow-hidden bg-[#0d0a16] p-10 text-[#F1EEFB] lg:flex lg:flex-col lg:justify-between">
          <div
            className="pointer-events-none absolute inset-0 opacity-70"
            style={{
              backgroundImage:
                'radial-gradient(circle at 20% 15%, rgba(124,58,237,0.35), transparent 45%), radial-gradient(circle at 85% 80%, rgba(139,92,246,0.25), transparent 50%)',
            }}
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 opacity-90"
            style={{
              backgroundImage:
                'linear-gradient(to top, rgba(10,8,19,0.98), rgba(10,8,19,0.35) 70%, transparent), linear-gradient(180deg, transparent, rgba(124,58,237,0.12))',
            }}
          />

          <div className="relative z-10">
            <BrdLogo className="h-16" />
          </div>

          <div className="relative z-10 mt-16 max-w-lg space-y-6">
            <h1 className="font-display text-5xl font-semibold leading-[1.05] tracking-tight">
              One Platform.
              <br />
              <span className="text-[#A78BFA]">Every Dealership.</span>
              <br />
              Every Customer.
              <br />
              Every Mile.
            </h1>
            <p className="max-w-md text-sm leading-6 text-[#F1EEFB]/62">
              BRD CAR WORLD is the complete automotive enterprise operating system for modern dealer
              groups.
            </p>
          </div>

          <div className="relative z-10 mt-14 grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div key={feature.label} className="flex items-start gap-2.5">
                  <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-xl bg-white/10 text-[#A78BFA]">
                    <Icon className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-bold leading-tight">{feature.label}</p>
                    <p className="mt-0.5 text-xs leading-snug text-[#F1EEFB]/50">{feature.copy}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="relative bg-[#100d1c] p-8 text-[#F1EEFB] sm:p-10">
          <div className="mb-8 flex items-center justify-between gap-3 lg:hidden">
            <BrdLogo className="h-12" />
          </div>

          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-semibold">Welcome Back</h2>
              <p className="mt-1.5 text-sm text-[#F1EEFB]/55">Sign in to continue to BRD CAR WORLD</p>
            </div>
            <BrdMark className="hidden size-11 sm:grid" />
          </div>

          <div className="mt-5 rounded-2xl border border-[#7C3AED]/30 bg-[#7C3AED]/10 p-3 text-xs leading-5 text-[#F1EEFB]/75">
            <span className="font-bold text-[#A78BFA]">Demo credentials</span> are pre-filled below. Just press{' '}
            <span className="font-semibold text-[#F1EEFB]">Sign In</span>, then on the next screen enter the
            authenticator code shown for this demo session.
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5">
            <label className="block space-y-2">
              <span className="text-sm font-semibold text-[#F1EEFB]/85">Tenant / Dealer Group</span>
              <div className="relative">
                <Building2 className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-[#F1EEFB]/40" />
                <select
                  {...register('tenant')}
                  className="h-12 w-full appearance-none rounded-2xl border border-white/10 bg-white/5 pl-11 pr-4 text-sm text-[#F1EEFB] outline-none transition focus:border-[#7C3AED] focus:ring-4 focus:ring-[#7C3AED]/20"
                >
                  <option className="bg-[#100d1c]">BRD Group</option>
                  <option className="bg-[#100d1c]">BRD Car World Limited</option>
                </select>
              </div>
              {errors.tenant ? <span className="text-xs text-rose-400">{errors.tenant.message}</span> : null}
            </label>

            <label className="block space-y-2">
              <span className="text-sm font-semibold text-[#F1EEFB]/85">Username / Email</span>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-[#F1EEFB]/40" />
                <Input
                  type="email"
                  className="border-white/10 bg-white/5 pl-11 text-[#F1EEFB] placeholder:text-[#F1EEFB]/35 focus:border-[#7C3AED] focus:ring-[#7C3AED]/20"
                  {...register('email')}
                />
              </div>
              {errors.email ? <span className="text-xs text-rose-400">{errors.email.message}</span> : null}
            </label>

            <label className="block space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-[#F1EEFB]/85">Password</span>
                <Link href="/login" className="text-xs font-semibold text-[#A78BFA] hover:underline">
                  Forgot Password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-[#F1EEFB]/40" />
                <Input
                  type={showPassword ? 'text' : 'password'}
                  className="border-white/10 bg-white/5 pl-11 pr-11 text-[#F1EEFB] placeholder:text-[#F1EEFB]/35 focus:border-[#7C3AED] focus:ring-[#7C3AED]/20"
                  {...register('password')}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#F1EEFB]/40 transition hover:text-[#F1EEFB]"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
              {errors.password ? <span className="text-xs text-rose-400">{errors.password.message}</span> : null}
            </label>

            <label className="flex items-center gap-2 text-sm text-[#F1EEFB]/70">
              <input
                type="checkbox"
                defaultChecked
                className="size-4 rounded border-white/20 bg-white/5 accent-[#7C3AED]"
              />
              Remember me
            </label>

            {formError ? (
              <p className="rounded-2xl bg-rose-500/10 p-3 text-sm text-rose-300">{formError}</p>
            ) : null}

            <Button type="submit" variant="copper" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? 'Signing in...' : 'Sign In'} <ArrowRight className="size-4" />
            </Button>
          </form>

          <div className="mt-7 flex items-center gap-3 text-xs text-[#F1EEFB]/40">
            <div className="h-px flex-1 bg-white/10" />
            or continue with
            <div className="h-px flex-1 bg-white/10" />
          </div>

          <div className="mt-5 grid grid-cols-3 gap-3">
            {ssoProviders.map((provider) => (
              <button
                key={provider}
                type="button"
                className={cn(
                  'flex h-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-xs font-bold text-[#F1EEFB]/80 transition hover:border-[#7C3AED]/50 hover:bg-white/10',
                )}
              >
                {provider}
              </button>
            ))}
          </div>

          <p className="mt-6 text-center text-xs text-[#F1EEFB]/40">
            Need help? <span className="font-semibold text-[#A78BFA]">Contact IT Support</span>
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-white/10 pt-5 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-[#F1EEFB]/35">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="size-3.5" /> 256-bit Encryption
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Lock className="size-3.5" /> Multi-factor Auth
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Bot className="size-3.5" /> 24/7 Monitoring
            </span>
          </div>
        </section>
      </div>
    </main>
  );
}
