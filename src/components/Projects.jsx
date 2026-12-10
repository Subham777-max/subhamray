import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowUpRight, GithubLogo, X, Books, LockSimple } from '@phosphor-icons/react';
import MagneticButton from './MagneticButton';

const FEATURED_PROJECT = {
  id: 'hqconnect',
  category: 'Founder & Product Engineer · Featured SaaS',
  title: 'HQ Connect',
  summary:
    'Unified multiplayer workspace replacing fragmented team stacks with native Kanban boards, collaborative docs, real-time messaging, HD video rooms, cloud drive, and workspace AI.',
  overview:
    'Founded and engineered HQ Connect as a single-pane operating system for modern product teams. Every module shares one permission model and real-time sync fabric so Kanban tasks, multiplayer documents, chat channels, recurring video meetings, and cloud files stay natively linked without context switching.',
  image: '/hqconnect.jpg',
  tags: [
    'Multiplayer Sync',
    'Kanban & Docs',
    'HD Video Rooms',
    'Cloud Drive',
    'Workspace AI',
    'Full-Stack SaaS',
  ],
  highlights: [
    'Real-time multiplayer cursor presence and concurrent Kanban / Docs sync',
    'Permission-aware token cache invalidation across workspace roles',
    'Native channels, voice huddles, HD video rooms, and RRULE meeting series',
    'Unified Cmd+K action palette spanning tasks, docs, files, and AI',
  ],
  challenges: [
    'Invalidating cached document and task tokens cleanly when workspace RBAC roles update',
    'Synchronizing unread mentions, recurring RRULE schedules, and live presence at low latency',
    'Handling large cloud drive uploads alongside multiplayer document edits in one shell',
  ],
  liveUrl: 'https://www.hqconnect.xyz/',
  githubUrl: null,
};

