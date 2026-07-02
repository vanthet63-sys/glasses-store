import { Link } from 'react-router-dom';
import { Glasses, Mail, Phone, MapPin, Camera, AtSign, Share2, Play } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-brand-500 rounded-xl flex items-center justify-center">
                <Glasses size={20} className="text-white" />
              </div>
              <span className="font-bold text-xl text-white">
                Spec<span className="text-brand-400">tra</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed mb-5">
              Premium eyewear for every style and lifestyle. Quality frames, crystal-clear lenses, unbeatable prices.
            </p>
            <div className="flex gap-3">
              {[Camera, AtSign, Share2, Play].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 bg-gray-800 hover:bg-brand-500 rounded-lg flex items-center justify-center transition-colors">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2.5">
              {[
                { label: 'Home', path: '/' },
                { label: 'Products', path: '/products' },
                { label: 'Blog', path: '/blog' },
                { label: 'About Us', path: '/about' },
                { label: 'Contact', path: '/contact' },
              ].map(link => (
                <li key={link.path}>
                  <Link to={link.path} className="text-sm hover:text-brand-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-white font-semibold mb-4">Customer Service</h3>
            <ul className="space-y-2.5">
              {['FAQ', 'Shipping Info', 'Returns & Exchanges', 'Track Your Order', 'Size Guide', 'Lens Guide'].map(item => (
                <li key={item}>
                  <a href="#" className="text-sm hover:text-brand-400 transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm">
                <MapPin size={15} className="mt-0.5 text-brand-400 shrink-0" />
                <span>123 Vision Street, Lens District, CA 90210</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Phone size={15} className="text-brand-400 shrink-0" />
                <span>+1 (800) 555-SPEC</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Mail size={15} className="text-brand-400 shrink-0" />
                <span>hello@spectra.com</span>
              </li>
            </ul>
            <div className="mt-5 p-4 bg-gray-800 rounded-xl">
              <p className="text-xs text-gray-400 mb-2">Subscribe to our newsletter</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 bg-gray-700 text-white text-xs px-3 py-2 rounded-lg outline-none focus:ring-2 focus:ring-brand-500 placeholder-gray-500"
                />
                <button className="bg-brand-500 hover:bg-brand-600 text-white text-xs px-3 py-2 rounded-lg transition-colors font-medium">
                  Go
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <p>&copy; 2026 Spectra Eyewear. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-brand-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-brand-400 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
