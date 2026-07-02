import SectionHeading from '../components/SectionHeading';
import PricingCard from '../components/PricingCard';
import FAQAccordion from '../components/FAQAccordion';
import CTABanner from '../components/CTABanner';
import SEO from '../components/SEO';
import { pricingPlans, faqItems } from '../lib/data';

const allFeatures = [
  'SEO optimization',
  'Google Business Profile management',
  'Social media management',
  'Monthly posts',
  'Performance reports',
  'Support response time',
  'Google Ads management',
  'Content marketing',
  'Website development',
  'Brand identity',
  'Video content',
  'Dedicated account manager',
  'WhatsApp marketing',
  'Competitor analysis',
  'Conversion rate optimization',
  'Email marketing',
  'Influencer marketing',
  'Reputation management',
];

export default function Pricing() {
  const pricingFaqItems = faqItems.filter(
    (item) => item.category === 'Pricing' || item.category === 'Process',
  );

  return (
    <>
      <SEO
        title="Pricing"
        description="Transparent pricing plans for digital marketing services. No hidden fees, no long-term contracts."
      />

      <section className="section bg-white pt-28 pb-16 md:pt-36 md:pb-20">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Pricing"
            title="Simple, transparent pricing"
            subtitle="No hidden fees, no surprise charges. What you see is what you pay. All plans are month-to-month with no long-term contracts."
            centered
          />
        </div>
      </section>

      <section className="section bg-surface-50">
        <div className="container-wide">
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {pricingPlans.map((plan) => (
              <PricingCard key={plan.id} plan={plan} />
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Compare plans"
            title="Feature comparison"
            subtitle="See exactly what each plan includes."
            centered
          />

          <div className="mt-10 overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b border-surface-200">
                  <th className="text-left py-3 pr-4 font-semibold text-surface-900">Feature</th>
                  {pricingPlans.map((plan) => (
                    <th key={plan.id} className="text-center py-3 px-4 font-semibold text-surface-900">
                      {plan.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {allFeatures.map((feature) => (
                  <tr key={feature} className="border-b border-surface-100">
                    <td className="py-3 pr-4 text-surface-700">{feature}</td>
                    {pricingPlans.map((plan) => {
                      const match = plan.features.find(
                        (f) => f.name.toLowerCase().includes(feature.toLowerCase().split(' ')[0]),
                      );
                      return (
                        <td key={plan.id} className="text-center py-3 px-4">
                          <span
                            className={`inline-block w-4 h-4 rounded-lg ${
                              match?.included ? 'bg-green-500' : 'bg-surface-200'
                            }`}
                          />
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section bg-surface-50">
        <div className="container-wide">
          <SectionHeading
            eyebrow="FAQ"
            title="Frequently asked questions"
            subtitle="Answers to common questions about our pricing and process."
            centered
          />
          <div className="mt-10 max-w-2xl mx-auto">
            <FAQAccordion items={pricingFaqItems} />
          </div>
        </div>
      </section>

      <CTABanner
        title="Not sure which plan fits?"
        subtitle="Tell us about your business and goals. We will recommend the right plan — or build a custom one for you."
        buttonText="Get a recommendation"
        buttonHref="/contact"
      />
    </>
  );
}
