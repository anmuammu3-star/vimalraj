import { cn } from '../utils';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  centered,
}: SectionHeadingProps) {
  return (
    <div className={cn('max-w-prose-narrow', centered && 'mx-auto text-center')}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className={cn('text-2xl sm:text-3xl md:text-4xl font-bold text-surface-900', eyebrow ? 'mt-2' : '')}>
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base text-surface-600 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
