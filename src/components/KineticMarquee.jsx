import { useRef } from 'react';
import {
  motion,
  useScroll,
  useVelocity,
  useSpring,
  useTransform,
  useMotionValue,
  useAnimationFrame,
  useReducedMotion,
} from 'motion/react';
import { Sparkle } from '@phosphor-icons/react';

const MARQUEE_ITEMS = [
  'MULTI-TENANT RAG SYSTEMS',
  'SCHEMA-VALIDATED LLMS',
  'REAL-TIME WEBSOCKETS',
  'CLOUD-NATIVE KUBERNETES',
  '60FPS INTERACTION CRAFT',
];

function wrapOffset(min, max, value) {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
}

/**
 * Scroll-velocity reactive infinite marquee (Animation Handbook technique).
 * Speed accelerates and reverses smoothly based on user scroll velocity.
 */
export default function KineticMarquee() {
  const reduceMotion = useReducedMotion();
  const baseX = useMotionValue(0);
  const directionFactor = useRef(1);

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 360 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 4], { clamp: false });

  useAnimationFrame((_, delta) => {
    if (reduceMotion) return;
    let moveBy = directionFactor.current * -1.8 * (delta / 1000);
    const vel = velocityFactor.get();

    if (vel < 0) {
      directionFactor.current = -1;
    } else if (vel > 0) {
      directionFactor.current = 1;
    }

    moveBy += directionFactor.current * moveBy * Math.abs(vel);
    baseX.set(wrapOffset(-50, 0, baseX.get() + moveBy));
  });

  const x = useTransform(baseX, (val) => `${val}%`);

  return (
    <div
      aria-label="Core engineering capabilities"
      className="relative overflow-hidden border-b border-[#FAF9F5]/[0.08] bg-[#1C1B19] py-4"
    >
      <motion.div
        style={reduceMotion ? undefined : { x }}
        className="flex w-max items-center"
      >
        {[0, 1].map((loopIndex) => (
          <div key={loopIndex} className="flex shrink-0 items-center">
            {MARQUEE_ITEMS.map((item) => (
              <div key={`${loopIndex}-${item}`} className="flex items-center">
                <span className="font-display px-6 text-lg font-semibold tracking-tight text-[#FAF9F5]/85 sm:text-xl">
                  {item}
                </span>
                <Sparkle size={14} weight="fill" className="text-[#D97757]" />
              </div>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

