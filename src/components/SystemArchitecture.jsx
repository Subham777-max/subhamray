import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ShieldCheck, Cpu, Database, PlugsConnected } from '@phosphor-icons/react';

const BLUEPRINTS = [
  {
    id: 'hqconnect',
    label: 'Unified Multiplayer Workspace',
    project: 'HQ Connect',
    nodes: [
      {
        id: 'gateway',
        title: 'Workspace Gateway & Cmd+K',
        subtitle: 'RBAC & Permission Cache',
        Icon: ShieldCheck,
        boundary: 'Workspace-scoped RBAC checks invalidate cached tokens cleanly on role updates.',
        logic: 'Global Cmd+K index resolves cross-module commands across tasks, docs, and files.',
        guard: 'Strict tenant workspace boundaries isolate every team board, channel, and drive.',
        stack: ['Unified Auth', 'RBAC Cache', 'Global Cmd+K'],
      },
      {
        id: 'multiplayer',
        title: 'Multiplayer Sync Engine',
        subtitle: 'Kanban & Live Docs',
        Icon: PlugsConnected,
        boundary: 'Authoritative state reconciliation resolves concurrent board and document edits.',
        logic: 'Broadcasts collaborator presence cursors, board column moves, and doc diffs live.',
        guard: 'Optimistic local UI mutations roll back cleanly if permissions change mid-session.',
        stack: ['Multiplayer Sync', 'Presence Cursors', 'Linked Wiki Docs'],
      },
      {
        id: 'comms',
        title: 'Real-Time Comms & Media',
        subtitle: 'Channels & HD Video Rooms',
        Icon: Cpu,
        boundary: 'Authenticated room tokens gate voice huddles and HD video meeting rooms.',
        logic: 'Syncs unread channel mentions alongside recurring RRULE calendar series.',
        guard: 'Low-latency signaling keeps huddles and board updates responsive in one tab.',
        stack: ['WebRTC Video', 'Channels & Mentions', 'RRULE Scheduler'],
      },
      {
        id: 'drive-ai',
        title: 'Cloud Drive & Native AI',
        subtitle: 'Unified Context Layer',
        Icon: Database,
        boundary: 'Scoped workspace permissions govern both large file uploads and AI retrieval.',
        logic: 'Indexes linked project tasks, wiki pages, and drive assets for native workspace AI.',
        guard: 'Chunked resumable cloud uploads avoid blocking active board or chat threads.',
        stack: ['Cloud Drive', 'Workspace AI', 'Unified Context'],
      },
    ],
  },
  {
    id: 'supportdesk',
    label: 'Multi-Tenant RAG Pipeline',
    project: 'SupportDesk',
    nodes: [
      {
        id: 'widget',
        title: 'Cross-Origin Widget',
        subtitle: 'Signed Tenant Token',
        Icon: PlugsConnected,
        boundary: 'Validates origin allowlist + tenant workspace ID before opening stream.',
        logic: 'Captures customer query, session thread ID, and tenant metadata.',
        guard: 'Rate-limited public endpoint with zero cross-tenant state exposure.',
        stack: ['React Widget', 'Express Middleware', 'CORS Allowlist'],
      },
      {
        id: 'intent',
        title: 'Mistral Intent Router',
        subtitle: 'Tool vs Knowledge Decision',
        Icon: Cpu,
        boundary: 'Strict keyword and intent guardrails filter prompt-injection attempts.',
        logic: 'Classifies whether query requires live tenant API call or vector lookup.',
        guard: 'Confidence threshold triggers deterministic fallback to human escalation.',
        stack: ['Mistral AI', 'Node.js', 'Structured Tool Router'],
      },
      {
        id: 'vector',
        title: 'Pinecone Vector Index',
        subtitle: 'Namespace Isolation',
        Icon: Database,
        boundary: 'Every vector query is scoped strictly to the tenant namespace.',
        logic: 'Retrieves top-k semantic chunks from company knowledge base docs.',
        guard: 'Zero shared-namespace leakage across concurrent tenant workspaces.',
        stack: ['Pinecone', 'MongoDB', 'Tenant Namespaces'],
      },
      {
        id: 'handoff',
        title: 'Agent Escalation',
        subtitle: 'Workload Balancer',
        Icon: ShieldCheck,
        boundary: 'Authenticated dashboard session routes unresolved tickets.',
        logic: 'Assigns ticket to lowest-load online support engineer in real time.',
        guard: 'Preserves full AI conversation context for zero-repeat handoff.',
        stack: ['MongoDB', 'Load Balancer', 'React Dashboard'],
      },
    ],
  },
  {
    id: 'intelliimport',
    label: 'CSV-to-Zod LLM Engine',
    project: 'IntelliImport',
    nodes: [
      {
        id: 'upload',
        title: 'CSV Batch Chunker',
        subtitle: 'Streamed Ingestion',
        Icon: PlugsConnected,
        boundary: 'HTTP-only JWT cookie authenticates workspace import session.',
        logic: 'Splits arbitrary raw CSV files into bounded server-side row batches.',
        guard: 'Prevents memory spikes and LLM context-window overflows on large uploads.',
        stack: ['React 19', 'Node.js', 'Batch Streamer'],
      },
      {
        id: 'mapper',
        title: 'LangChain Mapper',
        subtitle: 'Semantic Alignment',
        Icon: Cpu,
        boundary: 'Prompts supply target schema keys without exposing stored CRM records.',
        logic: 'Infers semantic intent across messy headers like "Ph#" or "Corp".',
        guard: 'Deterministic temperature tuning paired with retry backoff.',
        stack: ['LangChain', 'Mistral AI', 'Prompt Templates'],
      },
      {
        id: 'zod',
        title: 'Zod Schema Gate',
        subtitle: 'Strict Contract Check',
        Icon: ShieldCheck,
        boundary: 'Rejects malformed LLM JSON before any database write runs.',
        logic: 'Parses every mapped lead record against strict TypeScript/Zod rules.',
        guard: 'Generates human-readable row diagnostics for rejected entries.',
        stack: ['Zod', 'Validation Pipeline', 'Error Reporter'],
      },
      {
        id: 'dual',
        title: 'Dual Paginated Store',
        subtitle: 'Cascading Integrity',
        Icon: Database,
        boundary: 'Valid leads and error logs persist cleanly per project collection.',
        logic: 'Serves independent server-paginated tables for clean and flagged rows.',
        guard: 'Atomic cascading delete cleans child records across collections.',
        stack: ['MongoDB', 'Express', 'Server Pagination'],
      },
    ],
  },
  {
    id: 'perplexity',
    label: 'WebSocket Search Synthesis',
    project: 'Perplexity',
    nodes: [
      {
        id: 'socket',
        title: 'Socket.IO Channel',
        subtitle: 'Bidirectional Room',
        Icon: PlugsConnected,
        boundary: 'JWT token verified during WebSocket handshake before room join.',
        logic: 'Maintains low-latency persistent stream between React 19 and Node.js.',
        guard: 'Heartbeat reconnection preserves active thread state on drops.',
        stack: ['Socket.IO', 'React 19', 'JWT Auth'],
      },
      {
        id: 'tavily',
        title: 'Tavily Web Grounding',
        subtitle: 'Live Citations',
        Icon: Database,
        boundary: 'Sanitizes user query before dispatching external search requests.',
        logic: 'Fetches current web snippets and source URLs to ground model context.',
        guard: 'Caps context payload length to protect token latency budgets.',
        stack: ['Tavily API', 'Context Ranker', 'Node.js'],
      },
      {
        id: 'models',
        title: 'Multi-Model Orchestrator',
        subtitle: 'Gemini & Mistral',
        Icon: Cpu,
        boundary: 'Unified adapter normalizes streaming chunks across model providers.',
        logic: 'Streams cited synthesis tokens directly into client message buffer.',
        guard: 'Provider abstraction allows instant failover without UI changes.',
        stack: ['LangChain', 'Google Gemini', 'Mistral AI'],
      },
      {
        id: 'history',
        title: 'Thread Persistence',
        subtitle: 'Optimistic History',
        Icon: ShieldCheck,
        boundary: 'User-scoped MongoDB queries isolate private chat histories.',
        logic: 'Commits finalized answers and source citations asynchronously.',
        guard: 'Keeps streaming UI unblocked while writing durable thread logs.',
        stack: ['MongoDB', 'Async Persistence', 'React State'],
      },
    ],
  },
];

