import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Phone } from 'lucide-react';
import { cn } from '../utils';
import type { NavItem } from '../types';

const navItems: (NavItem & { children?: NavItem[] })[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  {
    label: 'Services',
    href: '/services',
    children: [
      { label: 'Digital Marketing', href: '/services/digital-marketing' },
      { label: 'Website Development', href: '/services/web-development' },
      { label: 'Branding', href: '/services/branding' },
    ],
  },
  { label: 'Industries', href: '/industries' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-surface-50/80 backdrop-blur-lg border-b border-surface-100 shadow-card'
          : 'bg-transparent',
      )}
    >
      <div className="container-wide flex items-center justify-between h-16 md:h-20">
        <Link to="/" className="text-xl font-bold text-surface-900 tracking-tight">
          Vimal
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) =>
            item.children ? (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <Link
                  to={item.href}
                  className={cn(
                    'flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-lg transition-colors',
                    isActive(item.href)
                      ? 'text-brand-600 bg-brand-50'
                      : 'text-surface-600 hover:text-surface-900 hover:bg-surface-100',
                  )}
                >
                  {item.label}
                  <ChevronDown
                    size={14}
                    className={cn(
                      'transition-transform duration-200',
                      dropdownOpen && 'rotate-180',
                    )}
                  />
                </Link>
                <div
                  className={cn(
                    'absolute top-full left-0 mt-1 w-56 bg-surface-50 border border-surface-100 rounded-xl shadow-elevated py-2 transition-all duration-200',
                    dropdownOpen
                      ? 'opacity-100 visible translate-y-0'
                      : 'opacity-0 invisible -translate-y-1',
                  )}
                >
                  {item.children.map((child) => (
                    <Link
                      key={child.label}
                      to={child.href}
                      className={cn(
                        'block px-4 py-2 text-sm transition-colors',
                        isActive(child.href)
                          ? 'text-brand-600 bg-brand-50 font-medium'
                          : 'text-surface-600 hover:text-surface-900 hover:bg-surface-50',
                      )}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={item.label}
                to={item.href}
                className={cn(
                  'px-3 py-2 text-sm font-medium rounded-lg transition-colors',
                  isActive(item.href)
                    ? 'text-brand-600 bg-brand-50'
                    : 'text-surface-600 hover:text-surface-900 hover:bg-surface-100',
                )}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="tel:+919943978051"
            className="hidden sm:inline-flex items-center gap-2 text-sm font-medium text-surface-600 hover:text-brand-600 transition-colors"
          >
            <Phone size={16} />
            <span className="hidden md:inline">+91 99439 78051</span>
          </a>
          <Link
            to="/contact"
            className="hidden sm:inline-flex btn btn-primary text-xs sm:text-sm"
          >
            Book Free Consultation
          </Link>
          <button
            className="lg:hidden p-2 rounded-lg text-surface-600 hover:bg-surface-100 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          'lg:hidden overflow-hidden transition-all duration-300',
          mobileOpen ? 'max-h-screen' : 'max-h-0',
        )}
      >
        <div className="container-wide py-4 border-t border-surface-100 space-y-1">
          {navItems.map((item) =>
            item.children ? (
              <div key={item.label}>
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className={cn(
                    'flex items-center justify-between w-full px-3 py-2 text-sm font-medium rounded-lg transition-colors',
                    isActive(item.href)
                      ? 'text-brand-600 bg-brand-50'
                      : 'text-surface-600 hover:text-surface-900 hover:bg-surface-100',
                  )}
                >
                  {item.label}
                  <ChevronDown
                    size={14}
                    className={cn(
                      'transition-transform duration-200',
                      dropdownOpen && 'rotate-180',
                    )}
                  />
                </button>
                <div
                  className={cn(
                    'overflow-hidden transition-all duration-200',
                    dropdownOpen ? 'max-h-40' : 'max-h-0',
                  )}
                >
                  <div className="ml-4 mt-1 space-y-1 pb-1">
                    {item.children.map((child) => (
                      <Link
                        key={child.label}
                        to={child.href}
                        className={cn(
                          'block px-3 py-2 text-sm rounded-lg transition-colors',
                          isActive(child.href)
                            ? 'text-brand-600 bg-brand-50 font-medium'
                            : 'text-surface-600 hover:text-surface-900 hover:bg-surface-100',
                        )}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.label}
                to={item.href}
                className={cn(
                  'block px-3 py-2 text-sm font-medium rounded-lg transition-colors',
                  isActive(item.href)
                    ? 'text-brand-600 bg-brand-50'
                    : 'text-surface-600 hover:text-surface-900 hover:bg-surface-100',
                )}
              >
                {item.label}
              </Link>
            ),
          )}
          <div className="pt-2">
            <Link to="/contact" className="btn btn-primary w-full">
              Book Free Consultation
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
