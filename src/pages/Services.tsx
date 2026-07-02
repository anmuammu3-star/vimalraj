import { useState } from 'react';


import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import CTABanner from '../components/CTABanner';
import SEO from '../components/SEO';
import { services } from '../lib/data';
import { cn } from '../utils';

const categories = ['All', 'Digital Marketing', 'Website Development', 'Branding'] as const;

const steps = [
  {
    num: '01',
    title: 'Discovery',
    desc: 'We learn about your business, goals, target audience, competitive landscape, and current marketing efforts through a detailed discovery session.',
  },
  {
    num: '02',
    title: 'Strategy',
    desc: 'Based on our findings, we develop a tailored marketing strategy with clear KPIs, channel selection, budget allocation, and timeline.',
  },
  {
    num: '03',
    title: 'Execution',
    desc: 'Our team executes the strategy — from SEO audits to ad campaign launches to website development — with weekly progress updates.',
  },
  {
    num: '04',
    title: 'Optimize',
    desc: 'We continuously monitor performance, analyze data, and refine strategies to improve results. Monthly reports keep you informed.',
  },
];

export default function Services() {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filtered = activeCategory === 'All'
    ? services
    : services.filter((s) => s.category === activeCategory);

  return (
    <>
      <SEO
        title="Services"
        description="Comprehensive digital marketing services including SEO, Google Ads, social media marketing, web development, and branding."
      />

      <section className="section bg-white pt-28 pb-16 md:pt-36 md:pb-20">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Our services"
            title="Everything you need to grow online"
            subtitle="From search engine optimization to complete brand identity design, we offer end-to-end digital marketing services under one roof."
            centered
          />
        </div>
      </section>

      <section className="section bg-surface-50">
        <div className="container-wide">
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  'px-4 py-2 text-sm font-medium border transition-colors',
                  activeCategory === cat
                    ? 'bg-brand-600 text-white border-brand-600'
                    : 'bg-white text-surface-600 border-surface-200 hover:border-surface-300',
                )}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-wide">
          <SectionHeading
            eyebrow="How we work"
            title="From discovery to results"
            subtitle="A proven four-step process that ensures every campaign is built on strategy, executed with precision, and optimized for performance."
            centered
          />
          <div className="mt-12 grid lg:grid-cols-4 gap-8 relative">
            {steps.map((step, i) => (
              <div key={step.num} className="relative">
                <div className="card p-6 bg-surface-50 text-center h-full">
                  <div className="w-12 h-12 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center mx-auto text-lg font-bold">
                    {step.num}
                  </div>
                  <h3 className="mt-4 font-semibold text-surface-900">{step.title}</h3>
                  <p className="mt-2 text-sm text-surface-600 leading-relaxed">{step.desc}</p>
                </div>
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-6 -right-4 w-8 h-px bg-surface-300" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="Not sure which service you need?"
        subtitle="Tell us about your business goals, and we will recommend the right strategy — no obligation."
        buttonText="Get a recommendation"
        buttonHref="/contact"
      />
    </>
  );
}
