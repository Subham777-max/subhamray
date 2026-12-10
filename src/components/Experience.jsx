import { useRef } from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from '@phosphor-icons/react';

const EXPERIENCE = [
  {
    period: '2025 - Present · Founder',
    company: 'HQ Connect',
    url: 'https://www.hqconnect.xyz/',
    role: 'Founder & Product Engineer',
    summary:
      'Founded and engineered a unified multiplayer team workspace integrating Kanban boards, collaborative docs, real-time messaging, HD video rooms, cloud drive, and workspace AI.',
    outcomes: [
      'Architected a unified workspace shell connecting tasks, multiplayer docs, channels, cloud files, and recurring RRULE video meetings.',
      'Built permission-aware token cache invalidation so RBAC role updates propagate immediately across shared documents and boards.',
      'Shipped live production platform at hqconnect.xyz with global Cmd+K navigation and real-time collaborator presence.',
    ],
    tags: ['Multiplayer SaaS', 'React', 'Node.js', 'WebRTC', 'Cloud Drive', 'Workspace AI'],
  },
  {
    period: '2025 · Remote',
    company: 'Askmeidentity',
    url: null,
    role: 'Frontend Developer Intern',
    summary:
      'Engineered production React and Tailwind CSS interfaces, integrated backend REST services, and optimized bundle delivery.',
    outcomes: [
      'Reduced initial page load time by 30% through route-level code splitting and asset lazy loading.',
      'Built reusable, accessible UI components integrated with backend REST APIs.',
      'Collaborated in daily engineering standups and peer code reviews to ship stable production releases.',
    ],
    tags: ['React', 'Tailwind CSS', 'REST APIs', 'Code Splitting', 'Git'],
  },
];

const EDUCATION = [
  {
    period: '2024 - 2028',
    institution: 'Academy of Technology',
    degree: 'Bachelor of Technology in Computer Science & Engineering',
    coursework: [
      'Data Structures & Algorithms',
      'Operating Systems',
      'Database Management Systems',
      'Computer Networks',
    ],
  },
];

export default function Experience() {
  const timelineRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const beamScaleY = useSpring(scrollYProgress, { stiffness: 160, damping: 28 });

  return (
    <section
      id="experience"
      className="border-b border-[#FAF9F5]/[0.08] bg-[#141413] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-6">
        <div className="mb-14 max-w-[40rem]">
          <h2 className="font-display mb-3 text-3xl font-bold tracking-[-0.03em] text-[#FAF9F5] sm:text-4xl">
            Experience &amp; Credentials
          </h2>
          <p className="text-base leading-relaxed text-[#B0AEA5]">
            Production engineering track record and computer science foundation.
          </p>
        </div>

        {/* Scroll-Drawn Beam Timeline */}
        <div ref={timelineRef} className="relative pl-7 sm:pl-10">
          {/* Track Spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[7px] w-[2px] bg-[#FAF9F5]/10 sm:left-[11px]"
          />
          {/* Scroll-Animated Terracotta Filament */}
          <motion.div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[7px] w-[2px] origin-top bg-[#D97757] sm:left-[11px]"
            style={reduceMotion ? undefined : { scaleY: beamScaleY }}
          />

          <div className="space-y-12">
            {EXPERIENCE.map((item) => (
              <motion.div
                key={`${item.company}-${item.role}`}
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="relative grid grid-cols-1 gap-6 border-b border-[#FAF9F5]/10 pb-12 md:grid-cols-12 md:gap-10"
              >
                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 -left-7 h-4 w-4 rounded-[4px] border-2 border-[#D97757] bg-[#141413] sm:-left-10 sm:h-5 sm:w-5"
                />

                <div className="md:col-span-4">
                  <div className="font-mono text-xs text-[#B0AEA5]">{item.period}</div>
                  {item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="font-display mt-1.5 inline-flex items-center gap-1.5 text-xl font-semibold text-[#D97757] no-underline hover:underline"
                    >
                      <span>{item.company}</span>
                      <ArrowUpRight size={15} weight="bold" />
                    </a>
                  ) : (
                    <div className="font-display mt-1.5 text-xl font-semibold text-[#D97757]">
                      {item.company}
                    </div>
                  )}
                </div>

                <div className="space-y-4 md:col-span-8">
                  <div>
                    <h3 className="font-display text-2xl font-bold tracking-tight text-[#FAF9F5]">
                      {item.role}
                    </h3>
                    <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-[#B0AEA5]">
                      {item.summary}
                    </p>
                  </div>

                  <ul className="space-y-2.5">
                    {item.outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="flex gap-3 text-sm leading-relaxed text-[#FAF9F5]/90"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-[2px] bg-[#D97757]" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {item.tags.map((tag) => (
                      <span key={tag} className="tag-mono">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}

            {EDUCATION.map((edu) => (
              <motion.div
                key={edu.institution}
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="relative grid grid-cols-1 gap-6 pb-2 md:grid-cols-12 md:gap-10"
              >
                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 -left-7 h-4 w-4 rounded-[4px] border-2 border-[#FAF9F5]/40 bg-[#141413] sm:-left-10 sm:h-5 sm:w-5"
                />

                <div className="md:col-span-4">
                  <div className="font-mono text-xs text-[#B0AEA5]">{edu.period}</div>
                  <div className="font-display mt-1.5 text-lg font-semibold text-[#FAF9F5]">
                    {edu.institution}
                  </div>
                </div>

                <div className="space-y-4 md:col-span-8">
                  <h3 className="font-display text-xl font-semibold tracking-tight text-[#FAF9F5] lg:text-2xl">
                    {edu.degree}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {edu.coursework.map((course) => (
                      <span key={course} className="tag-mono">
                        {course}
                      </span>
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
