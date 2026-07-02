
import { Target, Eye } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import TeamMemberCard from '../components/TeamMemberCard';
import CTABanner from '../components/CTABanner';
import SEO from '../components/SEO';
import { teamMembers } from '../lib/data';

const values = [
  {
    title: 'Transparency',
    desc: 'We share what worked, what did not, and why. Every report includes honest assessment, not just highlights.',
  },
  {
    title: 'Accountability',
    desc: 'We set clear KPIs at the start and measure ourselves against them. Our performance is tied to your results.',
  },
  {
    title: 'Craftsmanship',
    desc: 'From code to copy to design, we take pride in the quality of our work. Mediocrity is not an option.',
  },
  {
    title: 'Innovation',
    desc: 'We stay ahead of industry trends and continuously test new approaches to find what works best for each client.',
  },
  {
    title: 'Respect',
    desc: 'We treat client budgets like our own money. Every rupee is spent with intention and justification.',
  },
  {
    title: 'Growth mindset',
    desc: 'We invest in our team\'s skills, tools, and knowledge so that our clients benefit from the best thinking.',
  },
];

const timeline = [
  { year: '2018', event: 'Vimal Digital Marketing founded as a freelance operation serving local Chennai businesses.' },
  { year: '2019', event: 'First full-time hires added. Expanded from SEO-only to full digital marketing services.' },
  { year: '2020', event: 'Navigated the pandemic by helping 15+ local businesses build online presence. Team grew to 8.' },
  { year: '2021', event: 'Crossed 50 active clients. Launched web development and branding divisions.' },
  { year: '2022', event: 'Opened project office in Chennai. Team expanded to 18 members across all departments.' },
  { year: '2023', event: 'Served 100+ cumulative clients. Achieved 95% client retention rate for the year.' },
  { year: '2024', event: 'Expanded services to include video production, motion graphics, and WhatsApp marketing.' },
  { year: '2025', event: 'Team of 25+ digital experts. Started serving international clients from UAE and Singapore.' },
  { year: '2026', event: 'Continued growth with focus on AI-powered marketing solutions and deeper industry specialization.' },
];

const certifications = [
  'Google Partner Certified',
  'Meta Certified Digital Marketing Associate',
  'HubSpot Content Marketing Certified',
  'Google Analytics Individual Qualification',
];

export default function About() {
  return (
    <>
      <SEO
        title="About Us"
        description="Learn about Vimal Digital Marketing — our story, team, values, and mission to help businesses grow through digital marketing."
      />

      <section className="section bg-white pt-28 pb-16 md:pt-36 md:pb-20">
        <div className="container-wide">
          <SectionHeading
            eyebrow="About us"
            title="We help businesses build their digital future"
            subtitle="Vimal Digital Marketing was founded in 2018 with a simple belief: digital marketing should deliver real, measurable results — not just likes and impressions. Since then, we have grown into a team of 25+ digital experts serving 100+ clients across 14+ industries."
            centered
          />
        </div>
      </section>

      <section className="section bg-surface-50">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeading
                eyebrow="Our story"
                title="From a laptop to a team of 25"
                subtitle="What started as a one-person freelance operation in Chennai has grown into a full-service digital marketing agency trusted by businesses across India and beyond."
              />
              <p className="mt-4 text-sm text-surface-600 leading-relaxed">
                Founder Vimal started the agency in 2018 after realizing that small and medium businesses in India
                were being underserved by digital marketing agencies that either charged premium prices or delivered
                generic strategies. His vision was to make enterprise-grade digital marketing accessible to businesses
                of all sizes — with transparent pricing, honest reporting, and strategies built on data, not assumptions.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: '100+', label: 'Clients served' },
                { value: '25+', label: 'Team members' },
                { value: '8+', label: 'Years in business' },
                { value: '95%', label: 'Client retention' },
              ].map((stat) => (
                <div key={stat.label} className="card p-6 text-center bg-white">
                  <p className="text-3xl font-bold text-brand-600">{stat.value}</p>
                  <p className="text-sm text-surface-600 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-wide">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card p-8 border-l-4 border-l-brand-500">
              <Target size={24} className="text-brand-600 mb-3" />
              <h3 className="text-lg font-semibold text-surface-900">Our Mission</h3>
              <p className="mt-2 text-sm text-surface-600 leading-relaxed">
                To make effective digital marketing accessible and accountable for every business.
                We believe that data-driven strategy, transparent reporting, and genuine partnership
                should be standard — not premium features reserved for enterprise budgets.
              </p>
            </div>
            <div className="card p-8 border-l-4 border-l-brand-500">
              <Eye size={24} className="text-brand-600 mb-3" />
              <h3 className="text-lg font-semibold text-surface-900">Our Vision</h3>
              <p className="mt-2 text-sm text-surface-600 leading-relaxed">
                To be the most trusted digital marketing partner for Indian businesses.
                We measure our success not by our growth, but by the growth of our clients.
                Every business, regardless of size or budget, deserves a digital presence they are proud of.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-surface-50">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Our values"
            title="How we work"
            subtitle="These six principles guide every decision we make and every campaign we run."
            centered
          />
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {values.map((value) => (
              <div key={value.title} className="card p-5 bg-white">
                <h3 className="font-semibold text-surface-900">{value.title}</h3>
                <p className="mt-2 text-sm text-surface-600 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Our team"
            title="Meet the people behind the work"
            subtitle="A team of strategists, creators, and technologists who care deeply about your results."
            centered
          />
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            {teamMembers.map((member) => (
              <TeamMemberCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-surface-50">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Our journey"
            title="Timeline"
            subtitle="Key milestones that shaped our agency."
            centered
          />
          <div className="mt-10 max-w-2xl mx-auto">
            <div className="relative pl-8 before:absolute before:left-3 before:top-2 before:bottom-2 before:w-px before:bg-surface-200">
              {timeline.map((item) => (
                <div key={item.year} className="relative pb-8 last:pb-0">
                  <div className="absolute left-[-1.25rem] top-1 w-2.5 h-2.5 rounded-lg bg-brand-500 border-2 border-white" />
                  <p className="text-xs font-bold text-brand-600">{item.year}</p>
                  <p className="mt-1 text-sm text-surface-600 leading-relaxed">{item.event}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Certifications"
            title="Credentials that matter"
            subtitle="We invest in industry certifications to ensure our team stays at the forefront of digital marketing."
            centered
          />
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {certifications.map((cert) => (
              <div key={cert} className="card p-5 text-center bg-surface-50">
                <p className="text-sm font-medium text-surface-900">{cert}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-surface-50">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Our office"
            title="Where we work"
            centered
          />
          <div className="mt-8 grid sm:grid-cols-3 gap-4">
            <div className="aspect-[4/3] bg-surface-200 flex items-center justify-center text-surface-400 text-sm">
              Office front
            </div>
            <div className="aspect-[4/3] bg-surface-200 flex items-center justify-center text-surface-400 text-sm">
              Team workspace
            </div>
            <div className="aspect-[4/3] bg-surface-200 flex items-center justify-center text-surface-400 text-sm">
              Meeting room
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        title="Want to work with us?"
        subtitle="Let's discuss how we can help your business grow. Free 30-minute discovery call, no strings attached."
        buttonText="Schedule a call"
        buttonHref="/contact"
      />
    </>
  );
}
