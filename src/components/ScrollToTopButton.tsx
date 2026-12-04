import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export const ScrollToTopButton: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 520);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll back to top"
      className="fixed bottom-6 right-6 z-40 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#C5965E]/45 bg-[#23211D] text-[#F7F3EC] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#B88A5A] hover:text-[#1D1B18] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5965E]"
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
};
