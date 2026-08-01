'use client';

import { motion } from 'framer-motion';
import { ArrowRight, BadgeIndianRupee, CarFront, ShieldCheck, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { BrdLogo, BrdMark } from '@/components/brand/brd-logo';

const signals = [
  { label: 'Branch operating cadence', value: 'NEXA Kokkalai live' },
  { label: 'Executive visibility', value: 'Sales to delivery in one line' },
  { label: 'Governance', value: 'Tenant, role, audit, workflow ready' },
];

export default function LandingPage() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="atmospheric-grid absolute inset-0 opacity-80" />
      <div className="absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-[#171325]/16 to-transparent" />
      <div className="absolute -right-24 top-16 h-[34rem] w-[34rem] rounded-full bg-[#171325]/12 blur-3xl" />
      <div className="absolute -bottom-32 left-8 h-[30rem] w-[30rem] rounded-full bg-[#7C3AED]/12 blur-3xl" />

      <div className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 pt-8">
        <BrdLogo className="h-14" />
        <Link
          href="/login"
          className="hidden rounded-full border border-[#7C3AED]/30 bg-card/70 px-5 py-2.5 text-sm font-bold text-foreground transition hover:border-[#7C3AED]/60 sm:inline-flex"
        >
          Sign in
        </Link>
      </div>

      <section className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-12 px-6 py-12 lg:grid-cols-[1.08fr_0.92fr]">
        <motion.div
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="space-y-10"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#7C3AED]/30 bg-card/72 px-4 py-2 text-sm font-bold text-[#171325] shadow-sm dark:text-[#F1EEFB]">
            <Sparkles className="size-4 text-[#7C3AED]" />
            Automotive Enterprise Operating System
          </div>

          <div>
            <div className="flex items-center gap-6">
              <BrdMark className="size-20 shrink-0 sm:size-28" />
              <p className="font-display text-[clamp(2.6rem,6.4vw,4.6rem)] font-semibold leading-[0.92] tracking-[-0.03em] text-[#171325] dark:text-[#F1EEFB]">
                CAR
                <br />
                WORLD
              </p>
            </div>
            <div className="violet-rule mt-8 h-px w-full max-w-xl" />
          </div>

          <div className="max-w-2xl space-y-6">
            <h1 className="font-display text-4xl font-semibold leading-tight tracking-tight text-foreground md:text-6xl">
              One command layer for every showroom, stockyard, invoice, and customer promise.
            </h1>
            <p className="text-lg leading-8 text-muted-foreground">
              Built for Indian automotive dealer groups: tenant governance, sales velocity,
              allocation discipline, customer care, and boardroom truth without purple SaaS noise.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/login"
              className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-[#171325] px-6 text-base font-bold text-[#F1EEFB] shadow-command transition hover:bg-[#241C3D]"
            >
              Enter BRD CAR WORLD <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/executive"
              className="inline-flex h-13 items-center justify-center rounded-full border border-border bg-card/70 px-6 text-base font-bold text-foreground transition hover:border-[#7C3AED]/50"
            >
              View command center
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 36, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.12, duration: 0.7, ease: 'easeOut' }}
          className="relative"
        >
          <div className="absolute -inset-8 rounded-[3rem] bg-[#171325]/12 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/40 bg-[#171325] p-6 text-[#F1EEFB] shadow-command">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-[#F1EEFB]/58">Today</p>
                <h2 className="mt-2 font-display text-3xl font-semibold">Dealer command pulse</h2>
              </div>
              <CarFront className="size-10 text-[#7C3AED]" />
            </div>

            <div className="mt-10 grid gap-3">
              {signals.map((signal) => (
                <div
                  key={signal.label}
                  className="rounded-3xl border border-white/10 bg-white/[0.06] p-5"
                >
                  <p className="text-sm text-[#F1EEFB]/58">{signal.label}</p>
                  <p className="mt-2 text-xl font-bold">{signal.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3">
              <div className="rounded-3xl bg-[#F1EEFB] p-5 text-[#171325]">
                <BadgeIndianRupee className="size-6 text-[#7C3AED]" />
                <p className="mt-4 text-3xl font-bold">14.8Cr</p>
                <p className="text-sm text-[#171325]/60">Monthly retail pipeline</p>
              </div>
              <div className="rounded-3xl bg-[#7C3AED] p-5 text-white">
                <ShieldCheck className="size-6" />
                <p className="mt-4 text-3xl font-bold">92%</p>
                <p className="text-sm text-white/70">Workflow SLA health</p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
