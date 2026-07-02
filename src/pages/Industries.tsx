import SectionHeading from '../components/SectionHeading';
import IndustryCard from '../components/IndustryCard';
import CTABanner from '../components/CTABanner';
import SEO from '../components/SEO';
import { industries } from '../lib/data';

export default function Industries() {
  return (
    <>
      <SEO
        title="Industries"
        description="Industry-specific digital marketing solutions for healthcare, real estate, education, restaurants, and more."
      />

      <section className="section bg-white pt-28 pb-16 md:pt-36 md:pb-20">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Industries we serve"
            title="Deep expertise across 14+ industries"
            subtitle="We don't believe in one-size-fits-all marketing. Each industry has unique challenges, audiences, and regulations — and our strategies are tailored accordingly."
            centered
          />
        </div>
      </section>

      <section className="section bg-surface-50">
        <div className="container-wide">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {industries.map((industry) => (
              <IndustryCard key={industry.id} industry={industry} />
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="Don't see your industry?"
        subtitle="We likely have experience in it. Contact us and let's discuss how we can help your specific business."
        buttonText="Talk to us"
        buttonHref="/contact"
      />
    </>
  );
}
