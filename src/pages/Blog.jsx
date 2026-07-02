import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, User, Tag, ArrowRight, Search } from 'lucide-react';
import { blogPosts } from '../data/products';

const allCategories = ['All', ...new Set(blogPosts.map(p => p.category))];

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = blogPosts
    .filter(p => activeCategory === 'All' || p.category === activeCategory)
    .filter(p => !search || p.title.toLowerCase().includes(search.toLowerCase()));

  const featured = blogPosts[0];

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      {/* Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <p className="text-brand-600 text-sm font-semibold mb-2">Our Blog</p>
          <h1 className="text-4xl font-bold text-gray-900 mb-3">Eye Care & Style Insights</h1>
          <p className="text-gray-500 max-w-xl">Expert tips on eye health, style guides, and the latest in eyewear trends.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Featured Post */}
        <div className="mb-12 bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="aspect-video md:aspect-auto overflow-hidden">
              <img src={featured.image} alt={featured.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-8 flex flex-col justify-center">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 bg-brand-50 px-3 py-1.5 rounded-full w-fit mb-4">
                <Tag size={11} /> {featured.category}
              </span>
              <h2 className="text-2xl font-bold text-gray-900 mb-3 leading-snug">{featured.title}</h2>
              <p className="text-gray-500 text-sm leading-relaxed mb-5">{featured.excerpt}</p>
              <div className="flex items-center gap-4 text-xs text-gray-400 mb-6">
                <span className="flex items-center gap-1.5"><User size={12} /> {featured.author}</span>
                <span className="flex items-center gap-1.5"><Clock size={12} /> {featured.readTime}</span>
                <span>{featured.date}</span>
              </div>
              <Link to={`/blog/${featured.id}`} className="inline-flex items-center gap-2 text-brand-600 font-semibold text-sm hover:gap-3 transition-all">
                Read Article <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>

        {/* Search + Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search articles..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-400 bg-white"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {allCategories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all ${
                  activeCategory === cat ? 'bg-brand-500 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:border-brand-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.slice(1).map(post => (
            <article key={post.id} className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-md transition-shadow group">
              <div className="aspect-video overflow-hidden">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-5">
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 bg-brand-50 px-2.5 py-1 rounded-full mb-3">
                  <Tag size={10} /> {post.category}
                </span>
                <h3 className="font-bold text-gray-900 mb-2 leading-snug group-hover:text-brand-600 transition-colors">{post.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed mb-4 line-clamp-2">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <img src={post.authorAvatar} alt={post.author} className="w-7 h-7 rounded-full" />
                    <div>
                      <p className="text-xs font-medium text-gray-700">{post.author}</p>
                      <p className="text-xs text-gray-400">{post.readTime}</p>
                    </div>
                  </div>
                  <Link to={`/blog/${post.id}`} className="text-brand-600 hover:text-brand-700 transition-colors">
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-4xl mb-4">📝</p>
            <h3 className="text-xl font-semibold text-gray-700">No articles found</h3>
            <p className="text-gray-400 mt-2">Try a different search or category</p>
          </div>
        )}
      </div>
    </div>
  );
}
