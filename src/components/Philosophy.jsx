import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { animate, useInView, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from '@phosphor-icons/react';

const STATEMENT_WORDS =
  'Great engineering is not just backend throughput or frontend polish in isolation. It is the craft of uniting deterministic AI pipelines, resilient multi-tenant architectures, and tactile interfaces into software people trust immediately.'.split(
    ' '
  );

const METRICS = [
  { value: 5, suffix: '', label: 'Production SaaS & AI Platforms' },
  { value: 30, suffix: '%', label: 'Load Time Reduction Shipped in Production' },
  { value: 2, suffix: '', label: 'Multi-Model LLM Engines Orchestrated' },
  { value: 24, suffix: 'h', label: 'Direct Engineering Response Turnaround' },
];

function SpringCounter({ value, suffix, label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(reduceMotion ? value : 0);

  useEffect(() => {
    if (!inView || reduceMotion) return;

    const controls = animate(0, value, {
      duration: 1.35,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });

    return () => controls.stop();
  }, [inView, value, reduceMotion]);

  return (
    <div ref={ref} className="flex flex-col gap-2 border-l border-[#FAF9F5]/12 pl-5">
      <div className="font-display text-4xl font-bold tracking-tight text-[#FAF9F5] sm:text-5xl">
        <span>{reduceMotion ? value : display}</span>
        {suffix && <span className="text-[#D97757]">{suffix}</span>}
      </div>
      <p className="max-w-[24ch] text-sm leading-snug text-[#B0AEA5]">{label}</p>
    </div>
  );
}

export default function Philosophy({ onOpenResume }) {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || !sectionRef.current || !textRef.current) return;

    const ctx = gsap.context(() => {
      const words = Array.from(textRef.current.querySelectorAll('.fill-word'));
      if (!words.length) return;

      const updateColors = (progress) => {
        const cursorPos = progress * (words.length + 1);
        words.forEach((wordEl, idx) => {
          if (progress <= 0.01) {
            wordEl.style.color = '#484640';
          } else if (idx < Math.floor(cursorPos) - 1) {
            wordEl.style.color = '#FAF9F5';
          } else if (idx <= Math.ceil(cursorPos)) {
            wordEl.style.color = '#D97757';
          } else {
            wordEl.style.color = '#484640';
          }
        });
      };

      updateColors(0);

      ScrollTrigger.create({
        trigger: textRef.current,
        start: 'top 78%',
        end: 'bottom 48%',
        scrub: 0.35,
        onUpdate: (self) => updateColors(self.progress),
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reduceMotion]);

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="border-b border-[#FAF9F5]/[0.08] bg-[#141413] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-6">
        <div className="max-w-[62rem]">
          <h2 className="mb-6 font-mono text-xs font-medium text-[#D97757]">
            Engineering Philosophy
          </h2>
          <p
            ref={textRef}
            className="font-display text-2xl font-semibold tracking-[-0.03em] leading-[1.24] sm:text-4xl lg:text-[2.75rem]"
          >
            {STATEMENT_WORDS.map((word, index) => (
              <span
                key={`${word}-${index}`}
                className="fill-word inline-block mr-[0.27em] transition-colors duration-150"
                style={{ color: reduceMotion ? '#FAF9F5' : '#484640' }}
              >
                {word}
              </span>
            ))}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[#FAF9F5]/10 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {METRICS.map((metric) => (
            <SpringCounter
              key={metric.label}
              value={metric.value}
              suffix={metric.suffix}
              label={metric.label}
            />
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#FAF9F5]/10 pt-8">
          <p className="text-sm text-[#B0AEA5]">
            Focused on shipping reliable full-stack products and deterministic AI tooling.
          </p>
          <button
            type="button"
            onClick={onOpenResume}
            data-cursor="interactive"
            className="btn-secondary"
          >
            <span>View resume</span>
            <ArrowUpRight size={15} weight="bold" />
          </button>
        </div>
      </div>
    </section>
  );
}
