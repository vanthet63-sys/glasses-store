import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    id: 1,
    tag: 'New 2026 Collection',
    title: 'See the World',
    highlight: 'in Style',
    desc: 'Discover premium eyewear crafted for every face, every style, every moment. Free prescription lenses on every frame.',
    cta: 'Shop Now',
    ctaLink: '/products',
    image: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?w=1600&q=80',
    accent: 'from-gray-900/95 via-gray-900/70 to-transparent',
    badge: 'amber',
  },
  {
    id: 2,
    tag: 'Bestseller',
    title: 'Aviator',
    highlight: 'Classics',
    desc: 'Timeless shapes, modern materials. UV400 polarized lenses in lightweight metal frames — built for all-day comfort.',
    cta: 'View Sunglasses',
    ctaLink: '/products?category=Sunglasses',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=1600&q=80',
    accent: 'from-black/90 via-black/60 to-transparent',
    badge: 'orange',
  },
  {
    id: 3,
    tag: 'Limited Offer — 30% Off',
    title: 'Blue Light',
    highlight: 'Protection',
    desc: 'Screen time is inevitable. Our blue-light blocking lenses reduce eye strain and help you sleep better. Science-backed.',
    cta: 'Shop Eyeglasses',
    ctaLink: '/products?category=Eyeglasses',
    image: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=1600&q=80',
    accent: 'from-slate-900/90 via-slate-900/60 to-transparent',
    badge: 'blue',
  },
];

const badgeClass = {
  amber: 'bg-brand-500/20 text-brand-400 border-brand-500/30',
  orange: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
  blue: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
};

const ctaClass = {
  amber: 'bg-brand-500 hover:bg-brand-400',
  orange: 'bg-orange-500 hover:bg-orange-400',
  blue: 'bg-blue-500 hover:bg-blue-400',
};

const dotActive = {
  amber: 'bg-brand-400 w-6',
  orange: 'bg-orange-400 w-6',
  blue: 'bg-blue-400 w-6',
};

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  const goTo = useCallback((index) => {
    if (animating) return;
    setAnimating(true);
    setCurrent(index);
    setTimeout(() => setAnimating(false), 600);
  }, [animating]);

  const prev = useCallback(() => goTo((current - 1 + slides.length) % slides.length), [current, goTo]);
  const next = useCallback(() => goTo((current + 1) % slides.length), [current, goTo]);

  // Auto-advance every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(c => (c + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[current];
  
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gray-900">
      {/* Slides — cross-fade */}
      {slides.map((s, i) => (
        <div
          key={s.id}
          className={`absolute inset-0 transition-opacity duration-700 ${i === current ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
        >
          <img
            src={s.image}
            alt=""
            className="w-full h-full object-cover"
          />
          <div className={`absolute inset-0 bg-gradient-to-r ${s.accent}`} />
        </div>
      ))}

      {/* Thumbnail strip — the "2-3 pics" */}
      <div className="absolute bottom-8 right-6 z-30 hidden lg:flex flex-col gap-3">
        {slides.map((s, i) => (
          <button
            key={s.id}
            onClick={() => goTo(i)}
            className={`relative overflow-hidden rounded-xl transition-all duration-300 ${
              i === current
                ? 'w-20 h-16 ring-2 ring-white shadow-lg scale-105'
                : 'w-16 h-12 opacity-60 hover:opacity-90'
            }`}
          >
            <img src={s.image} alt={s.title} className="w-full h-full object-cover" />
            {i === current && (
              <div className="absolute inset-0 bg-white/10" />
            )}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full">
        <div className="max-w-2xl">
          <span
            key={`tag-${current}`}
            className={`inline-block text-xs font-semibold px-3 py-1.5 rounded-full mb-6 border animate-fade-in ${badgeClass[slide.badge]}`}
          >
            {slide.tag}
          </span>
          <h1
            key={`title-${current}`}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-4 leading-tight text-white animate-slide-up"
          >
            {slide.title}<br />
            <span className="text-brand-400">{slide.highlight}</span>
          </h1>
          <p
            key={`desc-${current}`}
            className="text-gray-300 text-lg mb-8 leading-relaxed max-w-lg animate-slide-up"
          >
            {slide.desc}
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to={slide.ctaLink}
              className={`inline-flex items-center gap-2 text-white font-semibold px-7 py-3.5 rounded-xl transition-all hover:gap-3 ${ctaClass[slide.badge]}`}
            >
              {slide.cta} <ArrowRight size={18} />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 border border-white/30 hover:border-white text-white font-medium px-7 py-3.5 rounded-xl transition-all"
            >
              Our Story
            </Link>
          </div>

          {/* Stats */}
          <div className="flex gap-8 mt-12">
            {[['10K+', 'Happy Customers'], ['500+', 'Frame Styles'], ['4.9★', 'Average Rating']].map(([val, label]) => (
              <div key={label}>
                <p className="text-2xl font-bold text-brand-400">{val}</p>
                <p className="text-xs text-gray-400 mt-0.5">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Prev / Next arrows */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 bg-black/30 hover:bg-black/60 backdrop-blur-sm text-white rounded-full flex items-center justify-center transition-all hover:scale-110"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={next}
        className="absolute right-4 lg:right-32 top-1/2 -translate-y-1/2 z-30 w-11 h-11 bg-black/30 hover:bg-black/60 backdrop-blur-sm text-white rounded-full flex items-center justify-center transition-all hover:scale-110"
      >
        <ChevronRight size={20} />
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
        {slides.map((s, i) => (
          <button
            key={s.id}
            onClick={() => goTo(i)}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === current ? `${dotActive[s.badge]}` : 'bg-white/40 w-2 hover:bg-white/70'
            }`}
          />
        ))}
      </div>

      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 right-0 z-30 h-0.5 bg-white/10">
        <div
          key={current}
          className="h-full bg-brand-400 animate-progress"
        />
      </div>
    </section>
  );
}
