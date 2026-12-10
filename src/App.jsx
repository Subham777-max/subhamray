import { useEffect, useState, lazy, Suspense } from 'react';
import { MotionConfig, AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import CustomCursor from './components/CustomCursor';
import HandwritingIntro from './components/HandwritingIntro';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import KineticMarquee from './components/KineticMarquee';
import Philosophy from './components/Philosophy';
import ResumeModal from './components/ResumeModal';

const Projects = lazy(() => import('./components/Projects'));
const SystemArchitecture = lazy(() => import('./components/SystemArchitecture'));
const Skills = lazy(() => import('./components/Skills'));
const Process = lazy(() => import('./components/Process'));
const Experience = lazy(() => import('./components/Experience'));
const Contact = lazy(() => import('./components/Contact'));
const Footer = lazy(() => import('./components/Footer'));

gsap.registerPlugin(ScrollTrigger);

function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 36, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[150] h-[2px] origin-left bg-[#D97757]"
      style={{ scaleX }}
    />
  );
}

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = introDone ? '' : 'hidden';
    if (window.__lenis) {
      if (introDone) {
        window.__lenis.start();
        requestAnimationFrame(() => ScrollTrigger.refresh());
      } else {
        window.__lenis.stop();
      }
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [introDone]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.8,
    });

    window.__lenis = lenis;
    lenis.stop();
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const handleAnchorClick = (event) => {
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;
      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        event.preventDefault();
        lenis.scrollTo(targetElement, { offset: -68 });
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
      if (window.__lenis === lenis) {
        delete window.__lenis;
      }
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#141413] text-[#FAF9F5]">
        <AnimatePresence>
          {!introDone && (
            <HandwritingIntro
              penSpeed="normal"
              inkColor="blue"
              penSize="medium"
              showPen={true}
              onComplete={() => setIntroDone(true)}
            />
          )}
        </AnimatePresence>

        <div className="studio-grain" aria-hidden="true" />
        <CustomCursor />
        <ScrollProgressBar />
        <Navbar onOpenResume={() => setResumeOpen(true)} />

        <main>
          <Hero introDone={introDone} />
          <KineticMarquee />
          <Philosophy onOpenResume={() => setResumeOpen(true)} />
          <Suspense fallback={null}>
            <Projects />
            <SystemArchitecture />
            <Skills />
            <Process />
            <Experience />
            <Contact />
          </Suspense>
        </main>

        <Suspense fallback={null}>
          <Footer />
        </Suspense>

        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
}