const ARCHIVE_PROJECTS = [
  {
    id: 1,
    category: 'Multi-Tenant AI SaaS',
    title: 'SupportDesk',
    summary:
      'Multi-tenant customer support platform pairing an embeddable cross-origin chat widget with Mistral AI tool execution and Pinecone RAG.',
    overview:
      'SupportDesk operates as an automated first-line support pipeline with strict tenant data isolation. Incoming widget messages are routed through Mistral AI intent detection, which either executes tenant-configured external API actions (such as order lookups) or retrieves grounded answers from Pinecone vector indexes before load-balancing escalations to human agents.',
    image: '/supportdesk.png',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Pinecone', 'Mistral AI'],
    highlights: [
      'Workspace-scoped multi-tenant isolation across API and vector layers',
      'RAG retrieval combined with external tenant API tool calling',
      'Load-balanced escalation routing to available human agents',
    ],
    challenges: [
      'Enforcing strict tenant boundary checks across shared vector and MongoDB queries',
      'Guarding LLM tool invocation with deterministic keyword and intent checks',
      'Authenticating cross-origin embeddable widgets without leaking session tokens',
    ],
    liveUrl: 'https://support-desk-one-lilac.vercel.app/',
    githubUrl: 'https://github.com/Support-Desk-S/Support_Desk',
  },
  {
    id: 2,
    category: 'LLM Data Pipeline',
    title: 'IntelliImport',
    summary:
      'Full-stack CRM lead ingestion engine that chunks raw unstructured CSV files and maps them into strict Zod-validated schemas via LangChain.',
    overview:
      'IntelliImport eliminates brittle manual CSV column mapping. Uploaded datasets are batched on the Node.js server and processed through LangChain and Mistral AI against strict Zod output contracts, rejecting malformed records with actionable row-level diagnostics across dual paginated data tables.',
    image: '/aicrm.png',
    tags: ['React 19', 'Node.js', 'Express', 'MongoDB', 'LangChain', 'Zod'],
    highlights: [
      'Semantic CSV header mapping enforced with strict Zod schemas',
      'Chunked server-side batch ingestion for large lead imports',
      'Dual independent server-paginated tables and cascading deletes',
    ],
    challenges: [
      'Guaranteeing deterministic JSON outputs from probabilistic LLM responses',
      'Coordinating independent server-side pagination states across dual views',
      'Maintaining transactional integrity across multi-collection cascading deletes',
    ],
    liveUrl: 'https://intelli-import.vercel.app',
    githubUrl: 'https://github.com/Subham777-max/IntelliImport',
  },
  {
    id: 3,
    category: 'Real-Time AI Search',
    title: 'Perplexity',
    summary:
      'WebSocket-driven multi-model conversational search platform uniting Gemini, Mistral AI, and live Tavily web retrieval with persistent history.',
    overview:
      'Perplexity streams context-aware, web-grounded answers over persistent Socket.IO channels. Users can switch between Google Gemini and Mistral AI while grounding responses with real-time Tavily internet search, backed by JWT-authenticated sessions and MongoDB conversation persistence.',
    image: '/perplexity.png',
    tags: ['React 19', 'Node.js', 'Socket.IO', 'LangChain', 'MongoDB', 'Tavily API'],
    highlights: [
      'Low-latency token streaming over persistent Socket.IO connections',
      'Unified multi-model orchestration across Gemini and Mistral AI',
      'Live web retrieval synthesis with persistent thread history',
    ],
    challenges: [
      'Synchronizing streaming WebSocket chunks with optimistic React 19 UI state',
      'Injecting real-time search citations without bloating prompt context windows',
      'Managing authenticated socket rooms and multi-turn conversation state',
    ],
    liveUrl: null,
    githubUrl: 'https://github.com/Subham777-max/Perplexity',
  },
  {
    id: 4,
    category: 'Cached Content Platform',
    title: 'News24',
    summary:
      'High-responsiveness news reader engineered with TanStack Query stale-while-revalidate caching, real-time filtering, and offline bookmarking.',
    overview:
      'News24 delivers instant topic switching and search over external GNews endpoints by pairing TanStack Query caching policies with optimistic bookmark persistence and system-aware dark theming.',
    image: '/news24.png',
    tags: ['React', 'Tailwind CSS', 'TanStack Query', 'GNews API'],
    highlights: [
      'Stale-while-revalidate query caching to stay within external API quotas',
      'Infinite feed pagination with debounced full-text filtering',
      'Optimistic local bookmark synchronization',
    ],
    challenges: [
      'Minimizing redundant network requests under strict third-party rate limits',
      'Keeping scroll position and pagination cursors stable across category switches',
    ],
    liveUrl: 'https://news-fix.vercel.app/',
    githubUrl: 'https://github.com/Subham777-max/News24',
  },
];

