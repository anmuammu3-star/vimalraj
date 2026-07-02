import { Globe, ShoppingBag, Heart, GraduationCap, Building2, Plane } from 'lucide-react';

import type { Industry } from '../types';

const iconMap: Record<string, React.FC<{ size?: number }>> = {
  Globe,
  ShoppingBag,
  Heart,
  GraduationCap,
  Building2,
  Plane,
};

interface IndustryCardProps {
  industry: Industry;
}

export default function IndustryCard({ industry }: IndustryCardProps) {
  const Icon = iconMap[industry.icon] || Building2;

  return (
    <div className="card p-5 border-b-2 border-b-brand-200 transition-shadow hover:shadow-card-hover">
      <div className="w-10 h-10 rounded-lg bg-brand-50 flex items-center justify-center text-brand-600 mb-3">
        <Icon size={20} />
      </div>
      <h3 className="font-semibold text-surface-900">{industry.name}</h3>
      <p className="mt-1 text-sm text-surface-600 leading-relaxed line-clamp-2">
        {industry.description}
      </p>
    </div>
  );
}
