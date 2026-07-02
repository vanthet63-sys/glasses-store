import { Link } from 'react-router-dom';
import { Star, ShoppingCart, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';

const badgeColors = {
  Bestseller: 'bg-brand-100 text-brand-700',
  Sale: 'bg-red-100 text-red-600',
  New: 'bg-green-100 text-green-700',
  Premium: 'bg-purple-100 text-purple-700',
  Sports: 'bg-blue-100 text-blue-700',
  Trending: 'bg-pink-100 text-pink-700',
  Kids: 'bg-cyan-100 text-cyan-700',
};

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const discount = Math.round((1 - product.price / product.originalPrice) * 100);

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 group">
      <div className="relative overflow-hidden bg-gray-50 aspect-square">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.badge && (
          <span className={`absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full ${badgeColors[product.badge] || 'bg-gray-100 text-gray-600'}`}>
            {product.badge}
          </span>
        )}
        <span className="absolute top-3 right-3 text-xs font-bold bg-red-500 text-white px-2 py-1 rounded-full">
          -{discount}%
        </span>
        <button className="absolute bottom-3 right-3 w-9 h-9 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition-all duration-200 hover:text-red-500">
          <Heart size={16} />
        </button>
      </div>

      <div className="p-4">
        <p className="text-xs text-brand-600 font-medium mb-0.5">{product.brand}</p>
        <h3 className="font-semibold text-gray-900 mb-1 truncate">{product.name}</h3>
        <p className="text-xs text-gray-400 mb-3">{product.category}</p>

        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={12}
                className={i < Math.floor(product.rating) ? 'text-brand-400 fill-brand-400' : 'text-gray-200 fill-gray-200'}
              />
            ))}
          </div>
          <span className="text-xs text-gray-400">({product.reviews})</span>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-lg font-bold text-gray-900">${product.price}</span>
            <span className="text-sm text-gray-400 line-through ml-2">${product.originalPrice}</span>
          </div>
          <div className="flex gap-2">
            <Link
              to={`/products/${product.id}`}
              className="text-xs px-3 py-2 border border-gray-200 rounded-lg text-gray-600 hover:border-brand-400 hover:text-brand-600 transition-colors"
            >
              View
            </Link>
            <button
              onClick={() => addToCart(product)}
              className="flex items-center gap-1.5 text-xs px-3 py-2 bg-brand-500 hover:bg-brand-600 text-white rounded-lg transition-colors font-medium"
            >
              <ShoppingCart size={13} />
              Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
