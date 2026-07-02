import { Link } from 'react-router-dom';
import {
  ArrowRight,
  TrendingUp,
  Globe,
  Palette,
  Search,
  Share2,
  Code,
  Smartphone,
  BarChart3,
} from 'lucide-react';
import { slugify } from '../utils';
import type { Service } from '../types';

const iconMap: Record<string, React.FC<{ size?: number }>> = {
  TrendingUp,
  Globe,
  Palette,
  Search,
  Share2,
  Code,
  Smartphone,
  BarChart3,
};

interface ServiceCardProps {
  service: Service;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  const Icon = iconMap[service.icon] || BarChart3;

  return (
    <article className="card border-t-4 border-t-brand-500 p-6 transition-shadow hover:shadow-card-hover">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-lg bg-brand-50 flex items-center justify-center text-brand-600 shrink-0">
          <Icon size={20} />
        </div>
        <h3 className="text-lg font-semibold text-surface-900">
          {service.title}
        </h3>
      </div>
      <p className="text-sm text-surface-600 leading-relaxed line-clamp-3">
        {service.description}
      </p>
      <ul className="mt-4 space-y-1.5">
        {service.features.slice(0, 4).map((feature) => (
          <li
            key={feature}
            className="text-xs text-surface-500 flex items-start gap-2"
          >
            <span className="mt-1.5 w-1 h-1 rounded-lg bg-brand-400 shrink-0" />
            {feature}
          </li>
        ))}
      </ul>
      <Link
        to={`/services/${slugify(service.title)}`}
        className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-brand-600 hover:text-brand-700 transition-colors"
      >
        Learn more
        <ArrowRight size={14} />
      </Link>
    </article>
  );
}
