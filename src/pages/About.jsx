import { Link } from 'react-router-dom';
import { Users, Award, Globe, Heart, ArrowRight } from 'lucide-react';

const team = [
  { name: 'Alexandra Chen', role: 'Founder & CEO', avatar: 'https://i.pravatar.cc/150?img=47', bio: 'Former optical engineer with a passion for merging technology and style.' },
  { name: 'Marcus Reid', role: 'Head of Design', avatar: 'https://i.pravatar.cc/150?img=68', bio: 'Trained at Parsons, brings 15 years of luxury eyewear design experience.' },
  { name: 'Priya Sharma', role: 'Head of Optometry', avatar: 'https://i.pravatar.cc/150?img=56', bio: 'Certified optometrist ensuring every product meets clinical quality standards.' },
  { name: 'David Kim', role: 'CTO', avatar: 'https://i.pravatar.cc/150?img=12', bio: 'Builds the technology stack that powers our virtual try-on experience.' },
];

const milestones = [
  { year: '2018', event: 'Founded in San Francisco with a small collection of 20 frames' },
  { year: '2020', event: 'Reached 10,000 customers and launched prescription lens service' },
  { year: '2022', event: 'Opened flagship stores in NYC, LA, and Chicago' },
  { year: '2024', event: 'Launched virtual try-on AR technology' },
  { year: '2026', event: 'Celebrating 100,000+ happy customers worldwide' },
];

export default function About() {
  return (
    <div className="min-h-screen bg-white pt-16">
      {/* Hero */}
      <section className="relative bg-gray-900 text-white py-24 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=1600&q=80"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-brand-500/20 text-brand-400 text-xs font-semibold px-3 py-1.5 rounded-full mb-6 border border-brand-500/30">
            Our Story
          </span>
          <h1 className="text-5xl font-bold mb-6">We Believe Everyone Deserves<br /><span className="text-brand-400">Perfect Vision</span></h1>
          <p className="text-gray-300 text-lg leading-relaxed max-w-2xl mx-auto">
            Spectra was born from a simple idea: premium eyewear shouldn't cost a fortune. We design, source, and sell direct — cutting out the middleman so you get quality without the markup.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-brand-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-white text-center">
            {[
              [Users, '100K+', 'Happy Customers'],
              [Award, '500+', 'Frame Styles'],
              [Globe, '50+', 'Countries Served'],
              [Heart, '4.9★', 'Average Rating'],
            ].map(([Icon, val, label]) => (
              <div key={label}>
                <Icon size={24} className="mx-auto mb-2 opacity-80" />
                <p className="text-3xl font-bold">{val}</p>
                <p className="text-brand-100 text-sm mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-brand-600 text-sm font-semibold mb-3">Our Mission</p>
            <h2 className="text-4xl font-bold text-gray-900 mb-5">Democratizing Premium Eyewear</h2>
            <p className="text-gray-600 leading-relaxed mb-5">
              The traditional eyewear industry is dominated by a single conglomerate that marks up prices 10-20x. We started Spectra to change that — partnering directly with the same manufacturers who supply luxury brands, and passing the savings on to you.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Every frame is designed in-house, rigorously tested by our optical team, and backed by our 30-day return guarantee. Because your vision — literally and figuratively — matters to us.
            </p>
            <Link to="/products" className="inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors">
              Shop the Collection <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&q=80" alt="" className="rounded-2xl aspect-square object-cover" />
            <img src="https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=400&q=80" alt="" className="rounded-2xl aspect-square object-cover mt-8" />
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Our Journey</h2>
            <p className="text-gray-500 mt-2">From startup to global brand</p>
          </div>
          <div className="relative">
            <div className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-0.5 bg-gray-200" />
            <div className="space-y-10">
              {milestones.map((m, i) => (
                <div key={m.year} className={`flex items-center gap-8 ${i % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className={`flex-1 ${i % 2 === 0 ? 'text-right' : 'text-left'}`}>
                    <p className="font-bold text-brand-500 text-lg">{m.year}</p>
                    <p className="text-gray-600 text-sm mt-1">{m.event}</p>
                  </div>
                  <div className="relative z-10 w-4 h-4 bg-brand-500 rounded-full border-4 border-white shadow shrink-0" />
                  <div className="flex-1" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">Meet the Team</h2>
          <p className="text-gray-500 mt-2">The people behind every frame</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map(member => (
            <div key={member.name} className="text-center group">
              <div className="relative w-28 h-28 mx-auto mb-4">
                <img src={member.avatar} alt={member.name} className="w-full h-full rounded-2xl object-cover" />
                <div className="absolute inset-0 bg-brand-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="font-bold text-gray-900">{member.name}</h3>
              <p className="text-brand-600 text-sm mb-2">{member.role}</p>
              <p className="text-gray-500 text-xs leading-relaxed">{member.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-900 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Find Your Perfect Pair?</h2>
          <p className="text-gray-400 mb-8">Browse our full collection and find frames that match your style and prescription needs.</p>
          <Link to="/products" className="inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-400 text-white font-bold px-8 py-4 rounded-xl transition-colors text-lg">
            Browse All Frames <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
