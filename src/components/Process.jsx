import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Plus, Minus } from '@phosphor-icons/react';

const PROCESS_CHAPTERS = [
  {
    id: 'schemas',
    title: 'Schema & Boundary Modeling',
    summary:
      'Every system begins by locking down tenant boundaries, API payloads, and strict runtime schemas before a single UI view is built.',
    stageTag: 'Contract Definition',
    previewTitle: 'Strict Runtime Validation Contract',
    rows: [
      { key: 'Tenant Scope', value: 'Workspace-isolated MongoDB + Pinecone namespaces' },
      { key: 'LLM Output Gate', value: 'Zod strict object parsing with zero raw JSON trust' },
      { key: 'Session Transport', value: 'HTTP-only signed JWT cookies + CORS allowlists' },
    ],
  },
  {
    id: 'ai-piping',
    title: 'Deterministic AI & API Piping',
    summary:
      'LLMs act as bounded orchestration nodes, backed by fallback heuristics, tool routing, and server-side batch chunking.',
    stageTag: 'Orchestration Layer',
    previewTitle: 'Bounded Execution Pipeline',
    rows: [
      { key: 'Batch Ingestion', value: 'Chunked CSV parsing prevents context overflows' },
      { key: 'Tool Guardrails', value: 'Keyword + intent checks gate external API actions' },
      { key: 'Multi-Model Failover', value: 'Unified Gemini and Mistral adapters via LangChain' },
    ],
  },
  {
    id: 'motion-ui',
    title: 'Tactile 60fps Interface Craft',
    summary:
      'Interfaces combine optimistic React 19 state, TanStack Query caching, and GPU-composited Motion physics that respect user intent.',
    stageTag: 'Interaction Engineering',
    previewTitle: 'Composited Motion & State Budget',
    rows: [
      { key: 'Render Isolation', value: 'MotionValues update transforms without React re-renders' },
      { key: 'Bundle Delivery', value: 'Route code splitting cut production load time by 30%' },
      { key: 'Accessibility', value: 'Full prefers-reduced-motion and keyboard focus parity' },
    ],
  },
  {
    id: 'delivery',
    title: 'Containerized Cloud Delivery',
    summary:
      'Services are packaged into deterministic Docker images and orchestrated cleanly for predictable scaling from local dev to cloud.',
    stageTag: 'Infrastructure',
    previewTitle: 'Portable Deployment Topology',
    rows: [
      { key: 'Runtime Parity', value: 'Multi-stage Docker builds mirror staging and production' },
      { key: 'Orchestration', value: 'Kubernetes pod scheduling with readiness health probes' },
      { key: 'Edge Hosting', value: 'Zero-downtime frontend previews and Git CI checks' },
    ],
  },
];

export default function Process() {
  const [activeId, setActiveId] = useState(PROCESS_CHAPTERS[0].id);
  const reduceMotion = useReducedMotion();

  const activeChapter =
    PROCESS_CHAPTERS.find((chapter) => chapter.id === activeId) || PROCESS_CHAPTERS[0];

  return (
    <section
      id="process"
      className="border-b border-[#FAF9F5]/[0.08] bg-[#1C1B19] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-6">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Fluid Accordion */}
          <div className="lg:col-span-6">
            <h2 className="font-display mb-3 text-3xl font-bold tracking-[-0.03em] text-[#FAF9F5] sm:text-4xl">
              How Systems Get Shipped
            </h2>
            <p className="mb-10 max-w-[48ch] text-base leading-relaxed text-[#B0AEA5]">
              A disciplined four-stage engineering cadence from boundary design to
              containerized production release.
            </p>

            <div className="border-t border-[#FAF9F5]/12">
              {PROCESS_CHAPTERS.map((chapter) => {
                const isOpen = chapter.id === activeId;
                return (
                  <div
                    key={chapter.id}
                    className="border-b border-[#FAF9F5]/12 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => setActiveId(chapter.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer"
                    >
                      <span
                        className={`font-display text-lg font-semibold tracking-tight transition-colors sm:text-xl ${
                          isOpen ? 'text-[#D97757]' : 'text-[#FAF9F5] hover:text-[#D97757]'
                        }`}
                      >
                        {chapter.title}
                      </span>
                      <span
                        className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] border transition-colors ${
                          isOpen
                            ? 'border-[#D97757] bg-[#D97757] text-[#141413]'
                            : 'border-[#FAF9F5]/16 bg-[#141413] text-[#B0AEA5]'
                        }`}
                      >
                        {isOpen ? <Minus size={14} weight="bold" /> : <Plus size={14} weight="bold" />}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pb-5 pr-8 text-sm leading-relaxed text-[#B0AEA5]">
                            {chapter.summary}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Morphing Architecture Preview Stage */}
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <div className="machined-panel rounded-[12px] border border-[#FAF9F5]/14 bg-[#141413] p-6 sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeChapter.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -10, scale: 0.98 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="mb-6 flex items-center justify-between border-b border-[#FAF9F5]/10 pb-4">
                    <div>
                      <div className="font-mono text-xs text-[#D97757]">
                        {activeChapter.stageTag}
                      </div>
                      <h3 className="font-display mt-1 text-2xl font-bold tracking-tight text-[#FAF9F5]">
                        {activeChapter.previewTitle}
                      </h3>
                    </div>
                  </div>

                  <div className="space-y-3.5">
                    {activeChapter.rows.map((row) => (
                      <div
                        key={row.key}
                        className="rounded-[6px] border border-[#FAF9F5]/10 bg-[#1C1B19] p-4"
                      >
                        <div className="font-mono text-xs text-[#D97757]">{row.key}</div>
                        <div className="mt-1 text-sm font-medium text-[#FAF9F5]">
                          {row.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

