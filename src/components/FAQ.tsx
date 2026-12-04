import React, { useState } from 'react';
import { ChevronDown, HelpCircle, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FAQ_ITEMS } from '../data/faq';
import { Reveal } from './Reveal';

interface FAQProps {
  showFullPageLink?: boolean;
}

export const FAQ: React.FC<FAQProps> = ({ showFullPageLink = true }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="py-14 sm:py-18 bg-[#E4DDD1] text-[#23211D] border-y border-[#23211D]/10"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#A67B48]">
              <HelpCircle className="h-3.5 w-3.5" />
              Frequently Asked Questions
            </span>
            <h2 className="mt-2.5 text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold leading-[1.15] text-[#23211D]">
              Answers to Common Questions
            </h2>
          </div>

          {showFullPageLink && (
            <Link
              to="/faq"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#23211D]/20 bg-[#F7F3EC] px-4 py-2 text-xs font-semibold text-[#23211D] hover:bg-[#23211D] hover:text-[#F7F3EC] transition-colors self-start md:self-auto"
            >
              Open Full FAQ Page
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </Reveal>

        <div className="mt-9 space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <Reveal key={item.question} delayMs={idx * 40}>
                <div className="overflow-hidden rounded-xl border border-[#23211D]/12 bg-[#F7F3EC] transition-colors hover:border-[#A67B48]/55">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A67B48]"
                  >
                    <div>
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A67B48]">
                        {item.category}
                      </span>
                      <span className="mt-1 block text-base sm:text-lg font-semibold text-[#23211D]">
                        {item.question}
                      </span>
                    </div>
                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#23211D]/15 transition-transform duration-300 ${
                        isOpen
                          ? 'rotate-180 bg-[#23211D] text-[#F7F3EC]'
                          : 'bg-[#EFE9DF] text-[#23211D]'
                      }`}
                    >
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </button>

                  {isOpen && (
                    <div className="border-t border-[#23211D]/10 bg-[#EFE9DF]/70 px-6 py-4 text-sm sm:text-base leading-relaxed text-[#5C554D]">
                      {item.answer}
                    </div>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
