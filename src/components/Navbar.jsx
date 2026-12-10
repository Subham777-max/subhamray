import { useState, useEffect } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
  useReducedMotion,
} from 'motion/react';
import { GithubLogo, ArrowUpRight } from '@phosphor-icons/react';
import MagneticButton from './MagneticButton';

const NAV_LINKS = [
  { href: '#projects', label: 'Work' },
  { href: '#architecture', label: 'Systems' },
  { href: '#skills', label: 'Stack' },
  { href: '#process', label: 'Process' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar({ onOpenResume }) {
  const [isFloating, setIsFloating] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [hoveredHref, setHoveredHref] = useState(null);
  const reduceMotion = useReducedMotion();

  const { scrollY, scrollYProgress } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    const floating = latest > 36;
    if (floating !== isFloating) setIsFloating(floating);

    if (latest > 420 && latest > prev + 4) {
      if (!isCompact) setIsCompact(true);
    } else if (latest < prev - 4 || latest <= 180) {
      if (isCompact) setIsCompact(false);
    }
  });

  useEffect(() => {
    const ids = NAV_LINKS.map((link) => link.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: 0.05 }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <div className="pointer-events-none fixed top-0 left-0 right-0 z-[100] flex justify-center px-4 pt-3 sm:px-6">
        <motion.header
          layout
          onMouseEnter={() => setIsCompact(false)}
          animate={
            reduceMotion
              ? undefined
              : {
                  y: isCompact && !mobileOpen ? -4 : 0,
                  scale: isCompact && !mobileOpen ? 0.985 : 1,
                }
          }
          transition={{ type: 'spring', stiffness: 340, damping: 30 }}
          className={`pointer-events-auto flex h-[58px] w-full items-center justify-between transition-[max-width,background-color,border-color,border-radius,box-shadow,padding] duration-300 ${
            isFloating
              ? 'max-w-[1000px] rounded-[12px] border border-[#FAF9F5]/14 bg-[#1C1B19]/88 px-3.5 shadow-[inset_0_1px_0_rgba(250,249,245,0.12),0_20px_50px_rgba(0,0,0,0.62)] backdrop-blur-2xl'
              : 'max-w-[1380px] rounded-[6px] border border-transparent bg-transparent px-2'
          }`}
        >
          {/* Left: Scroll-Dial SR Mark + Identity */}
          <div className="flex items-center gap-3">
            <a
              href="#home"
              className="flex items-center gap-2.5 text-[#FAF9F5] no-underline transition-opacity hover:opacity-90"
            >
              <span className="relative inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] bg-[#1C1B19]">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 36 36"
                  className="absolute inset-0 h-full w-full -rotate-90"
                >
                  <rect
                    x="2"
                    y="2"
                    width="32"
                    height="32"
                    rx="6"
                    fill="none"
                    stroke="rgba(250, 249, 245, 0.14)"
                    strokeWidth="1.5"
                  />
                  <motion.rect
                    x="2"
                    y="2"
                    width="32"
                    height="32"
                    rx="6"
                    fill="none"
                    stroke="#D97757"
                    strokeWidth="2"
                    style={reduceMotion ? undefined : { pathLength: scrollYProgress }}
                  />
                </svg>
                <span className="font-mono text-[11px] font-semibold text-[#D97757]">
                  SR
                </span>
              </span>

              <span className="font-display text-sm font-semibold tracking-tight whitespace-nowrap">
                Subham Ray
              </span>
            </a>

            {!isFloating && (
              <a
                href="#projects"
                className="hidden items-center gap-1.5 rounded-[6px] border border-[#D97757]/30 bg-[#D97757]/10 px-2.5 py-1 font-mono text-[11px] font-medium text-[#D97757] no-underline transition-colors hover:bg-[#D97757]/18 xl:inline-flex"
              >
                <span>Founder @ HQ Connect</span>
              </a>
            )}
          </div>

          {/* Center: Dual layoutId Track with Kinetic Text-Roll */}
          <nav
            aria-label="Primary navigation"
            onMouseLeave={() => setHoveredHref(null)}
            className="hidden items-center gap-0.5 rounded-[6px] border border-[#FAF9F5]/[0.07] bg-[#141413]/70 p-1 lg:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              const isHovered = hoveredHref === link.href;

              return (
                <a
                  key={link.href}
                  href={link.href}
                  onMouseEnter={() => setHoveredHref(link.href)}
                  className="group relative flex h-8 items-center rounded-[6px] px-3 text-xs font-medium whitespace-nowrap no-underline"
                >
                  {isHovered && (
                    <motion.span
                      layoutId="nav-hover-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-[6px] bg-[#FAF9F5]/[0.07]"
                    />
                  )}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-[6px] border border-[#D97757]/45 bg-[#D97757]/14"
                    />
                  )}

                  <span className="relative z-10 h-4 overflow-hidden leading-4">
                    <span className="roll-link-track">
                      <span
                        className={`block h-4 leading-4 ${
                          isActive ? 'text-[#FAF9F5]' : 'text-[#B0AEA5]'
                        }`}
                      >
                        {link.label}
                      </span>
                      <span className="block h-4 leading-4 text-[#D97757]" aria-hidden="true">
                        {link.label}
                      </span>
                    </span>
                  </span>
                </a>
              );
            })}
          </nav>

          {/* Right: Actions */}
          <div className="hidden items-center gap-2 lg:flex">
            <button
              type="button"
              onClick={onOpenResume}
              className="rounded-[6px] px-3 py-1.5 text-xs font-medium text-[#B0AEA5] transition-colors hover:bg-[#FAF9F5]/[0.05] hover:text-[#FAF9F5] whitespace-nowrap cursor-pointer"
            >
              View resume
            </button>

            <a
              href="https://github.com/Subham777-max"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-[#FAF9F5]/14 bg-[#141413] text-[#B0AEA5] transition-colors hover:border-[#D97757]/60 hover:text-[#FAF9F5]"
            >
              <GithubLogo size={16} />
            </a>

            <MagneticButton strength={0.2}>
              <a href="#contact" className="btn-primary !py-2 !px-3.5 !text-xs">
                <span>Start a conversation</span>
              </a>
            </MagneticButton>
          </div>

          {/* Mobile 2-Bar Morphing Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="relative z-[190] inline-flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-[6px] border border-[#FAF9F5]/16 bg-[#1C1B19] lg:hidden cursor-pointer"
          >
            <motion.span
              animate={mobileOpen ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.22 }}
              className="block h-[1.5px] w-4 bg-[#FAF9F5]"
            />
            <motion.span
              animate={mobileOpen ? { rotate: -45, y: -3.5 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.22 }}
              className="block h-[1.5px] w-4 bg-[#D97757]"
            />
          </button>
        </motion.header>
      </div>

      {/* Circular Clip-Path Mobile Curtain */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={
              reduceMotion
                ? { opacity: 0 }
                : { clipPath: 'circle(0% at calc(100% - 36px) 34px)' }
            }
            animate={
              reduceMotion
                ? { opacity: 1 }
                : { clipPath: 'circle(150% at calc(100% - 36px) 34px)' }
            }
            exit={
              reduceMotion
                ? { opacity: 0 }
                : { clipPath: 'circle(0% at calc(100% - 36px) 34px)' }
            }
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[170] flex flex-col justify-between bg-[#141413] p-6 pt-20 lg:hidden"
          >
            <nav className="flex flex-col gap-2 py-4">
              {NAV_LINKS.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.08 + index * 0.045,
                    duration: 0.35,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="font-display flex items-center justify-between border-b border-[#FAF9F5]/[0.08] py-3 text-2xl font-semibold tracking-tight text-[#FAF9F5] no-underline"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight size={18} className="text-[#D97757]" />
                </motion.a>
              ))}
            </nav>

            <div className="flex flex-col gap-3 border-t border-[#FAF9F5]/10 pt-5">
              <a
                href="https://www.hqconnect.xyz/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-[6px] border border-[#D97757]/35 bg-[#D97757]/10 px-4 py-3 text-sm font-medium text-[#FAF9F5] no-underline"
              >
                <span>HQ Connect (Founder Live Product)</span>
                <ArrowUpRight size={15} className="text-[#D97757]" />
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume();
                }}
                className="btn-secondary w-full"
              >
                View resume
              </button>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="btn-primary w-full"
              >
                Start a conversation
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
