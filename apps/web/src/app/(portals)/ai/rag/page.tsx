import { SectionHeader } from '@/components/ui/card';
import { ragSamples } from '@/lib/fixtures/ai';
import { RagAssistant } from './rag-assistant';

export default function AiRagPage() {
  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="AI / RAG"
        title="Grounded BRD CAR WORLD assistant"
        description="Ask operational questions across sales playbooks, retention signals, anomaly events, and allocation recommendations with citations."
      />

      <RagAssistant initialSample={ragSamples[0]} />
    </div>
  );
}
