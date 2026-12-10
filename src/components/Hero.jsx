import { useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
  useReducedMotion,
} from 'motion/react';
import { ArrowRight, ArrowUpRight } from '@phosphor-icons/react';
import MagneticButton from './MagneticButton';

const PREVIEW_SYSTEMS = [
  {
    id: 'hqconnect',
    label: 'HQ Connect',
    domain: 'hqconnect.xyz',
    subtitle: 'Founder · Unified Multiplayer Workspace',
    image: '/hqconnect.jpg',
    alt: 'HQ Connect unified workspace featuring Kanban boards, chat, multiplayer docs, video rooms, and cloud files',
    liveUrl: 'https://www.hqconnect.xyz/',
  },
  {
    id: 'supportdesk',
    label: 'SupportDesk',
    domain: 'support-desk.app',
    subtitle: 'Multi-Tenant RAG & Tool Engine',
    image: '/supportdesk.png',
    alt: 'SupportDesk multi-tenant AI support platform interface',
    liveUrl: null,
  },
  {
    id: 'intelliimport',
    label: 'IntelliImport',
    domain: 'intelli-import.app',
    subtitle: 'Zod-Validated LLM CSV Pipeline',
    image: '/aicrm.png',
    alt: 'IntelliImport AI-structured CRM lead import workspace',
    liveUrl: null,
  },
];

const HEADLINE_LINE_1 = ['Subham', 'Ray.'];
const HEADLINE_LINE_2 = [
  { word: 'Products', accent: false },
  { word: 'built', accent: false },
  { word: 'to', accent: false },
  { word: 'command.', accent: true },
];

