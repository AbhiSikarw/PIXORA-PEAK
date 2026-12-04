import React from 'react';
import { PROCESS_STEPS } from '../data/content';
import { Reveal } from './Reveal';

export const Process: React.FC = () => {
  return (
    <section
      id="process"
      className="py-14 sm:py-18 bg-[#EFE9DF] text-[#23211D]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#A67B48]">
            Our Development Process
          </span>
          <h2 className="mt-2.5 text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.15] text-[#23211D]">
            Structured Execution From Concept to Launch
          </h2>
          <p className="mt-3.5 text-base sm:text-lg leading-relaxed text-[#5C554D]">
            Every product follows a transparent four-stage engineering cadence
            that keeps architecture, design, quality, and delivery aligned.
          </p>
        </Reveal>

        {/* Connected 4-Step Editorial Timeline */}
        <div className="relative mt-12">
          {/* Desktop horizontal connector line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-7 left-[12%] right-[12%] h-px bg-[#23211D]/15"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step, index) => (
              <Reveal key={step.stepNumber} delayMs={index * 70}>
                <div className="relative flex h-full flex-col rounded-xl border border-[#23211D]/12 bg-[#F7F3EC] p-6 transition-all duration-200 hover:border-[#A67B48]/60 hover:shadow-[0_12px_28px_rgba(35,33,29,0.06)]">
                  {/* Step Badge */}
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-[#23211D] text-base font-semibold tracking-wider text-[#C5965E]">
                      {step.stepNumber}
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5C554D]">
                      Phase {index + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-semibold text-[#23211D]">
                    {step.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#5C554D]">
                    {step.description}
                  </p>

                  {/* Deliverables */}
                  <ul className="mt-5 space-y-2 border-t border-[#23211D]/10 pt-4">
                    {step.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs font-medium text-[#23211D]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#A67B48]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
