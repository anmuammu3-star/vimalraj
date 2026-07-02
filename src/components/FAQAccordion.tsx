import { cn } from '../utils';
import type { FAQItem } from '../types';

interface FAQAccordionProps {
  items: FAQItem[];
  className?: string;
}

export default function FAQAccordion({ items, className }: FAQAccordionProps) {
  return (
    <div className={cn('space-y-3', className)}>
      {items.map((item) => (
        <details
          key={item.id}
          className="group card [&[open]]:border-brand-100"
        >
          <summary className="flex items-center justify-between px-5 py-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
            <span className="text-sm font-medium text-surface-900 pr-4">
              {item.question}
            </span>
            <span className="shrink-0 w-5 h-5 flex items-center justify-center rounded-lg bg-surface-100 text-surface-500 transition-transform duration-200 group-open:rotate-45">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path
                  d="M6 2v8M2 6h8"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </summary>
          <div className="px-5 pb-4">
            <p className="text-sm text-surface-600 leading-relaxed">
              {item.answer}
            </p>
          </div>
        </details>
      ))}
    </div>
  );
}
