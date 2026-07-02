import { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import PortfolioCard from '../components/PortfolioCard';
import CTABanner from '../components/CTABanner';
import SEO from '../components/SEO';
import { portfolioProjects } from '../lib/data';
import { cn } from '../utils';

const allIndustries = Array.from(
  new Set(portfolioProjects.map((p) => p.industry)),
);

export default function Portfolio() {
  const [activeIndustry, setActiveIndustry] = useState<string>('All');

  const industries = ['All', ...allIndustries];

  const filtered = activeIndustry === 'All'
    ? portfolioProjects
    : portfolioProjects.filter((p) => p.industry === activeIndustry);

  return (
    <>
      <SEO
        title="Portfolio"
        description="View our portfolio of digital marketing projects — SEO, web development, branding, and paid ads campaigns delivered for clients across industries."
      />

      <section className="section bg-white pt-28 pb-16 md:pt-36 md:pb-20">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Our work"
            title="Projects we are proud of"
            subtitle="Each project represents a partnership built on trust, strategy, and measurable results."
            centered
          />
        </div>
      </section>

      <section className="section bg-surface-50">
        <div className="container-wide">
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {industries.map((industry) => (
              <button
                key={industry}
                onClick={() => setActiveIndustry(industry)}
                className={cn(
                  'px-4 py-2 text-sm font-medium border transition-colors',
                  activeIndustry === industry
                    ? 'bg-brand-600 text-white border-brand-600'
                    : 'bg-white text-surface-600 border-surface-200 hover:border-surface-300',
                )}
              >
                {industry}
              </button>
            ))}
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project) => (
              <PortfolioCard key={project.id} project={project} />
            ))}
          </div>
          {filtered.length === 0 && (
            <p className="text-center text-sm text-surface-500 py-12">
              No projects found for this industry.
            </p>
          )}
        </div>
      </section>

      <CTABanner
        title="Want results like these?"
        subtitle="Let's discuss how we can help your business achieve similar growth."
        buttonText="Start a conversation"
        buttonHref="/contact"
      />
    </>
  );
}
