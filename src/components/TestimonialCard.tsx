import { Star } from 'lucide-react';
import { cn } from '../utils';
import type { Testimonial } from '../types';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div className="card border-l-4 border-l-brand-500 p-6">
      <div className="flex items-center gap-0.5 mb-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={14}
            className={cn(
              i < testimonial.rating
                ? 'text-amber-400 fill-amber-400'
                : 'text-surface-200',
            )}
          />
        ))}
      </div>
      <blockquote className="text-sm text-surface-600 leading-relaxed">
        &ldquo;{testimonial.review}&rdquo;
      </blockquote>
      <div className="mt-4 flex items-center gap-3">
        <img
          src={testimonial.image}
          alt={testimonial.name}
          className="w-10 h-10 rounded-lg object-cover"
          loading="lazy"
        />
        <div>
          <p className="text-sm font-semibold text-surface-900">
            {testimonial.name}
          </p>
          <p className="text-2xs text-surface-500">
            {testimonial.role}, {testimonial.company}
          </p>
        </div>
      </div>
    </div>
  );
}
