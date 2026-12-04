import React from 'react';
import { Target, Eye, CheckCircle2 } from 'lucide-react';
import { Reveal } from './Reveal';

const CORE_VALUES = [
  'Innovation',
  'Quality',
  'Transparency',
  'Customer Focus',
  'Continuous Improvement',
];

export const About: React.FC = () => {
  return (
    <section
      id="about"
      className="relative py-14 sm:py-18 bg-[#EFE9DF] text-[#23211D]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: Studio Photo + Structured 3-Cell Highlights */}
          <Reveal className="lg:col-span-6 flex flex-col justify-between gap-5">
            <div className="overflow-hidden rounded-xl border border-[#23211D]/12 bg-[#E4DDD1] flex-1">
              <img
                src="/images/about-studio.jpg"
                alt="PIXORAPEAK modern software engineering and architecture studio in Gurugram"
                loading="lazy"
                className="h-full min-h-[260px] max-h-[400px] w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>

            <div className="grid grid-cols-3 divide-x divide-[#23211D]/12 rounded-xl border border-[#23211D]/12 bg-[#F7F3EC]">
              {[
                { label: 'Focus', value: 'Software & Cloud' },
                { label: 'Architecture', value: 'Scalable & Secure' },
                { label: 'Delivery', value: 'End-to-End Agile' },
              ].map((stat) => (
                <div key={stat.label} className="p-3.5 sm:p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A67B48]">
                    {stat.label}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm font-semibold text-[#23211D]">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Right Column: Introduction, Mission, Vision, Core Values */}
          <Reveal className="lg:col-span-6 flex flex-col justify-center" delayMs={80}>
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#A67B48]">
              About PIXORAPEAK
            </span>

            <h2 className="mt-2.5 text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.15] text-[#23211D]">
              Building the Future Through Technology
            </h2>

            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#5C554D]">
              PIXORAPEAK PRIVATE LIMITED is a technology-driven company focused on
              creating innovative digital solutions for businesses. We combine
              modern technologies, thoughtful design, and reliable development
              practices to build scalable software experiences.
            </p>

            {/* Mission & Vision Cards */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl border border-[#23211D]/12 bg-[#F7F3EC] p-5">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#23211D] text-[#C5965E]">
                  <Target className="h-5 w-5" />
                </div>
                <h3 className="mt-3.5 text-base font-semibold text-[#23211D]">
                  Our Mission
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5C554D]">
                  To empower businesses with reliable, innovative, and scalable
                  digital solutions.
                </p>
              </div>

              <div className="rounded-xl border border-[#23211D]/12 bg-[#F7F3EC] p-5">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#23211D] text-[#C5965E]">
                  <Eye className="h-5 w-5" />
                </div>
                <h3 className="mt-3.5 text-base font-semibold text-[#23211D]">
                  Our Vision
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5C554D]">
                  To become a trusted technology partner for businesses seeking
                  meaningful digital transformation.
                </p>
              </div>
            </div>

            {/* Core Values */}
            <div className="mt-6 border-t border-[#23211D]/12 pt-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5C554D]">
                Core Values
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {CORE_VALUES.map((value) => (
                  <li
                    key={value}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#23211D]/12 bg-[#F7F3EC] px-3.5 py-1.5 text-sm font-medium text-[#23211D]"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#A67B48]" />
                    <span>{value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
