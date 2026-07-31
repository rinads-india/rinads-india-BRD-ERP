'use client';

import { motion } from 'framer-motion';
import { ArrowRight, BadgeIndianRupee, CarFront, ShieldCheck, Sparkles } from 'lucide-react';
import Link from 'next/link';

const signals = [
  { label: 'Branch operating cadence', value: 'NEXA Thrissur live' },
  { label: 'Executive visibility', value: 'Sales to delivery in one line' },
  { label: 'Governance', value: 'Tenant, role, audit, workflow ready' },
];

export default function LandingPage() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="atmospheric-grid absolute inset-0 opacity-80" />
      <div className="absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-[#0B3D3A]/16 to-transparent" />
      <div className="absolute -right-24 top-16 h-[34rem] w-[34rem] rounded-full bg-[#0B3D3A]/12 blur-3xl" />
      <div className="absolute -bottom-32 left-8 h-[30rem] w-[30rem] rounded-full bg-[#B87333]/12 blur-3xl" />

      <section className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-12 px-6 py-12 lg:grid-cols-[1.08fr_0.92fr]">
        <motion.div
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="space-y-10"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#B87333]/30 bg-card/72 px-4 py-2 text-sm font-bold text-[#0B3D3A] shadow-sm dark:text-[#F4EBDD]">
            <Sparkles className="size-4 text-[#B87333]" />
            Automotive Enterprise Operating System
          </div>

          <div>
            <p className="font-display text-[clamp(4rem,14vw,11rem)] font-semibold leading-[0.78] tracking-[-0.09em] text-[#0B3D3A] dark:text-[#F4EBDD]">
              BRD
              <br />
              ONE
            </p>
            <div className="copper-rule mt-8 h-px w-full max-w-xl" />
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
              className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-[#0B3D3A] px-6 text-base font-bold text-[#F4EBDD] shadow-command transition hover:bg-[#124b47]"
            >
              Enter BRD ONE <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/executive"
              className="inline-flex h-13 items-center justify-center rounded-full border border-border bg-card/70 px-6 text-base font-bold text-foreground transition hover:border-[#B87333]/50"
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
          <div className="absolute -inset-8 rounded-[3rem] bg-[#0B3D3A]/12 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/40 bg-[#0B3D3A] p-6 text-[#F4EBDD] shadow-command">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-[#F4EBDD]/58">Today</p>
                <h2 className="mt-2 font-display text-3xl font-semibold">Dealer command pulse</h2>
              </div>
              <CarFront className="size-10 text-[#B87333]" />
            </div>

            <div className="mt-10 grid gap-3">
              {signals.map((signal) => (
                <div
                  key={signal.label}
                  className="rounded-3xl border border-white/10 bg-white/[0.06] p-5"
                >
                  <p className="text-sm text-[#F4EBDD]/58">{signal.label}</p>
                  <p className="mt-2 text-xl font-bold">{signal.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3">
              <div className="rounded-3xl bg-[#F4EBDD] p-5 text-[#0B3D3A]">
                <BadgeIndianRupee className="size-6 text-[#B87333]" />
                <p className="mt-4 text-3xl font-bold">14.8Cr</p>
                <p className="text-sm text-[#0B3D3A]/60">Monthly retail pipeline</p>
              </div>
              <div className="rounded-3xl bg-[#B87333] p-5 text-white">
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
