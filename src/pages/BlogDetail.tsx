import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, Tag, Share2, Check } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import BlogCard from '../components/BlogCard';
import CTABanner from '../components/CTABanner';
import SEO from '../components/SEO';
import { blogPosts } from '../lib/data';
import { formatDate } from '../utils';


export default function BlogDetail() {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);
  const [copied, setCopied] = useState(false);

  if (!post) {
    return (
      <>
        <SEO title="Article Not Found" />
        <section className="section bg-white pt-28 pb-16 md:pt-36 md:pb-20">
          <div className="container-narrow text-center">
            <h1 className="text-2xl font-bold text-surface-900">Article not found</h1>
            <p className="mt-3 text-surface-600">
              The article you are looking for does not exist or has been removed.
            </p>
            <Link to="/blog" className="btn btn-outline mt-6">
              <ArrowLeft size={16} />
              Back to blog
            </Link>
          </div>
        </section>
      </>
    );
  }

  const relatedPosts = blogPosts
    .filter((p) => p.slug !== slug && p.category === post.category)
    .slice(0, 3);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* silently fail */
    }
  };

  return (
    <>
      <SEO
        title={post.title}
        description={post.excerpt}
      />

      <section className="bg-surface-50 pt-28 pb-4 md:pt-36">
        <div className="container-wide">
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-sm text-surface-500 hover:text-brand-600 transition-colors"
          >
            <ArrowLeft size={14} />
            Back to blog
          </Link>
        </div>
      </section>

      <article>
        <header className="section bg-white">
          <div className="container-narrow">
            <span className="badge bg-brand-50 text-brand-700 text-2xs">
              {post.category}
            </span>
            <h1 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-bold text-surface-900 leading-tight">
              {post.title}
            </h1>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-surface-500">
              <div className="flex items-center gap-2">
                {post.author_image && (
                  <img
                    src={post.author_image}
                    alt={post.author_name}
                    className="w-7 h-7 rounded-lg object-cover"
                    loading="lazy"
                  />
                )}
                <span>{post.author_name}</span>
              </div>
              <span className="flex items-center gap-1">
                <Calendar size={14} />
                {formatDate(post.created_at)}
              </span>
              <span className="flex items-center gap-1">
                <Clock size={14} />
                {post.reading_time} min read
              </span>
            </div>
          </div>
        </header>

        <div className="section bg-surface-50 pt-0">
          <div className="container-narrow">
            <img
              src={post.cover_image}
              alt={post.title}
              className="w-full aspect-[2/1] object-cover"
              loading="lazy"
            />
          </div>
        </div>

        <div className="section bg-white">
          <div className="container-narrow">
            <div className="prose-custom text-sm text-surface-700 leading-relaxed whitespace-pre-line">
              {post.content}
            </div>
          </div>
        </div>

        <div className="section bg-surface-50">
          <div className="container-narrow">
            {post.tags.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <Tag size={14} className="text-surface-400" />
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-white border border-surface-200 text-xs text-surface-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
            <div className="mt-4">
              <button
                onClick={handleShare}
                className="btn btn-outline text-sm"
              >
                {copied ? (
                  <>
                    <Check size={14} />
                    Copied!
                  </>
                ) : (
                  <>
                    <Share2 size={14} />
                    Copy link
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {relatedPosts.length > 0 && (
          <section className="section bg-white">
            <div className="container-wide">
              <SectionHeading
                title="Related articles"
                subtitle="Continue reading from the same category."
                centered
              />
              <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedPosts.map((rp) => (
                  <BlogCard key={rp.id} post={rp} />
                ))}
              </div>
            </div>
          </section>
        )}
      </article>

      <CTABanner
        title="Want more insights like this?"
        subtitle="Subscribe to our newsletter for the latest marketing tips and strategies."
        buttonText="Subscribe"
        buttonHref="/contact"
      />
    </>
  );
}
