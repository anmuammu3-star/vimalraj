import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { cn } from '../utils';

interface HeroProps {
  title: string;
  subtitle: string;
  ctaText: string;
  ctaHref: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  className?: string;
}

export default function Hero({
  title,
  subtitle,
  ctaText,
  ctaHref,
  secondaryCtaText,
  secondaryCtaHref,
  className,
}: HeroProps) {
  return (
    <section
      className={cn('bg-surface-100 pt-28 pb-16 md:pt-36 md:pb-20 lg:pt-40 lg:pb-24', className)}
    >
      <div className="container-narrow text-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-surface-900 leading-tight text-balance">
          {title}
        </h1>
        <p className="mt-5 text-base sm:text-lg text-surface-600 max-w-prose-narrow mx-auto leading-relaxed">
          {subtitle}
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to={ctaHref} className="btn btn-primary">
            {ctaText}
            <ArrowRight size={16} />
          </Link>
          {secondaryCtaText && secondaryCtaHref && (
            <Link to={secondaryCtaHref} className="btn btn-outline">
              {secondaryCtaText}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