export default function SystemArchitecture() {
  const [blueprintIndex, setBlueprintIndex] = useState(0);
  const [activeNodeIndex, setActiveNodeIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  const blueprint = BLUEPRINTS[blueprintIndex];
  const activeNode = blueprint.nodes[activeNodeIndex] || blueprint.nodes[0];

  const handleSelectBlueprint = (index) => {
    setBlueprintIndex(index);
    setActiveNodeIndex(0);
  };

  return (
    <section
      id="architecture"
      className="border-b border-[#FAF9F5]/[0.08] bg-[#1C1B19] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-6">
        <div className="mb-10 max-w-[44rem]">
          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#D97757]">
            Under The Hood
          </p>
          <h2 className="font-display mb-4 text-3xl font-bold tracking-[-0.03em] text-[#FAF9F5] sm:text-4xl lg:text-5xl">
            Interactive System Blueprints
          </h2>
          <p className="max-w-[58ch] text-base leading-relaxed text-[#B0AEA5]">
            Inspect how data, security boundaries, and LLM tool calls flow across my
            production architectures. Select any node to inspect its engineering contract.
          </p>
        </div>

        {/* Blueprint Switcher */}
        <div className="mb-8 flex flex-wrap gap-2">
          {BLUEPRINTS.map((bp, idx) => {
            const isSelected = idx === blueprintIndex;
            return (
              <button
                key={bp.id}
                type="button"
                onClick={() => handleSelectBlueprint(idx)}
                className={`relative rounded-[6px] border px-4 py-2.5 text-left text-xs font-medium transition-colors cursor-pointer sm:text-sm ${
                  isSelected
                    ? 'border-[#D97757] text-[#141413] font-semibold'
                    : 'border-[#FAF9F5]/14 bg-[#141413] text-[#B0AEA5] hover:border-[#FAF9F5]/30 hover:text-[#FAF9F5]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="blueprint-tab"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-[5px] bg-[#D97757]"
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <span>{bp.label}</span>
                  <span
                    className={`font-mono text-[11px] ${
                      isSelected ? 'text-[#141413]/75' : 'text-[#87857D]'
                    }`}
                  >
                    {bp.project}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Pipeline Canvas */}
        <div className="machined-panel rounded-[12px] border border-[#FAF9F5]/14 bg-[#141413] p-6 lg:p-10">
          <div className="relative">
            {/* Desktop Animated Signal Line behind nodes */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[38px] right-[12%] left-[12%] hidden h-[2px] lg:block"
            >
              <svg className="h-full w-full overflow-visible" preserveAspectRatio="none">
                <line
                  x1="0"
                  y1="1"
                  x2="100%"
                  y2="1"
                  stroke="rgba(250, 249, 245, 0.14)"
                  strokeWidth="2"
                />
                {!reduceMotion && (
                  <motion.line
                    x1="0"
                    y1="1"
                    x2="100%"
                    y2="1"
                    stroke="#D97757"
                    strokeWidth="2"
                    strokeDasharray="10 18"
                    animate={{ strokeDashoffset: [0, -56] }}
                    transition={{ repeat: Infinity, duration: 1.4, ease: 'linear' }}
                  />
                )}
              </svg>
            </div>

            {/* 4 Interactive Stage Nodes */}
            <div className="relative z-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
              {blueprint.nodes.map((node, idx) => {
                const Icon = node.Icon;
                const isActive = idx === activeNodeIndex;

                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setActiveNodeIndex(idx)}
                    onMouseEnter={() => setActiveNodeIndex(idx)}
                    className={`group flex flex-col items-start rounded-[12px] border p-5 text-left transition-all cursor-pointer ${
                      isActive
                        ? 'border-[#D97757] bg-[#252420] shadow-[0_12px_36px_rgba(217,119,87,0.12)]'
                        : 'border-[#FAF9F5]/12 bg-[#1C1B19] hover:border-[#FAF9F5]/28'
                    }`}
                  >
                    <div className="mb-4 flex w-full items-center justify-between">
                      <span
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-[6px] border transition-colors ${
                          isActive
                            ? 'border-[#D97757] bg-[#D97757] text-[#141413]'
                            : 'border-[#FAF9F5]/14 bg-[#141413] text-[#D97757]'
                        }`}
                      >
                        <Icon size={20} weight="regular" />
                      </span>
                      <span className="font-mono text-xs text-[#87857D]">
                        Stage {idx + 1}
                      </span>
                    </div>

                    <div className="font-display text-lg font-semibold tracking-tight text-[#FAF9F5]">
                      {node.title}
                    </div>
                    <div className="mt-1 font-mono text-xs text-[#B0AEA5]">
                      {node.subtitle}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Telemetry Inspector Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${blueprint.id}-${activeNode.id}`}
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 grid grid-cols-1 gap-6 rounded-[12px] border border-[#FAF9F5]/12 bg-[#1C1B19] p-6 lg:grid-cols-12"
            >
              <div className="lg:col-span-4">
                <div className="font-mono text-xs text-[#D97757]">
                  Active Node Telemetry
                </div>
                <h3 className="font-display mt-1 text-2xl font-bold tracking-tight text-[#FAF9F5]">
                  {activeNode.title}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {activeNode.stack.map((tech) => (
                    <span key={tech} className="tag-mono">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 lg:col-span-8">
                <div className="border-t border-[#FAF9F5]/10 pt-3 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-5">
                  <div className="mb-1.5 font-mono text-xs font-medium text-[#FAF9F5]">
                    Security Boundary
                  </div>
                  <p className="text-sm leading-relaxed text-[#B0AEA5]">
                    {activeNode.boundary}
                  </p>
                </div>

                <div className="border-t border-[#FAF9F5]/10 pt-3 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-5">
                  <div className="mb-1.5 font-mono text-xs font-medium text-[#FAF9F5]">
                    Orchestration Logic
                  </div>
                  <p className="text-sm leading-relaxed text-[#B0AEA5]">
                    {activeNode.logic}
                  </p>
                </div>

                <div className="border-t border-[#FAF9F5]/10 pt-3 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-5">
                  <div className="mb-1.5 font-mono text-xs font-medium text-[#FAF9F5]">
                    Reliability Guard
                  </div>
                  <p className="text-sm leading-relaxed text-[#B0AEA5]">
                    {activeNode.guard}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

