import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle } from 'lucide-react';
import Hero from '../components/Hero';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import PortfolioCard from '../components/PortfolioCard';
import IndustryCard from '../components/IndustryCard';
import TestimonialCard from '../components/TestimonialCard';
import BlogCard from '../components/BlogCard';
import CTABanner from '../components/CTABanner';
import Newsletter from '../components/Newsletter';
import SEO from '../components/SEO';
import { services, portfolioProjects, industries, testimonials, blogPosts } from '../lib/data';

const trustedBrands = [
  'Vibgyor Hospitals', 'Spice Kitchen', 'Sharma Realty',
  'Meenakshi Jewellers', 'EduVator Learning', 'GreenLeaf Organics',
  'Kapoor Fashion Studio', 'Patel Constructions', 'Reddy Academy',
];

const whyChooseUs = [
  {
    title: 'Data-driven decision making',
    desc: 'Every strategy, campaign, and creative is backed by analytics and real performance data.',
  },
  {
    title: 'Industry-specific expertise',
    desc: 'We bring deep knowledge across 14+ industries with proven playbooks for each vertical.',
  },
  {
    title: 'Transparent reporting',
    desc: 'Monthly reports with clear metrics, honest assessments, and actionable recommendations.',
  },
  {
    title: 'No long-term contracts',
    desc: 'Month-to-month engagement. We earn your business every month through results, not contracts.',
  },
  {
    title: 'Dedicated account manager',
    desc: 'A single point of contact who knows your business, your goals, and your metrics inside out.',
  },
  {
    title: 'End-to-end execution',
    desc: 'From strategy to design to development to reporting — everything under one roof.',
  },
];

export default function Home() {
  return (
    <>
      <SEO />
      <Hero
        title="Digital marketing that delivers measurable growth"
        subtitle="We help businesses across India build their digital presence, attract customers, and grow revenue through SEO, paid ads, web development, and branding strategies that actually work."
        ctaText="Get a free consultation"
        ctaHref="/contact"
        secondaryCtaText="View our work"
        secondaryCtaHref="/portfolio"
      />

      <section className="section bg-surface-100">
        <div className="container-wide">
          <p className="text-xs text-surface-500 text-center uppercase tracking-widest mb-6">
            Trusted by businesses across India
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {trustedBrands.map((brand) => (
              <span
                key={brand}
                className="px-4 py-2 bg-white border border-surface-200 text-sm text-surface-700"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-surface-50">
        <div className="container-wide">
          <SectionHeading
            eyebrow="What we do"
            title="Full-service digital marketing"
            subtitle="From SEO to web development to branding, we offer everything you need to grow your business online."
            centered
          />
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.slice(0, 6).map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link to="/services" className="btn btn-outline">
              View all services
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <SectionHeading
                eyebrow="Why choose us"
                title="We treat your business like our own"
                subtitle="Every client gets the same level of strategic thinking, attention to detail, and accountability that we demand for ourselves."
              />
              <div className="mt-8 space-y-5">
                {whyChooseUs.map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <CheckCircle size={20} className="mt-0.5 shrink-0 text-brand-500" />
                    <div>
                      <h3 className="font-semibold text-surface-900 text-sm">{item.title}</h3>
                      <p className="text-sm text-surface-600 leading-relaxed mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="card p-8 bg-brand-50 border-brand-100">
              <p className="text-xs text-brand-600 font-semibold uppercase tracking-widest">By the numbers</p>
              <div className="mt-6 grid grid-cols-2 gap-6">
                {[
                  { value: '100+', label: 'Clients served' },
                  { value: '14+', label: 'Industries' },
                  { value: '340%', label: 'Avg. traffic increase' },
                  { value: '95%', label: 'Client retention' },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="text-3xl font-bold text-brand-700">{stat.value}</p>
                    <p className="text-sm text-surface-600 mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-surface-100">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Featured projects"
            title="Work that speaks for itself"
            subtitle="Real results for real businesses across industries."
            centered
          />
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolioProjects.slice(0, 3).map((project) => (
              <PortfolioCard key={project.id} project={project} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link to="/portfolio" className="btn btn-outline">
              View all projects
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section bg-surface-50">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Industries"
            title="We speak your language"
            subtitle="Deep domain expertise across the industries that matter most to Indian businesses."
            centered
          />
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            {industries.slice(0, 6).map((industry) => (
              <IndustryCard key={industry.id} industry={industry} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link to="/industries" className="btn btn-outline">
              Explore all industries
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Testimonials"
            title="What our clients say"
            subtitle="Don't take our word for it. Hear from the businesses we've helped."
            centered
          />
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.slice(0, 3).map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link to="/testimonials" className="btn btn-outline">
              Read more reviews
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section bg-surface-100">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Latest insights"
            title="Articles & guides"
            subtitle="Practical marketing advice from our team of experts."
            centered
          />
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.slice(0, 3).map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link to="/blog" className="btn btn-outline">
              Read all articles
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <CTABanner
        title="Ready to grow your business?"
        subtitle="Schedule a free consultation and discover how digital marketing can transform your business."
        buttonText="Book a free call"
        buttonHref="/contact"
      />

      <section className="section bg-surface-50">
        <div className="container-wide">
          <div className="max-w-prose-narrow mx-auto text-center">
            <SectionHeading
              eyebrow="Stay updated"
              title="Subscribe to our newsletter"
              subtitle="Get the latest digital marketing insights, strategies, and case studies delivered to your inbox every month."
              centered
            />
            <div className="mt-6 max-w-md mx-auto">
              <Newsletter />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
