import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Star, ShoppingCart, Heart, ArrowLeft, Check, Truck, Shield, RefreshCw, Share2 } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const product = products.find(p => p.id === Number(id));
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen pt-24 flex flex-col items-center justify-center gap-4">
        <p className="text-5xl">🕶️</p>
        <h2 className="text-2xl font-bold text-gray-700">Product not found</h2>
        <Link to="/products" className="text-brand-600 font-medium hover:underline">← Back to Products</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const related = products.filter(p => p.id !== product.id && p.category === product.category).slice(0, 4);
  const discount = Math.round((1 - product.price / product.originalPrice) * 100);

  return (
    <div className="min-h-screen bg-white pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-8">
          <Link to="/" className="hover:text-brand-600">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-brand-600">Products</Link>
          <span>/</span>
          <span className="text-gray-700">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Images */}
          <div>
            <div className="aspect-square rounded-3xl overflow-hidden bg-gray-50 mb-4">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${selectedImage === i ? 'border-brand-400' : 'border-gray-100'}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-col">
            <div className="flex items-start justify-between gap-4 mb-3">
              <div>
                <p className="text-brand-600 text-sm font-semibold mb-1">{product.brand}</p>
                <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
              </div>
              <div className="flex gap-2">
                <button className="w-10 h-10 border border-gray-200 rounded-xl flex items-center justify-center text-gray-500 hover:text-red-500 hover:border-red-200 transition-colors">
                  <Heart size={18} />
                </button>
                <button className="w-10 h-10 border border-gray-200 rounded-xl flex items-center justify-center text-gray-500 hover:text-brand-500 hover:border-brand-200 transition-colors">
                  <Share2 size={18} />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3 mb-4">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className={i < Math.floor(product.rating) ? 'text-brand-400 fill-brand-400' : 'text-gray-200 fill-gray-200'} />
                ))}
              </div>
              <span className="text-sm font-medium text-gray-700">{product.rating}</span>
              <span className="text-sm text-gray-400">({product.reviews} reviews)</span>
            </div>

            <div className="flex items-end gap-3 mb-6">
              <span className="text-4xl font-bold text-gray-900">${product.price}</span>
              <span className="text-xl text-gray-400 line-through mb-0.5">${product.originalPrice}</span>
              <span className="text-sm font-bold text-red-500 bg-red-50 px-2 py-0.5 rounded-lg mb-0.5">-{discount}%</span>
            </div>

            <p className="text-gray-600 text-sm leading-relaxed mb-6">{product.description}</p>

            {/* Color */}
            <div className="mb-6">
              <p className="text-sm font-semibold text-gray-700 mb-3">Color: <span className="font-normal text-gray-500">{product.colors[selectedColor]}</span></p>
              <div className="flex gap-2 flex-wrap">
                {product.colors.map((color, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedColor(i)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                      selectedColor === i
                        ? 'border-brand-400 bg-brand-50 text-brand-700'
                        : 'border-gray-200 text-gray-600 hover:border-gray-300'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Qty */}
            <div className="mb-8">
              <p className="text-sm font-semibold text-gray-700 mb-3">Quantity</p>
              <div className="flex items-center gap-3">
                <button onClick={() => setQty(q => Math.max(1, q - 1))} className="w-9 h-9 rounded-lg border border-gray-200 flex items-center justify-center text-gray-700 hover:border-brand-400 transition-colors font-bold">-</button>
                <span className="w-8 text-center font-semibold">{qty}</span>
                <button onClick={() => setQty(q => q + 1)} className="w-9 h-9 rounded-lg border border-gray-200 flex items-center justify-center text-gray-700 hover:border-brand-400 transition-colors font-bold">+</button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mb-8">
              <button
                onClick={handleAddToCart}
                className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold transition-all ${
                  added
                    ? 'bg-green-500 text-white'
                    : 'bg-brand-500 hover:bg-brand-600 text-white'
                }`}
              >
                {added ? <><Check size={18} /> Added to Cart</> : <><ShoppingCart size={18} /> Add to Cart</>}
              </button>
              <button
                onClick={() => { handleAddToCart(); navigate('/cart'); }}
                className="flex-1 py-3.5 rounded-xl font-semibold border-2 border-brand-500 text-brand-600 hover:bg-brand-50 transition-colors"
              >
                Buy Now
              </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-2 mb-6">
              {product.features.map(f => (
                <div key={f} className="flex items-center gap-2 text-sm text-gray-600">
                  <Check size={14} className="text-green-500 shrink-0" />
                  {f}
                </div>
              ))}
            </div>

            {/* Guarantees */}
            <div className="bg-gray-50 rounded-2xl p-4 grid grid-cols-3 gap-3">
              {[
                [Truck, 'Free Shipping', 'Orders $75+'],
                [RefreshCw, '30-Day Returns', 'No questions'],
                [Shield, '2-Year Warranty', 'Frame & lens'],
              ].map(([Icon, title, sub]) => (
                <div key={title} className="text-center">
                  <div className="w-9 h-9 bg-brand-100 rounded-xl flex items-center justify-center mx-auto mb-2">
                    <Icon size={16} className="text-brand-600" />
                  </div>
                  <p className="text-xs font-semibold text-gray-700">{title}</p>
                  <p className="text-xs text-gray-400">{sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">You Might Also Like</h2>
              <Link to="/products" className="text-brand-600 text-sm font-medium hover:underline">View all</Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
