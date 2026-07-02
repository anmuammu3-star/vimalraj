import { Mail, Phone, MapPin } from 'lucide-react';

import SectionHeading from '../components/SectionHeading';
import ContactForm from '../components/ContactForm';
import CTABanner from '../components/CTABanner';
import SEO from '../components/SEO';

const contactInfo = [
  {
    icon: Mail,
    title: 'Email us',
    content: 'kvishnuraj83@gmail.com',
    href: 'mailto:kvishnuraj83@gmail.com',
  },
  {
    icon: Phone,
    title: 'Call us',
    content: '+91 98765 43210',
    href: 'tel:+919876543210',
  },
  {
    icon: MapPin,
    title: 'Office',
    content: 'Chennai, Tamil Nadu, India',
    href: 'https://maps.google.com',
  },
];

const businessHours = [
  { day: 'Monday – Friday', hours: '9:00 AM – 6:00 PM' },
  { day: 'Saturday', hours: '10:00 AM – 4:00 PM' },
  { day: 'Sunday', hours: 'Closed' },
];

const socialLinks = [
  { name: 'LinkedIn', href: '#' },
  { name: 'Instagram', href: '#' },
  { name: 'YouTube', href: '#' },
  { name: 'Facebook', href: '#' },
];

export default function Contact() {
  return (
    <>
      <SEO
        title="Contact Us"
        description="Get in touch with Vimal Digital Marketing. Schedule a free consultation or send us a message."
      />

      <section className="section bg-white pt-28 pb-16 md:pt-36 md:pb-20">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Contact us"
            title="Let's talk about your goals"
            subtitle="Whether you are ready to start or just exploring possibilities, we would love to hear from you."
            centered
          />
        </div>
      </section>

      <section className="section bg-surface-50">
        <div className="container-wide">
          <div className="grid sm:grid-cols-3 gap-4 max-w-3xl mx-auto mb-12">
            {contactInfo.map((item) => (
              <a
                key={item.title}
                href={item.href}
                className="card p-6 text-center bg-white hover:shadow-card-hover transition-shadow"
              >
                <item.icon size={20} className="mx-auto text-brand-600" />
                <h3 className="mt-3 font-semibold text-surface-900 text-sm">{item.title}</h3>
                <p className="mt-1 text-sm text-surface-600">{item.content}</p>
              </a>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <ContactForm />
            <div className="aspect-[4/3] bg-surface-200 flex items-center justify-center text-surface-400 text-sm">
              Google Maps placeholder
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-wide">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <SectionHeading
                eyebrow="Business hours"
                title="When to reach us"
              />
              <div className="mt-6 space-y-3">
                {businessHours.map((item) => (
                  <div key={item.day} className="flex justify-between text-sm py-2 border-b border-surface-100">
                    <span className="text-surface-700 font-medium">{item.day}</span>
                    <span className="text-surface-500">{item.hours}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <SectionHeading
                eyebrow="Follow us"
                title="Stay connected"
              />
              <div className="mt-6 flex flex-wrap gap-3">
                {socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="px-4 py-2 bg-surface-50 border border-surface-200 text-sm text-surface-700 hover:border-surface-300 transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        title="Prefer WhatsApp?"
        subtitle="Message us directly on WhatsApp and we will respond within a few hours."
        buttonText="Message on WhatsApp"
        buttonHref="/contact"
      />
    </>
  );
}
