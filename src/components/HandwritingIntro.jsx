import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  HANDWRITING_TEXT,
  HANDWRITING_VIEWBOX,
  HANDWRITING_STROKES,
} from './handwritingPaths';

const SPEED_MAP = {
  slow: 340,
  normal: 520,
  fast: 860,
};

const SIZE_MAP = {
  thin: 2.2,
  medium: 3.5,
  bold: 5.0,
};

const INK_MAP = {
  blue: '#6EA8DC',
  terracotta: '#D97757',
  ivory: '#FAF9F5',
};

/**
 * Animation Handbook "Handwriting Draw" intro curtain for "Hi, I am Subham Ray".
 * Draws open single-line strokes sequentially at one steady pace
 * (joined letters first, then dots/punctuation) with a damped fountain pen tip.
 */
export default function HandwritingIntro({
  text = HANDWRITING_TEXT,
  penSpeed = 'normal',
  inkColor = 'blue',
  penSize = 'medium',
  showPen = true,
  onComplete,
}) {
  const pathRefs = useRef([]);
  const penGroupRef = useRef(null);
  const penTiltRef = useRef(null);
  const completedRef = useRef(false);
  const reduceMotion = useReducedMotion();

  const resolvedSpeed = SPEED_MAP[penSpeed] ?? SPEED_MAP.normal;
  const resolvedWidth = SIZE_MAP[penSize] ?? SIZE_MAP.medium;
  const resolvedInk = INK_MAP[inkColor] ?? inkColor;

  const finishIntro = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete?.();
  };

  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === 'Escape') {
        finishIntro();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      const paths = pathRefs.current.filter(Boolean);
      paths.forEach((el) => {
        el.style.strokeDasharray = 'none';
        el.style.strokeDashoffset = '0';
        el.style.opacity = '1';
      });
      const timer = setTimeout(() => {
        finishIntro();
      }, 1150);
      return () => clearTimeout(timer);
    }

    const paths = pathRefs.current.filter(Boolean);
    if (!paths.length) return;

    const segments = [];
    const initialSettle = 0.26;
    let cursorTime = initialSettle;

    const strokeMeta = paths.map((el) => {
      const len = Math.max(el.getTotalLength(), 1);
      el.style.strokeDasharray = `${len} ${len + 10}`;
      el.style.strokeDashoffset = `${len}`;
      el.style.opacity = '0';

      return {
        el,
        len,
        duration: Math.max(len / resolvedSpeed, 0.13),
        startPt: el.getPointAtLength(0),
        endPt: el.getPointAtLength(len),
      };
    });

    strokeMeta.forEach((meta, index) => {
      const start = cursorTime;
      const end = start + meta.duration;
      let liftPause = 0;

      if (index < strokeMeta.length - 1) {
        const nextMeta = strokeMeta[index + 1];
        const airDist = Math.hypot(
          nextMeta.startPt.x - meta.endPt.x,
          nextMeta.startPt.y - meta.endPt.y
        );
        liftPause = Math.min(0.28, Math.max(0.14, airDist / 520));
      }

      segments.push({
        ...meta,
        start,
        end,
        nextStart: end + liftPause,
        liftPause,
      });

      cursorTime = end + liftPause;
    });

    const totalDrawEnd = cursorTime;
    const endHold = 0.5;
    const totalDuration = totalDrawEnd + endHold;

    let rafId = 0;
    let startTimestamp = null;
    let prevTimestamp = null;
    let smoothX = segments[0].startPt.x;
    let smoothY = segments[0].startPt.y - 6;
    let smoothAngle = -38;

    const frame = (timestamp) => {
      if (completedRef.current) return;
      if (startTimestamp === null) {
        startTimestamp = timestamp;
        prevTimestamp = timestamp;
      }

      const elapsed = (timestamp - startTimestamp) / 1000;
      const dt = Math.min(0.05, Math.max(0.001, (timestamp - prevTimestamp) / 1000));
      prevTimestamp = timestamp;

      let targetX = smoothX;
      let targetY = smoothY;
      let targetAngle = -38;
      let penOpacity = 0;

      for (let i = 0; i < segments.length; i++) {
        const seg = segments[i];
        if (elapsed < seg.start) {
          seg.el.style.opacity = '0';
          seg.el.style.strokeDashoffset = `${seg.len}`;
        } else if (elapsed >= seg.end) {
          seg.el.style.opacity = '1';
          seg.el.style.strokeDashoffset = '0';
        } else {
          const t = Math.min(1, Math.max(0, (elapsed - seg.start) / seg.duration));
          // Soft touchdown and lift envelope around steady stroke core
          const smoothStep = t * t * (3 - 2 * t);
          const easedP = 0.32 * smoothStep + 0.68 * t;

          seg.el.style.opacity = '1';
          seg.el.style.strokeDashoffset = `${seg.len * (1 - easedP)}`;

          const pt = seg.el.getPointAtLength(seg.len * easedP);
          targetX = pt.x;
          targetY = pt.y;

          const vx = (pt.x - smoothX) / dt;
          const lean = Math.max(-6, Math.min(6, vx * 0.012));
          targetAngle = -38 + lean;
          penOpacity = 1;
        }
      }

      if (elapsed < segments[0].start) {
        const introP = Math.min(1, elapsed / segments[0].start);
        const easedIntro = introP * introP * (3 - 2 * introP);
        targetX = segments[0].startPt.x;
        targetY = segments[0].startPt.y - (1 - easedIntro) * 8;
        targetAngle = -42 + easedIntro * 4;
        penOpacity = easedIntro;
      } else if (penOpacity === 0 && elapsed < totalDrawEnd) {
        for (let i = 0; i < segments.length - 1; i++) {
          const curr = segments[i];
          const next = segments[i + 1];
          if (elapsed >= curr.end && elapsed < next.start) {
            const liftP = Math.min(1, Math.max(0, (elapsed - curr.end) / curr.liftPause));
            const u = liftP * liftP * (3 - 2 * liftP);
            const airDist = Math.hypot(
              next.startPt.x - curr.endPt.x,
              next.startPt.y - curr.endPt.y
            );
            const arcHeight = Math.min(12, 4 + airDist * 0.06);

            targetX = curr.endPt.x + (next.startPt.x - curr.endPt.x) * u;
            targetY =
              curr.endPt.y +
              (next.startPt.y - curr.endPt.y) * u -
              Math.sin(u * Math.PI) * arcHeight;
            targetAngle = -38 - Math.sin(u * Math.PI) * 5;
            penOpacity = 1;
            break;
          }
        }
      } else if (elapsed >= totalDrawEnd) {
        const endFadeP = Math.min(1, (elapsed - totalDrawEnd) / 0.28);
        const easedEnd = endFadeP * endFadeP * (3 - 2 * endFadeP);
        const lastPt = segments[segments.length - 1].endPt;
        targetX = lastPt.x + easedEnd * 8;
        targetY = lastPt.y - easedEnd * 12;
        targetAngle = -38 - easedEnd * 6;
        penOpacity = 1 - easedEnd;
      }

      if (showPen && penGroupRef.current) {
        const alpha = 1 - Math.exp(-dt * 36);
        smoothX += (targetX - smoothX) * alpha;
        smoothY += (targetY - smoothY) * alpha;
        smoothAngle += (targetAngle - smoothAngle) * (1 - Math.exp(-dt * 20));

        penGroupRef.current.setAttribute(
          'transform',
          `translate(${smoothX.toFixed(2)}, ${smoothY.toFixed(2)})`
        );
        penGroupRef.current.style.opacity = `${penOpacity.toFixed(3)}`;

        if (penTiltRef.current) {
          penTiltRef.current.setAttribute('transform', `rotate(${smoothAngle.toFixed(2)})`);
        }
      }

      if (elapsed >= totalDuration) {
        finishIntro();
        return;
      }

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduceMotion, resolvedSpeed, showPen]);

  return (
    <motion.div
      role="region"
      aria-label="Portfolio introduction"
      initial={reduceMotion ? { opacity: 0 } : { y: 0 }}
      animate={{ opacity: 1, y: 0 }}
      exit={
        reduceMotion
          ? { opacity: 0, transition: { duration: 0.35 } }
          : { y: '-100%', transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] } }
      }
      className="fixed inset-0 z-[210] flex flex-col items-center justify-center border-b border-[#FAF9F5]/14 bg-[#141413] px-6"
    >
      <div className="studio-grid pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />

      {/* Accessible text for screen readers */}
      <span className="sr-only">{text}</span>

      <div className="relative z-10 w-full max-w-[840px]">
        <motion.svg
          viewBox={HANDWRITING_VIEWBOX}
          aria-hidden="true"
          initial={reduceMotion ? { opacity: 0 } : false}
          animate={reduceMotion ? { opacity: 1 } : undefined}
          transition={reduceMotion ? { duration: 0.45 } : undefined}
          className="w-full overflow-visible"
        >
          {HANDWRITING_STROKES.map((stroke, index) => (
            <path
              key={stroke.id}
              ref={(el) => {
                pathRefs.current[index] = el;
              }}
              d={stroke.d}
              fill="none"
              stroke={resolvedInk}
              strokeWidth={resolvedWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}

          {/* Small fountain pen riding the tip of the active stroke */}
          {showPen && !reduceMotion && (
            <g ref={penGroupRef} style={{ opacity: 0 }}>
              <g ref={penTiltRef} transform="rotate(-38)">
                {/* Nib point anchored exactly at (0, 0) */}
                <path
                  d="M 0 0 L -4.5 -13 L 0 -17 L 4.5 -13 Z"
                  fill="#E5E4DE"
                  stroke="#141413"
                  strokeWidth="0.9"
                />
                <line x1="0" y1="0" x2="0" y2="-11" stroke={resolvedInk} strokeWidth="1.2" />
                <circle cx="0" cy="-10.5" r="1.1" fill="#141413" />
                {/* Terracotta collar ring */}
                <rect x="-4.5" y="-20" width="9" height="3.2" rx="1" fill="#D97757" />
                {/* Pen barrel */}
                <rect
                  x="-5"
                  y="-46"
                  width="10"
                  height="26"
                  rx="2.5"
                  fill="#252420"
                  stroke="#FAF9F5"
                  strokeOpacity="0.32"
                  strokeWidth="1"
                />
              </g>
            </g>
          )}
        </motion.svg>
      </div>

      <button
        type="button"
        onClick={finishIntro}
        className="absolute right-6 bottom-6 z-20 rounded-[6px] border border-[#FAF9F5]/14 bg-[#1C1B19] px-3 py-1.5 font-mono text-xs text-[#B0AEA5] transition-colors hover:border-[#D97757] hover:text-[#FAF9F5] cursor-pointer"
      >
        Skip intro
      </button>
    </motion.div>
  );
}
