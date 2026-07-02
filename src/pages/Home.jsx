import { Link } from 'react-router-dom';
import { Shield, Truck, RefreshCw, Star, ChevronRight, ArrowRight } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import HeroSlider from '../components/HeroSlider';
import { products } from '../data/products';

const featuredProducts = products.slice(0, 4);

const testimonials = [
  { name: 'Emily R.', rating: 5, text: 'Love my new aviators! The quality is outstanding and they arrived in just 2 days.', avatar: 'https://i.pravatar.cc/40?img=1' },
  { name: 'Marcus T.', rating: 5, text: 'Perfect fit, great lenses. My prescription was spot on. Will definitely order again!', avatar: 'https://i.pravatar.cc/40?img=8' },
  { name: 'Sofia L.', rating: 5, text: 'The cat eye frames are stunning. So many compliments! Packaging was beautiful too.', avatar: 'https://i.pravatar.cc/40?img=47' },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSlider />

      {/* Features Bar */}
      <section className="bg-brand-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 text-white text-sm font-medium">
            {[
              [Truck, 'Free Shipping over $75'],
              [RefreshCw, '30-Day Easy Returns'],
              [Shield, '2-Year Warranty'],
            ].map(([Icon, text]) => (
              <div key={text} className="flex items-center gap-2">
                <Icon size={16} />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900">Shop by Category</h2>
          <p className="text-gray-500 mt-2">Find your perfect pair across our collections</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: 'Sunglasses', img: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&q=80', count: 45 },
            { name: 'Eyeglasses', img: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=400&q=80', count: 62 },
            { name: 'Sports', img: 'https://images.unsplash.com/photo-1625591342274-013866180186?w=400&q=80', count: 28 },
            { name: 'Kids', img: 'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=400&q=80', count: 33 },
          ].map(cat => (
            <Link
              key={cat.name}
              to={`/products?category=${cat.name}`}
              className="relative overflow-hidden rounded-2xl aspect-[4/3] group"
            >
              <img src={cat.img} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-0 left-0 p-4 text-white">
                <p className="font-bold text-lg">{cat.name}</p>
                <p className="text-xs text-gray-300">{cat.count} styles</p>
              </div>
              <div className="absolute top-3 right-3 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <ChevronRight size={14} className="text-white" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Featured Products</h2>
              <p className="text-gray-500 mt-1">Our most loved styles this season</p>
            </div>
            <Link to="/products" className="flex items-center gap-1.5 text-brand-600 font-medium text-sm hover:gap-2.5 transition-all">
              View all <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Banner */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-brand-500 to-orange-500 rounded-3xl overflow-hidden">
          <div className="flex flex-col md:flex-row items-center justify-between p-10 md:p-14 gap-8">
            <div className="text-white max-w-md">
              <p className="text-brand-100 text-sm font-medium mb-2">Limited Time Offer</p>
              <h2 className="text-4xl font-bold mb-4">Get 30% Off Your First Order</h2>
              <p className="text-brand-100 mb-6">Use code <span className="font-bold text-white bg-white/20 px-2 py-0.5 rounded">WELCOME30</span> at checkout</p>
              <Link to="/products" className="inline-flex items-center gap-2 bg-white text-brand-600 font-bold px-7 py-3 rounded-xl hover:bg-brand-50 transition-colors">
                Shop Now <ArrowRight size={16} />
              </Link>
            </div>
            <div className="hidden md:block">
              <img
                src="https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&q=80"
                alt="Promo"
                className="w-64 h-48 object-cover rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">What Our Customers Say</h2>
            <p className="text-gray-500 mt-2">Trusted by thousands of happy customers</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div className="flex mb-3">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} size={14} className="text-brand-400 fill-brand-400" />
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <img src={t.avatar} alt={t.name} className="w-9 h-9 rounded-full" />
                  <p className="font-semibold text-sm text-gray-900">{t.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
