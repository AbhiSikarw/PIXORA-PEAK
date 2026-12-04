import React from 'react';
import {
  Cpu,
  TrendingUp,
  ShieldCheck,
  Lock,
  MessageSquare,
  Clock,
} from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../data/content';
import { Reveal } from './Reveal';

const STRENGTH_ICONS = {
  Cpu,
  TrendingUp,
  ShieldCheck,
  Lock,
  MessageSquare,
  Clock,
};

export const WhyChoose: React.FC = () => {
  return (
    <section
      id="why-choose"
      className="py-14 sm:py-18 bg-[#EFE9DF] text-[#23211D]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#A67B48]">
            The PIXORAPEAK Advantage
          </span>
          <h2 className="mt-2.5 text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.15] text-[#23211D]">
            Why Choose PIXORAPEAK?
          </h2>
          <p className="mt-3.5 text-base sm:text-lg leading-relaxed text-[#5C554D]">
            Built on engineering discipline, transparent partnership, and a
            commitment to delivering software that performs in the real world.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_ITEMS.map((item, index) => {
            const Icon = STRENGTH_ICONS[item.iconName];
            return (
              <Reveal key={item.title} delayMs={index * 50} className="h-full">
                <div className="flex h-full flex-col rounded-xl border border-[#23211D]/12 bg-[#F7F3EC] p-6 sm:p-7 transition-all duration-200 hover:border-[#A67B48]/60 hover:shadow-[0_12px_28px_rgba(35,33,29,0.06)]">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#23211D] text-[#C5965E]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-[#23211D]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5C554D]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
