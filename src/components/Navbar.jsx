import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingCart, Menu, X, Glasses, Search, Palette } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useTheme, themes } from '../context/ThemeContext';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Products', path: '/products' },
  { label: 'Blog', path: '/blog' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);
  const themeRef = useRef(null);
  const searchRef = useRef(null);
  const { totalItems } = useCart();
  const { theme, setTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  const handleSearchOpen = () => {
    setSearchOpen(true);
    setTimeout(() => searchRef.current?.focus(), 50);
  };

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      const diff = currentY - lastScrollY.current;
      setScrolled(currentY > 20);
      if (currentY > 80) {
        if (diff > 6)  { setHidden(true); setMenuOpen(false); setThemeOpen(false); }
        else if (diff < -4) setHidden(false);
      } else {
        setHidden(false);
      }
      lastScrollY.current = currentY;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close theme picker when clicking outside
  useEffect(() => {
    const handler = (e) => {
      if (themeRef.current && !themeRef.current.contains(e.target)) setThemeOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  useEffect(() => {
    const id = setTimeout(() => { setMenuOpen(false); setSearchOpen(false); setSearchQuery(''); }, 0);
    return () => clearTimeout(id);
  }, [location]);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
      ${scrolled ? 'bg-white shadow-md' : 'bg-white/95 backdrop-blur-sm'}
      ${hidden ? '-translate-y-full' : 'translate-y-0'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group shrink-0">
            <div className="w-9 h-9 bg-brand-500 rounded-xl flex items-center justify-center group-hover:bg-brand-600 transition-colors">
              <Glasses size={20} className="text-white" />
            </div>
            <span className="font-bold text-xl text-gray-900">
              Spec<span className="text-brand-500">tra</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  location.pathname === link.path
                    ? 'bg-brand-50 text-brand-600'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                {link.label}
                {location.pathname === link.path && (
                  <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-brand-500 rounded-full" />
                )}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-1">
            {/* Search Bar (desktop) */}
            {searchOpen ? (
              <form onSubmit={handleSearchSubmit} className="hidden md:flex items-center gap-1">
                <input
                  ref={searchRef}
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-48 px-3 py-1.5 text-sm border border-gray-200 rounded-lg outline-none focus:border-brand-400"
                />
                <button type="submit" className="flex items-center justify-center w-9 h-9 rounded-lg text-brand-500 hover:bg-gray-100 transition-colors">
                  <Search size={18} />
                </button>
                <button type="button" onClick={() => { setSearchOpen(false); setSearchQuery(''); }} className="flex items-center justify-center w-9 h-9 rounded-lg text-gray-400 hover:bg-gray-100 transition-colors">
                  <X size={18} />
                </button>
              </form>
            ) : (
              <button onClick={handleSearchOpen} className="hidden md:flex items-center justify-center w-9 h-9 rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition-colors">
                <Search size={18} />
              </button>
            )}

            {/* Theme Picker */}
            <div ref={themeRef} className="relative">
              <button
                onClick={() => setThemeOpen(o => !o)}
                className="flex items-center justify-center w-9 h-9 rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition-colors"
                title="Change theme"
              >
                <Palette size={18} />
              </button>

              {themeOpen && (
                <div className="absolute right-0 top-12 bg-white border border-gray-100 rounded-2xl shadow-xl p-3 w-48 z-50">
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2 px-1">Color Theme</p>
                  <div className="space-y-1">
                    {themes.map(t => (
                      <button
                        key={t.id}
                        onClick={() => { setTheme(t.id); setThemeOpen(false); }}
                        className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                          theme === t.id ? 'bg-gray-100 text-gray-900' : 'text-gray-600 hover:bg-gray-50'
                        }`}
                      >
                        <span className="w-4 h-4 rounded-full shrink-0 shadow-sm" style={{ background: t.color }} />
                        {t.label}
                        {theme === t.id && (
                          <span className="ml-auto text-xs text-gray-400">✓</span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Order History */}
            <Link
              to="/cart-history"
              className="hidden md:flex items-center justify-center w-9 h-9 rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition-colors"
              title="Order History"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 8v4l3 3" /><circle cx="12" cy="12" r="9" />
              </svg>
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              className="relative flex items-center justify-center w-9 h-9 rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition-colors"
            >
              <ShoppingCart size={18} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-brand-500 text-white text-xs font-bold rounded-full flex items-center justify-center animate-bounce">
                  {totalItems > 9 ? '9+' : totalItems}
                </span>
              )}
            </Link>

            <button
              className="md:hidden flex items-center justify-center w-9 h-9 rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ${menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="bg-white border-t border-gray-100 shadow-lg px-4 py-3 flex flex-col gap-1">
          {navLinks.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className={`flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                location.pathname === link.path
                  ? 'bg-brand-50 text-brand-600'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              {link.label}
              {location.pathname === link.path && (
                <span className="ml-auto w-1.5 h-1.5 bg-brand-500 rounded-full" />
              )}
            </Link>
          ))}
          {/* Mobile theme swatches */}
          <div className="border-t border-gray-100 mt-2 pt-3">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2 px-1">Theme</p>
            <div className="flex gap-2 flex-wrap px-1">
              {themes.map(t => (
                <button
                  key={t.id}
                  onClick={() => setTheme(t.id)}
                  className={`w-7 h-7 rounded-full transition-transform hover:scale-110 ${theme === t.id ? 'ring-2 ring-offset-2 ring-gray-400 scale-110' : ''}`}
                  style={{ background: t.color }}
                  title={t.label}
                />
              ))}
            </div>
          </div>
          <div className="border-t border-gray-100 mt-2 pt-3 flex gap-3">
            <Link to="/cart" className="flex-1 flex items-center justify-center gap-2 bg-brand-50 text-brand-600 font-semibold text-sm py-2.5 rounded-xl">
              <ShoppingCart size={16} /> Cart {totalItems > 0 && `(${totalItems})`}
            </Link>
            <Link to="/cart-history" className="flex-1 flex items-center justify-center gap-2 bg-gray-50 text-gray-600 font-semibold text-sm py-2.5 rounded-xl">
              Orders
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
