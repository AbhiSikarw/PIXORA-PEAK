import React from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';

export const Hero: React.FC = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex items-center overflow-hidden bg-[#23211D] text-[#F7F3EC]"
    >
      {/* Real IT Software Engineering Background Image */}
      <img
        src="/images/hero-it-bg.jpg"
        alt="Software engineers developing modern digital platforms in an IT workspace"
        className="absolute inset-0 h-full w-full object-cover object-center"
        loading="eager"
      />

      {/* Editorial Charcoal Overlay for Crisp Contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#1D1B18]/95 via-[#1D1B18]/86 to-[#1D1B18]/72"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#1D1B18] via-transparent to-[#1D1B18]/60"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-28 pb-16 sm:pt-30 sm:pb-20 lg:pt-32 lg:pb-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Primary Corporate Message */}
          <div className="lg:col-span-7">
            <p className="animate-fade-up text-xs font-semibold uppercase tracking-[0.22em] text-[#C5965E]">
              Gurugram, India &bull; Software &amp; IT Engineering
            </p>

            <h1
              className="animate-fade-up mt-4 text-4xl sm:text-5xl md:text-6xl lg:text-[3.9rem] font-semibold leading-[1.08] tracking-tight text-[#F7F3EC]"
              style={{ animationDelay: '80ms' }}
            >
              Where Innovation Meets{' '}
              <span className="text-[#D4A36A] italic font-medium">
                Digital Excellence
              </span>
            </h1>

            <p
              className="animate-fade-up mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#E4DDD1]/90"
              style={{ animationDelay: '160ms' }}
            >
              PIXORAPEAK PRIVATE LIMITED delivers modern software, web, cloud, and
              digital solutions that help businesses transform ideas into powerful
              technology experiences.
            </p>

            <div
              className="animate-fade-up mt-8 flex flex-wrap items-center gap-4"
              style={{ animationDelay: '240ms' }}
            >
              <button
                type="button"
                onClick={() => scrollTo('services')}
                className="inline-flex items-center gap-2.5 rounded-lg bg-[#B88A5A] px-7 py-3.5 text-sm sm:text-base font-semibold text-[#1D1B18] transition-colors duration-200 hover:bg-[#F7F3EC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F7F3EC]"
              >
                Explore Our Services
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="inline-flex items-center gap-2.5 rounded-lg border border-[#E4DDD1]/45 bg-[#23211D]/60 px-7 py-3.5 text-sm sm:text-base font-semibold text-[#F7F3EC] transition-colors duration-200 hover:border-[#F7F3EC] hover:bg-[#F7F3EC]/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B88A5A]"
              >
                Contact Us
              </button>
            </div>

            <div
              className="animate-fade-up mt-11 grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-[#E4DDD1]/20 pt-6 max-w-2xl"
              style={{ animationDelay: '320ms' }}
            >
              {[
                { label: 'Software', value: 'Custom Systems' },
                { label: 'Web & Mobile', value: 'Full-Stack Apps' },
                { label: 'Cloud & DevOps', value: 'Scalable Infra' },
                { label: 'AI & APIs', value: 'Smart Workflows' },
              ].map((item) => (
                <div key={item.label}>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#C5965E] font-semibold">
                    {item.label}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#F7F3EC]">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Clean Editorial IT Studio Frame */}
          <div
            className="animate-fade-up lg:col-span-5"
            style={{ animationDelay: '200ms' }}
          >
            <div className="overflow-hidden rounded-xl border border-[#E4DDD1]/20 bg-[#23211D] shadow-2xl">
              <img
                src="/images/service-software-real.jpg"
                alt="Enterprise software development and modern engineering screen"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="grid grid-cols-2 divide-x divide-[#E4DDD1]/15 border-t border-[#E4DDD1]/15 bg-[#1D1B18] px-5 py-4">
                <div className="pr-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C5965E]">
                    Core Practice
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#F7F3EC]">
                    Enterprise Software &amp; Web
                  </p>
                </div>
                <div className="pl-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C5965E]">
                    Delivery Model
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#F7F3EC]">
                    Discover &rarr; Deliver
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <button
        type="button"
        onClick={() => scrollTo('about')}
        aria-label="Scroll to About Us section"
        className="animate-scroll-cue absolute bottom-5 left-1/2 -translate-x-1/2 inline-flex flex-col items-center gap-1 text-[#E4DDD1]/75 hover:text-[#C5965E] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B88A5A] rounded p-1.5"
      >
        <span className="text-[10px] font-medium uppercase tracking-[0.25em]">
          Scroll
        </span>
        <ChevronDown className="h-4 w-4" />
      </button>
    </section>
  );
};
