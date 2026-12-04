import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { TECH_STACK } from '../data/content';
import { Reveal } from './Reveal';

const TechSymbol: React.FC<{ name: string; badge: string }> = ({
  name,
  badge,
}) => {
  switch (name) {
    case 'React.js':
    case 'React Native':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#C5965E]" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="2" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'Next.js':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#F7F3EC]" fill="none" stroke="currentColor" strokeWidth="1.7">
          <circle cx="12" cy="12" r="9" />
          <path d="M9 15.5V8.5l7.5 9.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15 8.5v4" strokeLinecap="round" />
        </svg>
      );
    case 'Docker':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#C5965E]" fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="4" y="9" width="3" height="3" rx="0.5" />
          <rect x="8" y="9" width="3" height="3" rx="0.5" />
          <rect x="12" y="9" width="3" height="3" rx="0.5" />
          <rect x="8" y="5.5" width="3" height="3" rx="0.5" />
          <rect x="12" y="5.5" width="3" height="3" rx="0.5" />
          <path d="M2.5 13.5h15.5c1.5 0 2.5-.8 3-2 .5 4.2-2.5 7.5-7.5 7.5-5.5 0-9.5-2.2-11-5.5Z" strokeLinejoin="round" />
        </svg>
      );
    case 'Git':
    case 'GitHub':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#DDA96F]" fill="none" stroke="currentColor" strokeWidth="1.7">
          <circle cx="7" cy="6" r="2" />
          <circle cx="7" cy="18" r="2" />
          <circle cx="17" cy="12" r="2" />
          <path d="M7 8v8M9 6.8l6 4.2" strokeLinecap="round" />
        </svg>
      );
    case 'Figma':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#C5965E]" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M9.5 3.5h2.5v5H9.5a2.5 2.5 0 0 1 0-5Z" />
          <path d="M12 3.5h2.5a2.5 2.5 0 0 1 0 5H12v-5Z" />
          <path d="M9.5 8.5H12v5H9.5a2.5 2.5 0 0 1 0-5Z" />
          <circle cx="14.5" cy="11" r="2.5" />
          <path d="M9.5 13.5H12V16a2.5 2.5 0 1 1-2.5-2.5Z" />
        </svg>
      );
    case 'AWS':
    case 'Microsoft Azure':
    case 'Google Cloud':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#C5965E]" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M6.5 18h11a4 4 0 0 0 .8-7.9A5.5 5.5 0 0 0 7.7 8.7 4.2 4.2 0 0 0 6.5 18Z" strokeLinejoin="round" />
        </svg>
      );
    case 'MongoDB':
    case 'PostgreSQL':
    case 'MySQL':
    case 'Firebase':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#C5965E]" fill="none" stroke="currentColor" strokeWidth="1.6">
          <ellipse cx="12" cy="6" rx="7" ry="2.6" />
          <path d="M5 6v6c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6V6" />
          <path d="M5 12v6c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6v-6" />
        </svg>
      );
    default:
      return (
        <span className="text-[11px] font-bold tracking-tight text-[#C5965E]">
          {badge}
        </span>
      );
  }
};

const ALL_TECH_PILLS = TECH_STACK.flatMap((group) =>
  group.items.map((item) => ({ ...item, category: group.category }))
);

const ORDERED_CATEGORIES = [
  'Frontend Development',
  'Backend Development',
  'Cloud & DevOps',
  'Database',
  'Design & Development Tools',
  'Mobile Development',
];

const ORDERED_TECH_STACK = ORDERED_CATEGORIES.map((name) =>
  TECH_STACK.find((g) => g.category === name)
).filter((g): g is NonNullable<typeof g> => Boolean(g));

const CATEGORY_NOTES: Record<string, string> = {
  'Frontend Development': 'Responsive SSR & SPA web engineering',
  'Backend Development': 'Scalable microservices & API layers',
  'Cloud & DevOps': 'Automated CI/CD & resilient cloud hosting',
  Database: 'Structured SQL & real-time document stores',
  'Design & Development Tools': 'Collaborative prototyping & QA workflows',
  'Mobile Development': 'Native-grade iOS & Android delivery',
};

const MOBILE_SUBTITLES: Record<string, string> = {
  'React Native': 'Shared TypeScript codebase for iOS & Android',
  Flutter: 'High-FPS compiled native mobile experiences',
};