export default function Hero({ introDone = true }) {
  const sectionRef = useRef(null);
  const cardRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  // Ambient hero spotlight tracking (zero React re-renders)
  const bgX = useMotionValue(520);
  const bgY = useMotionValue(320);
  const bgSpotlight = useMotionTemplate`radial-gradient(640px circle at ${bgX}px ${bgY}px, rgba(217, 119, 87, 0.12), transparent 72%)`;

  // 3D Parallax Tilt + Specular Glare for right showcase card
  const tiltRawX = useMotionValue(0);
  const tiltRawY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  const rotateX = useSpring(useTransform(tiltRawY, [-0.5, 0.5], [7, -7]), {
    stiffness: 220,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(tiltRawX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 220,
    damping: 26,
  });
  const glareBg = useMotionTemplate`radial-gradient(380px circle at ${glareX}% ${glareY}%, rgba(250, 249, 245, 0.14), transparent 65%)`;

  const handleSectionMove = (event) => {
    if (reduceMotion || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    bgX.set(event.clientX - rect.left);
    bgY.set(event.clientY - rect.top);
  };

  const handleCardMove = (event) => {
    if (reduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    tiltRawX.set(px - 0.5);
    tiltRawY.set(py - 0.5);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const handleCardLeave = () => {
    tiltRawX.set(0);
    tiltRawY.set(0);
    glareX.set(50);
    glareY.set(50);
  };

  const activePreview = PREVIEW_SYSTEMS[activeIndex];

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleSectionMove}
      className="relative flex min-h-[100dvh] items-center overflow-hidden border-b border-[#FAF9F5]/[0.08] pt-24 pb-12 lg:pb-16"
    >
      <div className="studio-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
      {!reduceMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: bgSpotlight }}
        />
      )}

      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: 4 Elements Max */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={introDone || reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#D97757]"
            >
              Founder of HQ Connect · Full-Stack &amp; AI Engineer
            </motion.p>

            {/* 3D Perspective Split-Word Reveal Headline */}
            <h1
              className="font-display text-5xl font-bold tracking-[-0.04em] leading-[1.03] text-[#FAF9F5] sm:text-6xl lg:text-[4.25rem]"
              style={{ perspective: '900px' }}
            >
              <span className="block pb-1">
                {HEADLINE_LINE_1.map((word, idx) => (
                  <span
                    key={word}
                    className="inline-block overflow-hidden align-bottom mr-[0.22em]"
                  >
                    <motion.span
                      className="inline-block"
                      style={{ transformOrigin: 'bottom center' }}
                      initial={reduceMotion ? false : { y: '115%', rotateX: -65, opacity: 0 }}
                      animate={
                        introDone || reduceMotion
                          ? { y: '0%', rotateX: 0, opacity: 1 }
                          : { y: '115%', rotateX: -65, opacity: 0 }
                      }
                      transition={{
                        duration: 0.72,
                        delay: 0.06 + idx * 0.07,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      {word}
                    </motion.span>
                  </span>
                ))}
              </span>

              <span className="block pb-1.5">
                {HEADLINE_LINE_2.map(({ word, accent }, idx) => (
                  <span
                    key={word}
                    className="inline-block overflow-hidden align-bottom mr-[0.22em]"
                  >
                    <motion.span
                      className={`inline-block ${accent ? 'text-[#D97757]' : 'text-[#B0AEA5]'}`}
                      style={{ transformOrigin: 'bottom center' }}
                      initial={reduceMotion ? false : { y: '115%', rotateX: -65, opacity: 0 }}
                      animate={
                        introDone || reduceMotion
                          ? { y: '0%', rotateX: 0, opacity: 1 }
                          : { y: '115%', rotateX: -65, opacity: 0 }
                      }
                      transition={{
                        duration: 0.72,
                        delay: 0.2 + idx * 0.065,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      {word}
                    </motion.span>
                  </span>
                ))}
              </span>
            </h1>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={introDone || reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.55, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-[52ch] text-base leading-relaxed text-[#B0AEA5] lg:text-lg"
            >
              Founder building HQ Connect alongside multi-tenant AI platforms,
              deterministic LLM pipelines, and cloud-native web systems in React and Node.js.
            </motion.p>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={introDone || reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.55, delay: 0.46, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <MagneticButton>
                <a href="#projects" className="btn-primary group">
                  <span>View selected work</span>
                  <ArrowRight
                    size={15}
                    weight="bold"
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </a>
              </MagneticButton>

              <a href="#contact" className="btn-secondary">
                <span>Start a conversation</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Spatial 3D Stage Featuring HQ Connect */}
          <div className="relative lg:col-span-6" style={{ perspective: '1200px' }}>
            {/* Architectural Crosshair Corner Registration Marks */}
            <span className="arch-crosshair absolute -top-3 -left-3 hidden sm:inline-block" aria-hidden="true" />
            <span className="arch-crosshair absolute -top-3 -right-3 hidden sm:inline-block" aria-hidden="true" />
            <span className="arch-crosshair absolute -bottom-3 -left-3 hidden sm:inline-block" aria-hidden="true" />
            <span className="arch-crosshair absolute -bottom-3 -right-3 hidden sm:inline-block" aria-hidden="true" />

            <motion.div
              ref={cardRef}
              onMouseMove={handleCardMove}
              onMouseLeave={handleCardLeave}
              initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.96 }}
              animate={
                introDone || reduceMotion
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 24, scale: 0.96 }
              }
              transition={{ duration: 0.8, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              style={
                reduceMotion
                  ? undefined
                  : { rotateX, rotateY, transformStyle: 'preserve-3d' }
              }
              className="machined-panel relative overflow-hidden rounded-[12px] border border-[#FAF9F5]/16 bg-[#1C1B19]"
            >
              {!reduceMotion && (
                <motion.div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20"
                  style={{ background: glareBg }}
                />
              )}

              {/* Switcher Bar (Outside Image Frame) */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#FAF9F5]/10 bg-[#252420]/75 px-3.5 py-2.5">
                <div className="flex items-center gap-1">
                  {PREVIEW_SYSTEMS.map((sys, idx) => {
                    const isSelected = idx === activeIndex;
                    return (
                      <button
                        key={sys.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className={`relative rounded-[6px] px-2.5 py-1 font-mono text-xs transition-colors cursor-pointer ${
                          isSelected
                            ? 'text-[#141413] font-semibold'
                            : 'text-[#B0AEA5] hover:text-[#FAF9F5]'
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="hero-preview-pill"
                            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                            className="absolute inset-0 rounded-[6px] bg-[#D97757]"
                          />
                        )}
                        <span className="relative z-10">{sys.label}</span>
                      </button>
                    );
                  })}
                </div>

                <span className="hidden font-mono text-[11px] text-[#87857D] sm:inline">
                  {activePreview.domain}
                </span>
              </div>

              {/* Real Product Screenshot Surface */}
              <a
                href={activePreview.liveUrl || '#projects'}
                target={activePreview.liveUrl ? '_blank' : undefined}
                rel={activePreview.liveUrl ? 'noreferrer' : undefined}
                data-cursor="view"
                aria-label={
                  activePreview.liveUrl
                    ? `Visit ${activePreview.label} live at ${activePreview.domain}`
                    : `Explore ${activePreview.label} case study`
                }
                className="block aspect-[16/10] w-full overflow-hidden bg-[#141413]"
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activePreview.id}
                    src={activePreview.image}
                    alt={activePreview.alt}
                    fetchPriority="high"
                    decoding="async"
                    initial={reduceMotion ? false : { opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduceMotion ? undefined : { opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full w-full object-cover object-top"
                  />
                </AnimatePresence>
              </a>

              {/* 3D Depth Caption Footer */}
              <div
                style={reduceMotion ? undefined : { transform: 'translateZ(20px)' }}
                className="flex items-center justify-between gap-4 border-t border-[#FAF9F5]/10 bg-[#1C1B19] px-4 py-3.5"
              >
                <div className="min-w-0">
                  <div className="font-display truncate text-sm font-semibold text-[#FAF9F5]">
                    {activePreview.label}
                  </div>
                  <div className="truncate font-mono text-xs text-[#B0AEA5]">
                    {activePreview.subtitle}
                  </div>
                </div>

                {activePreview.liveUrl ? (
                  <a
                    href={activePreview.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-[6px] border border-[#D97757]/55 bg-[#D97757]/14 px-3 py-1.5 font-mono text-xs font-medium text-[#FAF9F5] no-underline transition-colors hover:bg-[#D97757] hover:text-[#141413]"
                  >
                    <span>Launch live</span>
                    <ArrowUpRight size={13} weight="bold" />
                  </a>
                ) : (
                  <a
                    href="#projects"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-[6px] border border-[#FAF9F5]/16 bg-[#FAF9F5]/[0.04] px-3 py-1.5 font-mono text-xs text-[#FAF9F5] no-underline transition-colors hover:border-[#D97757] hover:text-[#D97757]"
                  >
                    <span>Inspect</span>
                    <ArrowUpRight size={13} weight="bold" />
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
