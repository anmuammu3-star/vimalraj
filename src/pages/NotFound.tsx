import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';

export default function NotFound() {
  return (
    <>
      <SEO title="404 — Page Not Found" />
      <section className="section bg-surface-50 min-h-[70vh] flex items-center">
        <div className="container-narrow text-center">
          <p className="text-6xl sm:text-7xl font-bold text-brand-600">404</p>
          <h1 className="mt-4 text-2xl sm:text-3xl font-bold text-surface-900">
            Page not found
          </h1>
          <p className="mt-3 text-surface-600 max-w-sm mx-auto">
            The page you are looking for does not exist or has been moved.
            Let us help you find what you need.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/" className="btn btn-primary">
              <ArrowLeft size={16} />
              Go home
            </Link>
            <Link to="/contact" className="btn btn-outline">
              Contact us
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
