import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Quote } from 'lucide-react';

import CTABanner from '../components/CTABanner';
import SEO from '../components/SEO';
import { caseStudies } from '../lib/data';

export default function CaseStudyDetail() {
  const { slug } = useParams<{ slug: string }>();
  const cs = caseStudies.find((c) => c.slug === slug);

  if (!cs) {
    return (
      <>
        <SEO title="Case Study Not Found" />
        <section className="section bg-white pt-28 pb-16 md:pt-36 md:pb-20">
          <div className="container-narrow text-center">
            <h1 className="text-2xl font-bold text-surface-900">Case study not found</h1>
            <p className="mt-3 text-surface-600">
              The case study you are looking for does not exist or has been removed.
            </p>
            <Link to="/case-studies" className="btn btn-outline mt-6">
              <ArrowLeft size={16} />
              Back to case studies
            </Link>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <SEO
        title={cs.title}
        description={cs.title}
      />

      <section className="bg-surface-50 pt-28 pb-4 md:pt-36">
        <div className="container-wide">
          <Link
            to="/case-studies"
            className="inline-flex items-center gap-1.5 text-sm text-surface-500 hover:text-brand-600 transition-colors"
          >
            <ArrowLeft size={14} />
            Back to case studies
          </Link>
        </div>
      </section>

      <section className="relative bg-surface-100">
        <div className="container-wide">
          <div className="relative aspect-[2/1] md:aspect-[3/1] overflow-hidden">
            <img
              src={cs.cover_image}
              alt={cs.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-surface-900/60 flex items-end p-6 md:p-10">
              <div>
                <span className="badge bg-white/90 text-surface-800 text-2xs">
                  {cs.industry}
                </span>
                <h1 className="mt-3 text-xl sm:text-2xl md:text-3xl font-bold text-white">
                  {cs.title}
                </h1>
                <p className="mt-2 text-sm text-white/80">
                  Client: {cs.client_name} {cs.duration ? `| Duration: ${cs.duration}` : ''}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-wide">
          <div className="max-w-prose-custom mx-auto space-y-10">
            <div>
              <h2 className="text-lg font-semibold text-surface-900 mb-3">Client Background</h2>
              <p className="text-sm text-surface-600 leading-relaxed">{cs.client_background}</p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-surface-900 mb-3">The Challenge</h2>
              <p className="text-sm text-surface-600 leading-relaxed">{cs.challenge}</p>
            </div>

            <div className="bg-surface-50 p-6">
              <h2 className="text-lg font-semibold text-surface-900 mb-3">Research & Insights</h2>
              <p className="text-sm text-surface-600 leading-relaxed">{cs.research}</p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-surface-900 mb-3">Strategy</h2>
              <p className="text-sm text-surface-600 leading-relaxed">{cs.strategy}</p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-surface-900 mb-3">Execution</h2>
              <p className="text-sm text-surface-600 leading-relaxed">{cs.execution}</p>
            </div>

            <div className="bg-surface-50 p-6">
              <h2 className="text-lg font-semibold text-surface-900 mb-3">SEO Work</h2>
              <p className="text-sm text-surface-600 leading-relaxed">{cs.seo_work}</p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-surface-900 mb-3">Paid Ads</h2>
              <p className="text-sm text-surface-600 leading-relaxed">{cs.paid_ads}</p>
            </div>

            <div className="bg-surface-50 p-6">
              <h2 className="text-lg font-semibold text-surface-900 mb-3">Social Media Strategy</h2>
              <p className="text-sm text-surface-600 leading-relaxed">{cs.social_strategy}</p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-surface-900 mb-3">Analytics & Measurement</h2>
              <p className="text-sm text-surface-600 leading-relaxed">{cs.analytics}</p>
            </div>

            <div className="bg-brand-50 p-6 border border-brand-100">
              <h2 className="text-lg font-semibold text-surface-900 mb-4">Results</h2>
              <ul className="space-y-2">
                {cs.results.map((result, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-surface-700">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-lg bg-green-500 shrink-0" />
                    {result}
                  </li>
                ))}
              </ul>
            </div>

            <div className="card p-6 md:p-8 bg-surface-50 border-l-4 border-l-brand-500">
              <Quote size={20} className="text-brand-500 mb-2" />
              <blockquote className="text-sm text-surface-700 leading-relaxed italic">
                &ldquo;{cs.client_review.review}&rdquo;
              </blockquote>
              <div className="mt-4 flex items-center gap-3">
                {cs.client_review.image && (
                  <img
                    src={cs.client_review.image}
                    alt={cs.client_review.name}
                    className="w-10 h-10 rounded-lg object-cover"
                    loading="lazy"
                  />
                )}
                <div>
                  <p className="text-sm font-semibold text-surface-900">{cs.client_review.name}</p>
                  <p className="text-2xs text-surface-500">{cs.client_review.role}, {cs.client_name}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        title="Ready to write your success story?"
        subtitle="Let us help you achieve results like these."
        buttonText="Get in touch"
        buttonHref="/contact"
      />
    </>
  );
}