function CaseStudyDrawer({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const handleEsc = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} case study`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          data-lenis-prevent="true"
          className="fixed inset-0 z-[220] flex justify-end bg-[#141413]/85 backdrop-blur-md"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: '0%' }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="h-full w-full max-w-2xl overflow-y-auto border-l border-[#FAF9F5]/16 bg-[#1C1B19] shadow-2xl sm:rounded-l-[12px]"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#FAF9F5]/10 bg-[#1C1B19]/95 px-6 py-4 backdrop-blur-md">
              <div>
                <div className="font-mono text-xs text-[#D97757]">{project.category}</div>
                <h3 className="font-display text-2xl font-semibold tracking-tight text-[#FAF9F5]">
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study drawer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-[6px] border border-[#FAF9F5]/18 bg-[#252420] text-[#B0AEA5] transition-colors hover:border-[#D97757] hover:text-[#FAF9F5] cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="space-y-7 p-6 sm:p-8">
              <div className="overflow-hidden rounded-[12px] border border-[#FAF9F5]/12 bg-[#141413]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="max-h-[340px] w-full object-cover object-top"
                />
              </div>

              <div>
                <h4 className="mb-2 text-sm font-semibold text-[#FAF9F5]">System Overview</h4>
                <p className="text-sm leading-relaxed text-[#B0AEA5]">{project.overview}</p>
              </div>

              <div className="grid grid-cols-1 gap-6 border-t border-[#FAF9F5]/10 pt-6 md:grid-cols-2">
                <div>
                  <h4 className="mb-3 text-sm font-semibold text-[#FAF9F5]">
                    Architecture Highlights
                  </h4>
                  <ul className="space-y-2.5">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex gap-2.5 text-sm leading-relaxed text-[#B0AEA5]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-[2px] bg-[#D97757]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="mb-3 text-sm font-semibold text-[#FAF9F5]">
                    Engineering Challenges Solved
                  </h4>
                  <ul className="space-y-2.5">
                    {project.challenges.map((challenge) => (
                      <li
                        key={challenge}
                        className="flex gap-2.5 text-sm leading-relaxed text-[#B0AEA5]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-[2px] bg-[#87857D]" />
                        <span>{challenge}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="border-t border-[#FAF9F5]/10 pt-5">
                <div className="mb-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag-mono">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-primary !py-2.5 !px-4 !text-xs"
                    >
                      <span>Live deployment</span>
                      <ArrowUpRight size={14} weight="bold" />
                    </a>
                  )}
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-secondary !py-2.5 !px-4 !text-xs"
                    >
                      <GithubLogo size={15} />
                      <span>Source code</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-[6px] border border-[#FAF9F5]/14 bg-[#252420] px-3.5 py-2 font-mono text-xs text-[#B0AEA5]">
                      <LockSimple size={14} className="text-[#D97757]" />
                      <span>Private production repository</span>
                    </span>
                  )}
                </div>
              </div>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ProjectCard({ project, onOpen }) {
  return (
    <article className="machined-panel group flex h-full w-full flex-col overflow-hidden rounded-[12px] border border-[#FAF9F5]/14 bg-[#1C1B19] lg:grid lg:grid-cols-12">
      <div className="border-b border-[#FAF9F5]/10 bg-[#141413] lg:col-span-7 lg:border-r lg:border-b-0">
        <div
          onClick={() => onOpen(project)}
          data-cursor="view"
          role="button"
          tabIndex={0}
          onKeyDown={(event) => event.key === 'Enter' && onOpen(project)}
          aria-label={`Open case study for ${project.title}`}
          className="aspect-[16/10] h-full w-full cursor-pointer overflow-hidden"
        >
          <img
            src={project.image}
            alt={`${project.title} application interface`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </div>
      </div>

      <div className="flex flex-col justify-between gap-5 p-6 sm:p-8 lg:col-span-5">
        <div className="space-y-3.5">
          <div>
            <div className="mb-1 font-mono text-xs text-[#D97757]">{project.category}</div>
            <h3 className="font-display text-2xl font-bold tracking-tight text-[#FAF9F5] lg:text-3xl">
              {project.title}
            </h3>
          </div>

          <p className="text-sm leading-relaxed text-[#B0AEA5]">{project.summary}</p>

          <ul className="space-y-2 border-t border-[#FAF9F5]/10 pt-3.5">
            {project.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex gap-2.5 text-xs leading-relaxed text-[#B0AEA5]"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-[2px] bg-[#D97757]" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span key={tag} className="tag-mono">
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2.5 border-t border-[#FAF9F5]/10 pt-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-primary !py-2 !px-3.5 !text-xs"
              >
                <span>Live deployment</span>
                <ArrowUpRight size={14} weight="bold" />
              </a>
            )}
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary !py-2 !px-3.5 !text-xs"
              >
                <GithubLogo size={15} />
                <span>Source code</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-[6px] border border-[#FAF9F5]/12 bg-[#141413] px-3 py-2 font-mono text-[11px] text-[#B0AEA5]">
                <LockSimple size={13} className="text-[#D97757]" />
                <span>Private codebase</span>
              </span>
            )}
            <button
              type="button"
              onClick={() => onOpen(project)}
              className="inline-flex items-center gap-1.5 rounded-[6px] px-2.5 py-2 text-xs font-medium text-[#B0AEA5] transition-colors hover:bg-[#FAF9F5]/[0.05] hover:text-[#FAF9F5] cursor-pointer"
            >
              <Books size={14} />
              <span>Deep dive</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const archiveWrapRef = useRef(null);
  const trackRef = useRef(null);
  const progressBarRef = useRef(null);
  const [selected, setSelected] = useState(null);
  const [activeSlide, setActiveSlide] = useState(1);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || !archiveWrapRef.current || !trackRef.current) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const trackEl = trackRef.current;
      const getDistance = () => Math.max(0, trackEl.scrollWidth - window.innerWidth);

      gsap.to(trackEl, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: archiveWrapRef.current,
          start: 'top top',
          end: () => `+=${getDistance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${self.progress})`;
            }
            const nextSlide = Math.min(
              ARCHIVE_PROJECTS.length,
              Math.max(1, Math.round(self.progress * (ARCHIVE_PROJECTS.length - 1)) + 1)
            );
            setActiveSlide((prev) => (prev === nextSlide ? prev : nextSlide));
          },
        },
      });
    });

    const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(rafId);
      mm.revert();
    };
  }, [reduceMotion]);

  return (
    <section
      id="projects"
      className="relative overflow-hidden border-b border-[#FAF9F5]/[0.08] bg-[#141413]"
    >
      {/* Act I: Flagship Product Spotlight (HQ Connect) */}
      <div className="mx-auto max-w-[1380px] px-6 pt-20 pb-14 lg:pt-28 lg:pb-16">
        <div className="mb-10 max-w-[44rem]">
          <p className="mb-2.5 font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#D97757]">
            Selected Engineering Work
          </p>
          <h2 className="font-display mb-3 text-3xl font-bold tracking-[-0.035em] text-[#FAF9F5] sm:text-4xl lg:text-5xl">
            Flagship &amp; Shipped Systems
          </h2>
          <p className="max-w-[58ch] text-base leading-relaxed text-[#B0AEA5]">
            Leading with HQ Connect, my founder-built multiplayer collaboration suite,
            followed by full-stack AI and real-time engineering builds.
          </p>
        </div>

        <motion.article
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="machined-panel relative overflow-hidden rounded-[12px] border border-[#D97757]/40 bg-[radial-gradient(ellipse_at_top_left,rgba(217,119,87,0.14),rgba(28,27,25,1)_58%)]"
        >
          {/* Top Flagship Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#FAF9F5]/10 bg-[#252420]/70 px-6 py-3.5">
            <div className="flex items-center gap-3">
              <span className="rounded-[6px] bg-[#D97757] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#141413]">
                Featured Flagship
              </span>
              <span className="font-mono text-xs text-[#FAF9F5]">
                Founder &amp; Product Engineer
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-[6px] border border-[#FAF9F5]/14 bg-[#141413] px-2.5 py-1 font-mono text-[11px] text-[#B0AEA5]">
                <LockSimple size={12} className="text-[#D97757]" />
                <span>Private codebase</span>
              </span>
              <a
                href={FEATURED_PROJECT.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-xs text-[#D97757] no-underline hover:underline"
              >
                hqconnect.xyz
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Flagship Product Visual */}
            <div className="border-b border-[#FAF9F5]/10 bg-[#141413] p-4 sm:p-6 lg:col-span-7 lg:border-r lg:border-b-0">
              <div
                onClick={() => setSelected(FEATURED_PROJECT)}
                data-cursor="view"
                role="button"
                tabIndex={0}
                onKeyDown={(event) => event.key === 'Enter' && setSelected(FEATURED_PROJECT)}
                aria-label="Open HQ Connect architecture notes"
                className="group aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-[8px] border border-[#FAF9F5]/12"
              >
                <img
                  src={FEATURED_PROJECT.image}
                  alt="HQ Connect unified multiplayer workspace interface"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                />
              </div>
            </div>

            {/* Flagship Product Spec */}
            <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-5">
              <div className="space-y-4">
                <div>
                  <div className="mb-1.5 font-mono text-xs text-[#D97757]">
                    Unified Collaboration SaaS
                  </div>
                  <h3 className="font-display text-3xl font-bold tracking-tight text-[#FAF9F5] lg:text-4xl">
                    {FEATURED_PROJECT.title}
                  </h3>
                </div>

                <p className="text-sm leading-relaxed text-[#B0AEA5]">
                  {FEATURED_PROJECT.summary}
                </p>

                <ul className="space-y-2.5 border-t border-[#FAF9F5]/10 pt-4">
                  {FEATURED_PROJECT.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex gap-2.5 text-xs leading-relaxed text-[#FAF9F5]/90"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-[2px] bg-[#D97757]" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-5">
                <div className="flex flex-wrap gap-1.5">
                  {FEATURED_PROJECT.tags.map((tag) => (
                    <span key={tag} className="tag-mono">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 border-t border-[#FAF9F5]/10 pt-5">
                  <MagneticButton>
                    <a
                      href={FEATURED_PROJECT.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-primary !py-2.5 !px-4 !text-xs"
                    >
                      <span>Launch hqconnect.xyz</span>
                      <ArrowUpRight size={14} weight="bold" />
                    </a>
                  </MagneticButton>
                  <button
                    type="button"
                    onClick={() => setSelected(FEATURED_PROJECT)}
                    className="btn-secondary !py-2.5 !px-4 !text-xs"
                  >
                    <Books size={14} />
                    <span>Architecture deep dive</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.article>
      </div>

      {/* Act II: Pinned Horizontal Gallery for Shipped Engineering Archive */}
      <div
        ref={archiveWrapRef}
        className="border-t border-[#FAF9F5]/[0.08] bg-[#141413]"
      >
        <div className="mx-auto flex max-w-[1380px] flex-col justify-between px-6 pt-14 pb-16 lg:h-[100dvh] lg:max-w-none lg:px-0 lg:pt-24 lg:pb-10">
          <div className="mx-auto flex w-full max-w-[1380px] flex-col justify-between gap-4 lg:flex-row lg:items-end lg:px-6">
            <div>
              <div className="font-mono text-xs text-[#D97757]">
                Engineering Archive
              </div>
              <h3 className="font-display mt-1 text-2xl font-bold tracking-tight text-[#FAF9F5] sm:text-3xl">
                AI Platforms &amp; Real-Time Builds
              </h3>
            </div>

            <div className="hidden items-center gap-4 lg:flex">
              <span className="font-mono text-xs text-[#B0AEA5]">
                {String(activeSlide).padStart(2, '0')} /{' '}
                {String(ARCHIVE_PROJECTS.length).padStart(2, '0')}
              </span>
              <div className="h-[3px] w-36 overflow-hidden rounded-[6px] bg-[#FAF9F5]/12">
                <div
                  ref={progressBarRef}
                  className="h-full w-full origin-left bg-[#D97757]"
                  style={{ transform: 'scaleX(0)' }}
                />
              </div>
            </div>
          </div>

          <div
            ref={trackRef}
            className="mt-8 flex flex-col gap-8 lg:mt-0 lg:flex-row lg:items-center lg:gap-8 lg:pl-[max(1.5rem,calc((100vw-1380px)/2+1.5rem))] lg:pr-[10vw]"
          >
            {ARCHIVE_PROJECTS.map((project) => (
              <div
                key={project.id}
                className="w-full shrink-0 lg:w-[78vw] lg:max-w-[1020px]"
              >
                <ProjectCard project={project} onOpen={setSelected} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <CaseStudyDrawer project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
