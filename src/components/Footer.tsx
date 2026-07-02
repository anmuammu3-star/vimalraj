import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer role="contentinfo" className="bg-surface-900 text-surface-300">
      <div className="container-wide py-14 md:py-20">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <Link to="/" className="text-xl font-bold text-white tracking-tight">
              Vimal
            </Link>
            <p className="mt-3 text-sm text-surface-400 leading-relaxed max-w-xs">
              Digital marketing agency helping businesses grow with data-driven
              strategies, web development, and branding solutions.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2.5">
              {[
                { label: 'About Us', href: '/about' },
                { label: 'Services', href: '/services' },
                { label: 'Portfolio', href: '/portfolio' },
                { label: 'Case Studies', href: '/case-studies' },
                { label: 'Blog', href: '/blog' },
                { label: 'Contact', href: '/contact' },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-sm text-surface-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="mt-0.5 shrink-0 text-surface-500" />
                <span className="text-sm text-surface-400">
                  Chennai, Tamil Nadu, India
                </span>
              </li>
              <li>
                <a
                  href="tel:+919943978051"
                  className="inline-flex items-center gap-2.5 text-sm text-surface-400 hover:text-white transition-colors"
                >
                  <Phone size={16} className="shrink-0 text-surface-500" />
                  +91 99439 78051
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@vimaldigital.com"
                  className="inline-flex items-center gap-2.5 text-sm text-surface-400 hover:text-white transition-colors"
                >
                  <Mail size={16} className="shrink-0 text-surface-500" />
                  hello@vimaldigital.com
                </a>
              </li>
            </ul>
            <div className="mt-5 flex items-center gap-4">
              {['LinkedIn', 'Twitter', 'Instagram', 'Facebook'].map((name) => (
                <a
                  key={name}
                  href="#"
                  className="text-sm text-surface-500 hover:text-brand-400 transition-colors"
                >
                  {name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-surface-800">
        <div className="container-wide py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-surface-500">
            &copy; {new Date().getFullYear()} Vimal Digital Marketing. All rights
            reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link
              to="/privacy"
              className="text-xs text-surface-500 hover:text-surface-300 transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="text-xs text-surface-500 hover:text-surface-300 transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
