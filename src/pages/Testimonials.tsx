import { Star } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import TestimonialCard from '../components/TestimonialCard';
import CTABanner from '../components/CTABanner';
import SEO from '../components/SEO';
import { testimonials } from '../lib/data';

const averageRating =
  testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length;

const ratingBreakdown = [5, 4, 3, 2, 1].map((star) => {
  const count = testimonials.filter((t) => t.rating === star).length;
  const percentage = (count / testimonials.length) * 100;
  return { star, count, percentage };
});

export default function Testimonials() {
  return (
    <>
      <SEO
        title="Testimonials"
        description="Read what our clients say about working with Vimal Digital Marketing."
      />

      <section className="section bg-white pt-28 pb-16 md:pt-36 md:pb-20">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Testimonials"
            title="Trusted by 100+ businesses"
            subtitle="Here is what our clients have to say about working with us."
            centered
          />
        </div>
      </section>

      <section className="section bg-surface-50">
        <div className="container-wide">
          <div className="grid md:grid-cols-3 gap-8 max-w-3xl mx-auto mb-12">
            <div className="card p-6 text-center bg-white">
              <p className="text-4xl font-bold text-brand-600">
                {averageRating.toFixed(1)}
              </p>
              <div className="flex justify-center gap-0.5 mt-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={i < Math.round(averageRating) ? 'text-amber-400 fill-amber-400' : 'text-surface-200'}
                  />
                ))}
              </div>
              <p className="mt-2 text-sm text-surface-600">
                Based on {testimonials.length} reviews
              </p>
            </div>
            <div className="md:col-span-2 space-y-2">
              {ratingBreakdown.map(({ star, count, percentage }) => (
                <div key={star} className="flex items-center gap-3 text-sm">
                  <span className="text-surface-600 w-8 shrink-0">{star} star</span>
                  <div className="flex-1 h-2 bg-surface-200">
                    <div
                      className="h-full bg-amber-400"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="text-surface-500 w-8">{count}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Success stories"
            title="Measurable impact, real results"
            subtitle="Beyond kind words — here is the tangible difference we made for our clients."
            centered
          />
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.slice(0, 3).map((t) => (
              <div key={t.id} className="card p-6 bg-surface-50">
                <div className="flex items-center gap-3 mb-3">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-10 h-10 rounded-lg object-cover"
                    loading="lazy"
                  />
                  <div>
                    <p className="text-sm font-semibold text-surface-900">{t.name}</p>
                    <p className="text-2xs text-surface-500">{t.company}</p>
                  </div>
                </div>
                <p className="text-sm text-surface-600 leading-relaxed">
                  {t.success_story}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="Join 100+ happy clients"
        subtitle="Let us help you write your success story."
        buttonText="Get started"
        buttonHref="/contact"
      />
    </>
  );
}
