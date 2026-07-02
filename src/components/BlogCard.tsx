import { Link } from 'react-router-dom';
import { Calendar } from 'lucide-react';
import { formatDate } from '../utils';
import type { BlogPost } from '../types';

interface BlogCardProps {
  post: BlogPost;
}

export default function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="card overflow-hidden transition-shadow hover:shadow-card-hover">
      <Link to={`/blog/${post.slug}`} className="block relative">
        <img
          src={post.cover_image}
          alt={post.title}
          className="w-full aspect-[4/3] object-cover"
          loading="lazy"
        />
        <span className="absolute top-3 left-3 badge">{post.category}</span>
      </Link>
      <div className="p-5">
        <Link to={`/blog/${post.slug}`}>
          <h3 className="font-semibold text-surface-900 line-clamp-2 hover:text-brand-600 transition-colors">
            {post.title}
          </h3>
        </Link>
        <p className="mt-2 text-sm text-surface-600 leading-relaxed line-clamp-2">
          {post.excerpt}
        </p>
        <div className="mt-4 flex items-center justify-between text-2xs text-surface-500">
          <span>{post.author_name}</span>
          <span className="flex items-center gap-1">
            <Calendar size={12} />
            {formatDate(post.created_at)}
          </span>
        </div>
      </div>
    </article>
  );
}