export const TechStack: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const visibleGroups =
    selectedCategory === 'All'
      ? ORDERED_TECH_STACK
      : ORDERED_TECH_STACK.filter((group) => group.category === selectedCategory);

  return (
    <section
      id="technologies"
      className="py-16 sm:py-20 bg-[#23211D] text-[#E4DDD1]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#C5965E]">
              Technology Ecosystem
            </span>
            <h2 className="mt-2.5 text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.15] text-[#F7F3EC]">
              Driven by Modern Technology
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#C9C0B3]">
            We select battle-tested languages, frameworks, and cloud platforms
            aligned with corporate reliability, security, and long-term scale.
          </p>
        </Reveal>

        {/* Clean Horizontal Technology Marquee Strip */}
        <div
          aria-hidden="true"
          className="mt-8 overflow-hidden rounded-xl border border-[#E4DDD1]/12 bg-[#1A1815] py-3"
        >
          <div className="animate-marquee gap-3.5 px-4">
            {[...ALL_TECH_PILLS, ...ALL_TECH_PILLS].map((tech, idx) => (
              <div
                key={`${tech.name}-${idx}`}
                className="inline-flex items-center gap-2.5 rounded-lg border border-[#E4DDD1]/12 bg-[#2B2823] px-3.5 py-1.5"
              >
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#1A1815]">
                  <TechSymbol name={tech.name} badge={tech.badge} />
                </span>
                <span className="text-xs font-medium tracking-wide text-[#F7F3EC] whitespace-nowrap">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Clean Filter Tabs */}
        <div
          className="mt-7 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter technologies by category"
        >
          {['All', ...ORDERED_TECH_STACK.map((g) => g.category)].map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5965E] ${
                  active
                    ? 'bg-[#B88A5A] text-[#1A1815] font-semibold'
                    : 'border border-[#E4DDD1]/15 bg-[#2B2823] text-[#D7CFC2] hover:border-[#B88A5A]/50 hover:text-[#F7F3EC]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Clean Architectural 3-Column Grid (No Blobs, No AI Glows) */}
        <div
          className={`mt-7 grid grid-cols-1 gap-6 ${
            visibleGroups.length === 1
              ? 'max-w-2xl'
              : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {visibleGroups.map((group, index) => {
            const isMobileTwoStack = group.items.length === 2;
            const hasOddCount = group.items.length % 2 === 1;
            const stepNum = String(index + 1).padStart(2, '0');

            return (
              <Reveal key={group.category} delayMs={index * 45} className="h-full">
                <div className="group flex h-full flex-col rounded-xl border border-[#E4DDD1]/14 bg-[#2B2823] p-6 transition-colors duration-200 hover:border-[#B88A5A]/55">
                  <div className="flex items-start justify-between gap-3 border-b border-[#E4DDD1]/12 pb-3.5">
                    <div>
                      <h3 className="text-lg font-semibold text-[#F7F3EC]">
                        {group.category}
                      </h3>
                      <p className="mt-1 text-xs text-[#BEB5A7]">
                        {group.subtitle}
                      </p>
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#C5965E]">
                      {stepNum}
                    </span>
                  </div>

                  <ul
                    className={`mt-5 grid gap-2.5 ${
                      isMobileTwoStack ? 'grid-cols-1' : 'grid-cols-2'
                    }`}
                  >
                    {group.items.map((tech, itemIdx) => {
                      const spanFull =
                        !isMobileTwoStack &&
                        hasOddCount &&
                        itemIdx === group.items.length - 1;
                      const mobileDesc = MOBILE_SUBTITLES[tech.name];

                      return (
                        <li
                          key={tech.name}
                          className={`flex items-center gap-3 rounded-lg border border-[#E4DDD1]/10 bg-[#201E1A] px-3.5 py-2.5 transition-colors duration-150 hover:border-[#B88A5A]/45 ${
                            spanFull ? 'col-span-2' : ''
                          }`}
                        >
                          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#2B2823] border border-[#E4DDD1]/10">
                            <TechSymbol name={tech.name} badge={tech.badge} />
                          </span>
                          <div className="min-w-0">
                            <span className="block text-sm font-medium text-[#F7F3EC] truncate">
                              {tech.name}
                            </span>
                            {isMobileTwoStack && mobileDesc && (
                              <span className="block text-[11px] text-[#BEB5A7] truncate">
                                {mobileDesc}
                              </span>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="mt-auto pt-4">
                    <div className="flex items-center gap-2 border-t border-[#E4DDD1]/10 pt-3.5 text-xs text-[#C9C0B3]">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#C5965E]" />
                      <span>{CATEGORY_NOTES[group.category]}</span>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
