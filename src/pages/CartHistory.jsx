import { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import {
  Package, CheckCircle, ShoppingBag, ArrowRight, Clock,
  X, Printer, MapPin, Truck, RotateCcw, Check,
} from 'lucide-react';
import { useCart } from '../context/CartContext';

const statusColors = {
  Delivered: 'bg-green-100 text-green-700',
  Processing: 'bg-blue-100 text-blue-700',
  Shipped: 'bg-brand-100 text-brand-700',
  Cancelled: 'bg-red-100 text-red-600',
};

/* ── Track Order Modal ── */
function TrackModal({ order, onClose }) {
  const steps = [
    { label: 'Order Placed',     sub: order.date,                  done: true,  Icon: Check },
    { label: 'Processing',       sub: 'Payment confirmed',         done: true,  Icon: Package },
    { label: 'Shipped',          sub: 'On its way to you',         done: order.status !== 'Processing', Icon: Truck },
    { label: 'Out for Delivery', sub: 'Almost there!',             done: order.status === 'Delivered', Icon: MapPin },
    { label: 'Delivered',        sub: 'Enjoy your new eyewear 🎉', done: order.status === 'Delivered', Icon: CheckCircle },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-7" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="font-bold text-xl text-gray-900">Track Order</h2>
            <p className="text-xs text-gray-400 mt-0.5">Order #{order.id}</p>
          </div>
          <button onClick={onClose} className="w-9 h-9 flex items-center justify-center rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors">
            <X size={16} />
          </button>
        </div>

        {/* Estimated delivery */}
        <div className="bg-brand-50 border border-brand-100 rounded-2xl p-4 mb-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-500 rounded-xl flex items-center justify-center shrink-0">
            <Truck size={18} className="text-white" />
          </div>
          <div>
            <p className="text-xs text-brand-600 font-semibold">Estimated Delivery</p>
            <p className="font-bold text-gray-900 text-sm">
              {order.status === 'Delivered' ? 'Delivered on ' + order.date : '2–4 Business Days'}
            </p>
          </div>
          <span className={`ml-auto text-xs font-semibold px-2.5 py-1 rounded-full shrink-0 ${statusColors[order.status] || 'bg-gray-100 text-gray-600'}`}>
            {order.status}
          </span>
        </div>

        {/* Timeline */}
        <div className="space-y-0">
          {steps.map((step, i) => {
            const isLast = i === steps.length - 1;
            return (
              <div key={step.label} className="flex gap-4">
                {/* Line + circle */}
                <div className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all ${
                    step.done ? 'bg-brand-500 text-white' : 'bg-gray-100 text-gray-400'
                  }`}>
                    <step.Icon size={14} />
                  </div>
                  {!isLast && (
                    <div className={`w-0.5 flex-1 my-1 min-h-6 ${step.done ? 'bg-brand-300' : 'bg-gray-200'}`} />
                  )}
                </div>
                {/* Text */}
                <div className={`pb-5 ${isLast ? 'pb-0' : ''}`}>
                  <p className={`text-sm font-semibold ${step.done ? 'text-gray-900' : 'text-gray-400'}`}>{step.label}</p>
                  <p className={`text-xs mt-0.5 ${step.done ? 'text-gray-500' : 'text-gray-300'}`}>{step.sub}</p>
                </div>
              </div>
            );
          })}
        </div>

        <button onClick={onClose} className="w-full mt-6 py-3 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold text-sm transition-colors">
          Close
        </button>
      </div>
    </div>
  );
}

/* ── Receipt Modal ── */
function ReceiptModal({ order, onClose }) {
  const handlePrint = () => window.print();

  const shipping = order.total > 75 ? 0 : 9.99;
  const tax = (order.total * 0.08).toFixed(2);
  const subtotal = order.total.toFixed(2);
  const grandTotal = (order.total + (shipping) + parseFloat(tax)).toFixed(2);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div
        className="bg-white rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Receipt Header */}
        <div className="bg-gray-900 text-white p-6 text-center">
          <div className="w-12 h-12 bg-brand-500 rounded-2xl flex items-center justify-center mx-auto mb-3">
            <Package size={22} className="text-white" />
          </div>
          <h2 className="font-bold text-lg">Spectra Eyewear</h2>
          <p className="text-gray-400 text-xs mt-1">Order Receipt</p>
        </div>

        <div className="p-6">
          {/* Order Info */}
          <div className="flex justify-between text-xs text-gray-500 mb-4">
            <span>Order #{order.id}</span>
            <span>{order.date}</span>
          </div>

          {/* Dashed divider */}
          <div className="border-t border-dashed border-gray-200 mb-4" />

          {/* Items */}
          <div className="space-y-2.5 mb-4">
            {order.items.map(item => (
              <div key={item.id} className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <img src={item.image} alt={item.name} className="w-8 h-8 rounded-lg object-cover bg-gray-50" />
                  <div>
                    <p className="text-xs font-medium text-gray-800 leading-tight">{item.name}</p>
                    <p className="text-xs text-gray-400">×{item.qty}</p>
                  </div>
                </div>
                <p className="text-xs font-semibold text-gray-800 shrink-0">${(item.price * item.qty).toFixed(2)}</p>
              </div>
            ))}
          </div>

          <div className="border-t border-dashed border-gray-200 mb-4" />

          {/* Totals */}
          <div className="space-y-1.5 text-xs text-gray-600 mb-4">
            <div className="flex justify-between"><span>Subtotal</span><span>${subtotal}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span></div>
            <div className="flex justify-between"><span>Tax (8%)</span><span>${tax}</span></div>
            <div className="border-t border-dashed border-gray-200 pt-2 flex justify-between font-bold text-sm text-gray-900 mt-2">
              <span>Total</span><span>${grandTotal}</span>
            </div>
          </div>

          {/* Status */}
          <div className="bg-green-50 border border-green-100 rounded-xl px-4 py-2.5 flex items-center gap-2 mb-5">
            <CheckCircle size={14} className="text-green-500 shrink-0" />
            <p className="text-xs font-medium text-green-700">Payment confirmed — {order.status}</p>
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <button
              onClick={handlePrint}
              className="flex-1 flex items-center justify-center gap-2 bg-brand-500 hover:bg-brand-600 text-white text-xs font-semibold py-2.5 rounded-xl transition-colors"
            >
              <Printer size={13} /> Print
            </button>
            <button
              onClick={onClose}
              className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold py-2.5 rounded-xl transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Main Page ── */
export default function CartHistory() {
  const { orderHistory, addToCart } = useCart();
  const location = useLocation();
  const newOrder = location.state?.newOrder;

  const [trackOrder, setTrackOrder] = useState(null);
  const [receiptOrder, setReceiptOrder] = useState(null);
  const [buyAgainId, setBuyAgainId] = useState(null);

  const handleBuyAgain = (order) => {
    order.items.forEach(item => {
      for (let i = 0; i < item.qty; i++) addToCart(item);
    });
    setBuyAgainId(order.id);
    setTimeout(() => setBuyAgainId(null), 2000);
  };

  if (orderHistory.length === 0) {
    return (
      <div className="min-h-screen pt-24 bg-gray-50 flex flex-col items-center justify-center gap-5 px-4">
        <div className="w-24 h-24 bg-brand-100 rounded-3xl flex items-center justify-center">
          <Clock size={40} className="text-brand-500" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">No orders yet</h2>
        <p className="text-gray-500 text-center">Your completed orders will appear here</p>
        <Link to="/products" className="bg-brand-500 hover:bg-brand-600 text-white font-semibold px-8 py-3 rounded-xl transition-colors flex items-center gap-2">
          Start Shopping <ArrowRight size={16} />
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Order History</h1>
        <p className="text-gray-500 mb-8">{orderHistory.length} order{orderHistory.length !== 1 ? 's' : ''} placed</p>

        {/* Success banner */}
        {newOrder && (
          <div className="bg-green-50 border border-green-200 rounded-2xl p-5 mb-6 flex items-start gap-4">
            <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center shrink-0">
              <CheckCircle size={20} className="text-green-600" />
            </div>
            <div>
              <p className="font-bold text-green-800">Order placed successfully!</p>
              <p className="text-green-600 text-sm mt-0.5">Order #{newOrder.id} confirmed. Thank you for shopping with Spectra!</p>
            </div>
          </div>
        )}

        <div className="space-y-4">
          {orderHistory.map(order => (
            <div key={order.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              {/* Order Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 bg-gray-50 border-b border-gray-100">
                <div className="flex items-center gap-4">
                  <div className="w-9 h-9 bg-brand-100 rounded-xl flex items-center justify-center">
                    <Package size={16} className="text-brand-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Order ID</p>
                    <p className="font-bold text-gray-900 text-sm">#{order.id}</p>
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-400">Date</p>
                  <p className="font-medium text-sm text-gray-700">{order.date}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-400">Total</p>
                  <p className="font-bold text-gray-900">${order.total.toFixed(2)}</p>
                </div>
                <span className={`text-xs font-semibold px-3 py-1.5 rounded-full ${statusColors[order.status] || 'bg-gray-100 text-gray-600'}`}>
                  {order.status}
                </span>
              </div>

              {/* Order Items */}
              <div className="p-6">
                <div className="space-y-3 mb-5">
                  {order.items.map(item => (
                    <div key={item.id} className="flex items-center gap-4">
                      <img src={item.image} alt={item.name} className="w-14 h-14 object-cover rounded-xl bg-gray-50 shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm text-gray-900 truncate">{item.name}</p>
                        <p className="text-xs text-gray-400">{item.brand} · Qty: {item.qty}</p>
                      </div>
                      <p className="text-sm font-semibold text-gray-700 shrink-0">${(item.price * item.qty).toFixed(2)}</p>
                    </div>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-50">
                  {/* Track Order */}
                  <button
                    onClick={() => setTrackOrder(order)}
                    className="flex items-center gap-2 text-xs px-4 py-2.5 border border-gray-200 rounded-xl text-gray-600 hover:border-brand-400 hover:text-brand-600 hover:bg-brand-50 transition-all font-medium"
                  >
                    <MapPin size={13} /> Track Order
                  </button>

                  {/* Download Receipt */}
                  <button
                    onClick={() => setReceiptOrder(order)}
                    className="flex items-center gap-2 text-xs px-4 py-2.5 border border-gray-200 rounded-xl text-gray-600 hover:border-brand-400 hover:text-brand-600 hover:bg-brand-50 transition-all font-medium"
                  >
                    <Printer size={13} /> Download Receipt
                  </button>

                  {/* Buy Again */}
                  <button
                    onClick={() => handleBuyAgain(order)}
                    className={`flex items-center gap-2 text-xs px-4 py-2.5 rounded-xl font-medium transition-all ${
                      buyAgainId === order.id
                        ? 'bg-green-500 text-white border border-green-500'
                        : 'border border-gray-200 text-gray-600 hover:border-brand-400 hover:text-brand-600 hover:bg-brand-50'
                    }`}
                  >
                    {buyAgainId === order.id
                      ? <><Check size={13} /> Added to Cart!</>
                      : <><RotateCcw size={13} /> Buy Again</>
                    }
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link to="/products" className="inline-flex items-center gap-2 text-brand-600 font-medium hover:gap-3 transition-all">
            <ShoppingBag size={16} /> Continue Shopping
          </Link>
        </div>
      </div>

      {/* Modals */}
      {trackOrder && <TrackModal order={trackOrder} onClose={() => setTrackOrder(null)} />}
      {receiptOrder && <ReceiptModal order={receiptOrder} onClose={() => setReceiptOrder(null)} />}
    </div>
  );
}
