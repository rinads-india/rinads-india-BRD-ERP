'use client';

import { FormEvent, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import type { AiCitation, AiRagSample } from '@/lib/fixtures/ai';

type RagAnswer = {
  question: string;
  collection: string;
  answer: string;
  confidence: number;
  citations: AiCitation[];
  source: 'domain-ai' | 'fixtures';
};

type ApiEnvelope = {
  ok: boolean;
  data?: RagAnswer;
  error?: {
    message?: string;
  };
};

export function RagAssistant({ initialSample }: { initialSample: AiRagSample }) {
  const [question, setQuestion] = useState(initialSample.question);
  const [collection, setCollection] = useState(initialSample.collection);
  const [answer, setAnswer] = useState<RagAnswer>({
    question: initialSample.question,
    collection: initialSample.collection,
    answer: initialSample.answer,
    confidence: initialSample.confidence,
    citations: [...initialSample.citations],
    source: 'fixtures',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/v1/ai/rag', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
        },
        body: JSON.stringify({ question, collection: collection || undefined }),
      });
      const envelope = (await response.json()) as ApiEnvelope;

      if (!response.ok || !envelope.ok || !envelope.data) {
        throw new Error(envelope.error?.message ?? 'RAG request failed');
      }

      setAnswer(envelope.data);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'RAG request failed');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
      <Card>
        <form onSubmit={onSubmit} className="space-y-5">
          <div>
            <label htmlFor="collection" className="text-sm font-bold text-muted-foreground">
              Collection
            </label>
            <input
              id="collection"
              value={collection}
              onChange={(event) => setCollection(event.target.value)}
              className="mt-2 h-12 w-full rounded-2xl border border-input bg-card/80 px-4 text-sm outline-none transition focus:border-[#7C3AED] focus:ring-4 focus:ring-[#7C3AED]/15"
            />
          </div>
          <div>
            <label htmlFor="question" className="text-sm font-bold text-muted-foreground">
              Ask BRD CAR WORLD AI
            </label>
            <textarea
              id="question"
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              rows={7}
              className="mt-2 w-full rounded-3xl border border-input bg-card/80 px-4 py-3 text-sm leading-6 outline-none transition placeholder:text-muted-foreground focus:border-[#7C3AED] focus:ring-4 focus:ring-[#7C3AED]/15"
              placeholder="Ask about leads, bookings, churn, allocation, forecasts, or anomalies."
            />
          </div>
          {error ? <p className="rounded-2xl bg-[#7C3AED]/10 p-3 text-sm font-semibold text-[#7C3AED]">{error}</p> : null}
          <Button type="submit" variant="copper" disabled={isLoading || question.trim().length < 3}>
            {isLoading ? 'Asking...' : 'Ask AI'}
          </Button>
        </form>
      </Card>

      <Card className="bg-[#171325] text-[#F1EEFB]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#F1EEFB]/58">Answer</p>
            <h2 className="mt-2 font-display text-3xl font-semibold">RAG response</h2>
          </div>
          <span className="rounded-full bg-[#7C3AED] px-3 py-1 text-xs font-bold text-white">
            {(answer.confidence * 100).toFixed(0)}% confidence
          </span>
        </div>
        <p className="mt-5 text-sm leading-7 text-[#F1EEFB]/82">{answer.answer}</p>
        <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#F1EEFB]/50">
          Source: {answer.source} / {answer.collection}
        </p>
      </Card>

      <Card className="xl:col-span-2">
        <h2 className="font-display text-2xl font-semibold">Citations</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {answer.citations.map((citation) => (
            <a
              key={`${citation.source}-${citation.title}`}
              href={citation.url}
              className="rounded-3xl border border-border bg-secondary/40 p-4 transition hover:border-[#7C3AED]/50 hover:bg-secondary/70"
            >
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#7C3AED]">{citation.source}</p>
              <h3 className="mt-2 font-display text-xl font-semibold">{citation.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{citation.excerpt}</p>
            </a>
          ))}
        </div>
      </Card>
    </div>
  );
}
