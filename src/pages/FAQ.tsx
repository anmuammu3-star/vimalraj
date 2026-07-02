import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, ArrowRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import FAQAccordion from '../components/FAQAccordion';
import CTABanner from '../components/CTABanner';
import SEO from '../components/SEO';
import { faqItems } from '../lib/data';
import { cn } from '../utils';

const allCategories = Array.from(
  new Set(faqItems.map((item) => item.category).filter(Boolean) as string[]),
);

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', ...allCategories];

  const filtered =
    activeCategory === 'All'
      ? faqItems
      : faqItems.filter((item) => item.category === activeCategory);

  return (
    <>
      <SEO
        title="FAQ"
        description="Frequently asked questions about digital marketing, SEO, Google Ads, social media marketing, web development, and branding."
      />

      <section className="section bg-white pt-28 pb-16 md:pt-36 md:pb-20">
        <div className="container-wide">
          <SectionHeading
            eyebrow="FAQ"
            title="Frequently asked questions"
            subtitle="Everything you need to know about working with Vimal Digital Marketing. Still have questions? We are happy to help."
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
          <div className="max-w-2xl mx-auto">
            <FAQAccordion items={filtered} />
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-wide">
          <div className="max-w-lg mx-auto card p-8 text-center bg-surface-50">
            <MessageCircle size={28} className="mx-auto text-brand-600" />
            <h3 className="mt-3 text-lg font-semibold text-surface-900">
              Still have questions?
            </h3>
            <p className="mt-2 text-sm text-surface-600">
              Cannot find the answer you are looking for? Reach out to us directly
              and we will get back to you within 24 hours.
            </p>
            <Link to="/contact" className="btn btn-primary mt-5">
              Contact us
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <CTABanner
        title="Ready to get started?"
        subtitle="Book a free 30-minute discovery call to discuss your business goals."
        buttonText="Book a call"
        buttonHref="/contact"
      />
    </>
  );
}
