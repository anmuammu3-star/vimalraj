import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3 } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import CTABanner from '../components/CTABanner';
import SEO from '../components/SEO';
import { caseStudies } from '../lib/data';

export default function CaseStudies() {
  return (
    <>
      <SEO
        title="Case Studies"
        description="In-depth case studies showing how we helped businesses achieve measurable growth through digital marketing."
      />

      <section className="section bg-white pt-28 pb-16 md:pt-36 md:pb-20">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Case studies"
            title="Real problems. Real strategies. Real results."
            subtitle="Detailed breakdowns of how we approached specific challenges and the measurable impact we delivered for our clients."
            centered
          />
        </div>
      </section>

      <section className="section bg-surface-50">
        <div className="container-wide">
          <div className="space-y-8">
            {caseStudies.map((cs) => (
              <article
                key={cs.id}
                className="card overflow-hidden bg-white grid md:grid-cols-3"
              >
                <div className="md:col-span-1">
                  <img
                    src={cs.cover_image}
                    alt={cs.title}
                    className="w-full h-full object-cover aspect-[4/3] md:aspect-auto"
                    loading="lazy"
                  />
                </div>
                <div className="md:col-span-2 p-6 md:p-8 flex flex-col justify-center">
                  <span className="badge bg-brand-50 text-brand-700 text-2xs self-start">
                    {cs.industry}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold text-surface-900">
                    {cs.title}
                  </h3>
                  <p className="mt-2 text-sm text-surface-600 leading-relaxed line-clamp-2">
                    {cs.client_background.slice(0, 200)}...
                  </p>
                  <div className="mt-4 flex flex-wrap gap-4">
                    {cs.results.slice(0, 3).map((result) => (
                      <div key={result} className="flex items-center gap-1.5 text-xs text-surface-500">
                        <BarChart3 size={12} className="text-green-500" />
                        {result}
                      </div>
                    ))}
                  </div>
                  <Link
                    to={`/case-studies/${cs.slug}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-brand-600 hover:text-brand-700 transition-colors"
                  >
                    Read full case study
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="Want a case study like yours?"
        subtitle="Partner with us and become our next success story."
        buttonText="Get started"
        buttonHref="/contact"
      />
    </>
  );
}
