import { Check, X } from 'lucide-react';
import { cn } from '../utils';
import type { PricingPlan } from '../types';

interface PricingCardProps {
  plan: PricingPlan;
}

export default function PricingCard({ plan }: PricingCardProps) {
  return (
    <div
      className={cn(
        'card p-6 flex flex-col transition-shadow hover:shadow-card-hover',
        plan.highlighted && 'border-brand-500 bg-brand-50/30 relative',
      )}
    >
      {plan.highlighted && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-600 text-white text-2xs font-semibold px-3 py-1 rounded-lg">
          Popular
        </span>
      )}
      <div className="mb-5">
        <h3 className="text-lg font-semibold text-surface-900">{plan.name}</h3>
        <p className="text-xs text-surface-500 mt-1">{plan.description}</p>
      </div>
      <div className="mb-5">
        <span className="text-3xl font-bold text-surface-900">{plan.price}</span>
        <span className="text-sm text-surface-500 ml-1">{plan.period}</span>
      </div>
      <ul className="space-y-3 mb-6 flex-1">
        {plan.features.map((feature) => (
          <li key={feature.name} className="flex items-start gap-2.5 text-sm">
            {feature.included ? (
              <Check size={16} className="mt-0.5 shrink-0 text-green-500" />
            ) : (
              <X size={16} className="mt-0.5 shrink-0 text-surface-300" />
            )}
            <span
              className={cn(
                feature.included ? 'text-surface-700' : 'text-surface-400',
              )}
            >
              {feature.name}
            </span>
          </li>
        ))}
      </ul>
      <button
        className={cn(
          'w-full btn',
          plan.highlighted ? 'btn-primary' : 'btn-outline',
        )}
      >
        {plan.cta_label}
      </button>
    </div>
  );
}
