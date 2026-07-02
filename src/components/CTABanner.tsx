import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { cn } from '../utils';

interface CTABannerProps {
  title: string;
  subtitle?: string;
  buttonText: string;
  buttonHref: string;
  className?: string;
}

export default function CTABanner({
  title,
  subtitle,
  buttonText,
  buttonHref,
  className,
}: CTABannerProps) {
  return (
    <section className={cn('section', className)}>
      <div className="container-wide">
        <div className="card p-8 md:p-12 lg:p-16 text-center border-brand-100">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-surface-900">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-3 text-base sm:text-lg text-surface-600 max-w-prose-narrow mx-auto">
              {subtitle}
            </p>
          )}
          <div className="mt-6">
            <Link to={buttonHref} className="btn btn-primary">
              {buttonText}
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
