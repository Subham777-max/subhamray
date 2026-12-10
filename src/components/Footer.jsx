import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { ArrowUp } from '@phosphor-icons/react';

const FOOTER_LINKS = [
  { href: '#projects', label: 'Work' },
  { href: '#architecture', label: 'Systems' },
  { href: '#skills', label: 'Stack' },
  { href: '#process', label: 'Process' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const footerRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  });
  const wordmarkY = useTransform(scrollYProgress, [0, 1], [36, 0]);

  const scrollToTop = () => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden bg-[#141413] pt-10 pb-6"
    >
      <div className="mx-auto flex max-w-[1380px] flex-col items-start justify-between gap-6 px-6 pb-10 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3 font-mono text-xs text-[#B0AEA5]">
          <span className="font-semibold text-[#FAF9F5]">Subham Ray</span>
          <span aria-hidden="true">/</span>
          <span>© {year}</span>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium text-[#B0AEA5] no-underline transition-colors hover:text-[#D97757]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 rounded-[6px] border border-[#FAF9F5]/14 bg-[#1C1B19] px-3 py-1.5 font-mono text-xs text-[#B0AEA5] transition-colors hover:border-[#D97757] hover:text-[#FAF9F5] cursor-pointer"
        >
          <span>Back to top</span>
          <ArrowUp size={13} weight="bold" />
        </button>
      </div>

      {/* Monumental Edge-to-Edge Sculptural Wordmark */}
      <motion.div
        aria-hidden="true"
        style={reduceMotion ? undefined : { y: wordmarkY }}
        className="mx-auto max-w-[1380px] overflow-hidden border-t border-[#FAF9F5]/[0.08] px-6 pt-6"
      >
        <div className="font-display select-none text-center text-[11.5vw] font-bold tracking-[-0.05em] leading-[0.82] text-[#FAF9F5]/[0.07]">
          SUBHAM RAY
        </div>
      </motion.div>
    </footer>
  );
}
