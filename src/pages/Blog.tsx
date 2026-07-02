import { useState } from 'react';
import { Search } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import BlogCard from '../components/BlogCard';
import CTABanner from '../components/CTABanner';
import SEO from '../components/SEO';
import { blogPosts } from '../lib/data';
import { cn } from '../utils';

const allCategories = Array.from(new Set(blogPosts.map((p) => p.category)));

export default function Blog() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', ...allCategories];

  const filtered = blogPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      activeCategory === 'All' || post.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <SEO
        title="Blog"
        description="Digital marketing insights, guides, and strategies from the Vimal team. SEO, Google Ads, social media, web development, and branding tips."
      />

      <section className="section bg-white pt-28 pb-16 md:pt-36 md:pb-20">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Blog"
            title="Marketing insights that actually help"
            subtitle="Practical advice, strategies, and guides from our team of digital marketing experts."
            centered
          />
        </div>
      </section>

      <section className="section bg-surface-50">
        <div className="container-wide">
          <div className="flex flex-col sm:flex-row items-center gap-4 mb-10">
            <div className="relative flex-1 w-full sm:max-w-sm">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search articles..."
                className="input pl-9 w-full"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    'px-3 py-1.5 text-xs font-medium border transition-colors',
                    activeCategory === cat
                      ? 'bg-brand-600 text-white border-brand-600'
                      : 'bg-white text-surface-600 border-surface-200 hover:border-surface-300',
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filtered.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <p className="text-center text-sm text-surface-500 py-12">
              No articles found matching your search.
            </p>
          )}
        </div>
      </section>

      <CTABanner
        title="Want more marketing tips?"
        subtitle="Subscribe to our newsletter and get the latest insights delivered to your inbox every month."
        buttonText="Subscribe now"
        buttonHref="/contact"
      />
    </>
  );
}
