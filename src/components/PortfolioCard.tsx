import { Link } from 'react-router-dom';

import type { PortfolioProject } from '../types';

interface PortfolioCardProps {
  project: PortfolioProject;
}

export default function PortfolioCard({ project }: PortfolioCardProps) {
  return (
    <article className="card overflow-hidden transition-shadow hover:shadow-card-hover">
      <div className="relative">
        <img
          src={project.banner_image}
          alt={project.title}
          className="w-full aspect-[16/9] object-cover"
          loading="lazy"
        />
        <span className="absolute top-3 left-3 badge bg-surface-50/90 text-surface-700 text-2xs">
          {project.industry}
        </span>
      </div>
      <div className="p-5">
        <h3 className="font-semibold text-surface-900">{project.title}</h3>
        <p className="mt-1 text-xs text-surface-500">
          {project.services_used.join(', ')}
        </p>
        {project.results && project.results.length > 0 && (
          <div className="mt-4 grid grid-cols-2 gap-3">
            {project.results.slice(0, 4).map((result) => (
              <div key={result.metric}>
                <p className="text-sm font-bold text-brand-600">{result.value}</p>
                <p className="text-2xs text-surface-500">{result.metric}</p>
              </div>
            ))}
          </div>
        )}
        <Link
          to={`/portfolio/${project.slug}`}
          className="mt-4 inline-block text-xs font-medium text-brand-600 hover:text-brand-700 transition-colors"
        >
          View project &rarr;
        </Link>
      </div>
    </article>
  );
}
