import { cn } from '../utils';

interface BeforeAfterProps {
  before: string;
  after: string;
  title?: string;
  className?: string;
}

export default function BeforeAfter({
  before,
  after,
  title,
  className,
}: BeforeAfterProps) {
  return (
    <div className={cn(className)}>
      {title && (
        <h3 className="text-sm font-semibold text-surface-900 mb-3 text-center">
          {title}
        </h3>
      )}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <div className="rounded-xl overflow-hidden border border-surface-100">
            <img
              src={before}
              alt="Before"
              className="w-full aspect-[4/3] object-cover"
              loading="lazy"
            />
          </div>
          <p className="mt-1.5 text-center text-2xs font-medium text-surface-500">
            Before
          </p>
        </div>
        <div>
          <div className="rounded-xl overflow-hidden border border-surface-100">
            <img
              src={after}
              alt="After"
              className="w-full aspect-[4/3] object-cover"
              loading="lazy"
            />
          </div>
          <p className="mt-1.5 text-center text-2xs font-medium text-brand-600">
            After
          </p>
        </div>
      </div>
    </div>
  );
}
