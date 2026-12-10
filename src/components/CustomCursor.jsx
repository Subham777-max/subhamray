import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react';

/**
 * Context-morphing spring cursor for fine-pointer desktop devices.
 * Tracks coordinates via MotionValues so cursor movement never re-renders React.
 */
export default function CustomCursor() {
  const [finePointer, setFinePointer] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches
  );
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState('default');
  const reduceMotion = useReducedMotion();
  const enabled = finePointer && !reduceMotion;

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, { stiffness: 460, damping: 34, mass: 0.35 });
  const y = useSpring(rawY, { stiffness: 460, damping: 34, mass: 0.35 });

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    const onMqChange = (event) => setFinePointer(event.matches);
    mq.addEventListener('change', onMqChange);
    return () => mq.removeEventListener('change', onMqChange);
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('has-custom-cursor');
      return;
    }

    document.documentElement.classList.add('has-custom-cursor');

    const handleMove = (event) => {
      rawX.set(event.clientX);
      rawY.set(event.clientY);
      setVisible(true);
    };

    const handleOver = (event) => {
      const target = event.target.closest('[data-cursor], a, button, [role="button"]');
      if (!target) {
        setMode('default');
        return;
      }
      const explicitMode = target.getAttribute('data-cursor');
      if (explicitMode === 'view') {
        setMode('view');
      } else {
        setMode('interactive');
      }
    };

    const handleOut = (event) => {
      if (!event.relatedTarget) {
        setVisible(false);
        return;
      }
      const next = event.relatedTarget.closest('[data-cursor], a, button, [role="button"]');
      if (!next) {
        setMode('default');
      }
    };

    const handleLeaveWindow = () => setVisible(false);

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseover', handleOver, { passive: true });
    document.addEventListener('mouseout', handleOut, { passive: true });
    document.addEventListener('mouseleave', handleLeaveWindow);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseover', handleOver);
      document.removeEventListener('mouseout', handleOut);
      document.removeEventListener('mouseleave', handleLeaveWindow);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled) return null;

  const size = mode === 'view' ? 84 : mode === 'interactive' ? 40 : 14;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[250] flex items-center justify-center rounded-full"
      style={{
        x,
        y,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        width: size,
        height: size,
        opacity: visible ? 1 : 0,
        backgroundColor:
          mode === 'view'
            ? '#D97757'
            : mode === 'interactive'
            ? 'rgba(217, 119, 87, 0.16)'
            : 'rgba(217, 119, 87, 0.9)',
        border:
          mode === 'interactive'
            ? '1.5px solid #D97757'
            : '1.5px solid transparent',
        scale: visible ? 1 : 0.6,
      }}
      transition={{ type: 'spring', stiffness: 400, damping: 28 }}
    >
      {mode === 'view' && (
        <span className="font-mono text-[11px] font-semibold tracking-wider text-[#141413]">
          VIEW
        </span>
      )}
    </motion.div>
  );
}
