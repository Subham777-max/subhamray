import { useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from '@phosphor-icons/react';

const STACK_DOMAINS = [
  {
    id: 'ai',
    title: 'Applied AI & LLM Orchestration',
    description:
      'Production RAG retrieval, deterministic schema enforcement, and multi-model tool calling.',
    span: 'sm:col-span-2',
    surfaceClass:
      'bg-[radial-gradient(ellipse_at_top_right,rgba(217,119,87,0.14),rgba(28,27,25,1)_68%)] border-[#FAF9F5]/16',
    items: [
      { name: 'LangChain', slug: 'langchain', role: 'Agent & chain orchestration' },
      { name: 'Mistral AI', slug: 'mistralai', role: 'Intent & schema extraction' },
      { name: 'Google Gemini', slug: 'googlegemini', role: 'Multi-modal inference' },
      { name: 'Pinecone', slug: null, role: 'Tenant vector indexing' },
      { name: 'Zod', slug: 'zod', role: 'Strict LLM JSON contracts' },
      { name: 'Tavily API', slug: null, role: 'Real-time search grounding' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    description:
      'Component systems engineered for predictable state, code-split bundles, and smooth motion.',
    span: '',
    surfaceClass: 'bg-[#1C1B19] border-[#FAF9F5]/12',
    items: [
      { name: 'React 19', slug: 'react', role: 'UI architecture' },
      { name: 'TypeScript', slug: 'typescript', role: 'Type-safe interfaces' },
      { name: 'Tailwind CSS', slug: 'tailwindcss', role: 'Design tokens & layout' },
      { name: 'TanStack Query', slug: 'reactquery', role: 'Cache & server state' },
      { name: 'Redux Toolkit', slug: 'redux', role: 'Complex client state' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Real-Time Systems',
    description:
      'Scalable REST APIs, multi-tenant data isolation, and low-latency bidirectional transport.',
    span: '',
    surfaceClass: 'bg-[#1C1B19] border-[#FAF9F5]/12',
    items: [
      { name: 'Node.js', slug: 'nodedotjs', role: 'Server runtime' },
      { name: 'Express.js', slug: 'express', role: 'API routing & middleware' },
      { name: 'Socket.IO', slug: 'socketdotio', role: 'Streaming WebSockets' },
      { name: 'MongoDB', slug: 'mongodb', role: 'Document & tenant storage' },
      { name: 'JWT Auth', slug: 'jsonwebtokens', role: 'HTTP-only session security' },
    ],
  },
  {
    id: 'infra',
    title: 'Cloud & Container Infrastructure',
    description:
      'Reproducible builds, container orchestration, and automated deployment pipelines.',
    span: 'sm:col-span-2',
    surfaceClass: 'studio-grid bg-[#1C1B19] border-[#FAF9F5]/16',
    items: [
      { name: 'Docker', slug: 'docker', role: 'Containerized services' },
      { name: 'Kubernetes', slug: 'kubernetes', role: 'Workload orchestration' },
      { name: 'Linux', slug: 'linux', role: 'Production environments' },
      { name: 'Git & GitHub', slug: 'git', role: 'Version control & CI' },
      { name: 'Vercel', slug: 'vercel', role: 'Edge deployments' },
    ],
  },
];

function TechLogo({ name, slug }) {
  if (!slug) {
    return (
      <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[6px] border border-[#D97757]/40 bg-[#D97757]/12 font-mono text-[10px] font-semibold text-[#D97757]">
        {name.slice(0, 2).toUpperCase()}
      </span>
    );
  }

  return (
    <img
      src={`https://cdn.simpleicons.org/${slug}/FAF9F5`}
      alt=""
      aria-hidden="true"
      width="16"
      height="16"
      loading="lazy"
      className="h-4 w-4 shrink-0 opacity-85"
      onError={(event) => {
        event.currentTarget.style.display = 'none';
      }}
    />
  );
}

/**
 * Multi-card cursor-tracking radial spotlight bento (Animation Handbook Famous Effect).
 * Updates CSS custom properties directly via rAF so React never re-renders on pointer move.
 */
export default function Skills() {
  const gridRef = useRef(null);
  const rafRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const handlePointerMove = (event) => {
    if (reduceMotion || !gridRef.current) return;
    const { clientX, clientY } = event;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    rafRef.current = requestAnimationFrame(() => {
      if (!gridRef.current) return;
      const tiles = gridRef.current.querySelectorAll('.spotlight-tile');
      tiles.forEach((tile) => {
        const rect = tile.getBoundingClientRect();
        tile.style.setProperty('--spot-x', `${clientX - rect.left}px`);
        tile.style.setProperty('--spot-y', `${clientY - rect.top}px`);
      });
    });
  };

  return (
    <section
      id="skills"
      className="border-b border-[#FAF9F5]/[0.08] bg-[#141413] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Sticky Left Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
            <h2 className="font-display mb-4 text-3xl font-bold tracking-[-0.03em] text-[#FAF9F5] sm:text-4xl">
              Production Stack
            </h2>
            <p className="mb-6 max-w-[36ch] text-base leading-relaxed text-[#B0AEA5]">
              Technologies chosen for end-to-end type safety, deterministic AI execution,
              and portable container deployments across cloud environments.
            </p>
            <a
              href="https://github.com/Subham777-max"
              target="_blank"
              rel="noreferrer"
              className="btn-secondary !py-2.5 !px-4 !text-xs"
            >
              <span>Explore repositories</span>
              <ArrowUpRight size={14} weight="bold" />
            </a>
          </div>

          {/* Right Bento Matrix */}
          <div
            ref={gridRef}
            onMouseMove={handlePointerMove}
            className="spotlight-group grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8"
          >
            {STACK_DOMAINS.map((domain, index) => (
              <motion.div
                key={domain.id}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`spotlight-tile machined-panel rounded-[12px] border p-6 lg:p-7 ${domain.span} ${domain.surfaceClass}`}
              >
                <div className="relative z-10">
                  <div className="mb-5">
                    <h3 className="font-display mb-1.5 text-xl font-semibold tracking-tight text-[#FAF9F5]">
                      {domain.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#B0AEA5]">
                      {domain.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {domain.items.map((item) => (
                      <div
                        key={item.name}
                        className="flex items-center gap-3 rounded-[6px] border border-[#FAF9F5]/[0.09] bg-[#141413]/85 px-3.5 py-2.5 transition-colors hover:border-[#D97757]/55"
                      >
                        <TechLogo name={item.name} slug={item.slug} />
                        <div className="min-w-0">
                          <div className="truncate text-sm font-medium text-[#FAF9F5]">
                            {item.name}
                          </div>
                          <div className="truncate font-mono text-[11px] text-[#87857D]">
                            {item.role}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
