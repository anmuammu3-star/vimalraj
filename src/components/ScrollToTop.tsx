import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { cn } from '../utils';

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={cn(
        'fixed bottom-6 right-6 z-40 w-10 h-10 flex items-center justify-center rounded-lg bg-brand-600 text-white shadow-card hover:bg-brand-700 transition-all duration-300',
        visible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-4 pointer-events-none',
      )}
      aria-label="Scroll to top"
    >
      <ArrowUp size={18} />
    </button>
  );
}
