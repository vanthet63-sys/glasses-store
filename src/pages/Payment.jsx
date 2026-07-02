import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Lock, Check, ChevronRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

const steps = ['Shipping', 'Payment', 'Review'];

export default function Payment() {
  const { cartItems, totalPrice, placeOrder } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', state: '', zip: '', country: 'US',
    cardNumber: '', expiry: '', cvv: '', cardName: '',
    paymentMethod: 'card',
  });
  const [errors, setErrors] = useState({});

  const shipping = totalPrice > 75 ? 0 : 9.99;
  const tax = totalPrice * 0.08;
  const orderTotal = totalPrice + shipping + tax;

  const handleChange = (e) => {
    const { name, value } = e.target;
    let v = value;
    if (name === 'cardNumber') v = value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim().slice(0, 19);
    if (name === 'expiry') v = value.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2').slice(0, 5);
    if (name === 'cvv') v = value.replace(/\D/g, '').slice(0, 4);
    setForm(prev => ({ ...prev, [name]: v }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validateStep = () => {
    const newErrors = {};
    if (step === 0) {
      if (!form.firstName) newErrors.firstName = 'Required';
      if (!form.lastName) newErrors.lastName = 'Required';
      if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Valid email required';
      if (!form.address) newErrors.address = 'Required';
      if (!form.city) newErrors.city = 'Required';
      if (!form.zip) newErrors.zip = 'Required';
    }
    if (step === 1 && form.paymentMethod === 'card') {
      if (!form.cardNumber || form.cardNumber.replace(/\s/g, '').length < 16) newErrors.cardNumber = 'Valid card number required';
      if (!form.expiry) newErrors.expiry = 'Required';
      if (!form.cvv) newErrors.cvv = 'Required';
      if (!form.cardName) newErrors.cardName = 'Required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep()) setStep(s => s + 1);
  };

  const handlePlaceOrder = () => {
    const order = placeOrder({ shipping: form });
    navigate('/cart-history', { state: { newOrder: order } });
  };

  const Field = ({ label, name, placeholder, type = 'text', className = '' }) => (
    <div className={className}>
      <label className="block text-xs font-semibold text-gray-600 mb-1.5">{label}</label>
      <input
        type={type}
        name={name}
        value={form[name]}
        onChange={handleChange}
        placeholder={placeholder}
        className={`w-full px-3.5 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-400 ${errors[name] ? 'border-red-400 bg-red-50' : 'border-gray-200'}`}
      />
      {errors[name] && <p className="text-red-500 text-xs mt-1">{errors[name]}</p>}
    </div>
  );

  return (
    <div className="min-h-screen pt-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

        {/* Steps */}
        <div className="flex items-center gap-2 mb-10">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                i < step ? 'bg-green-500 text-white' : i === step ? 'bg-brand-500 text-white' : 'bg-gray-200 text-gray-400'
              }`}>
                {i < step ? <Check size={14} /> : i + 1}
              </div>
              <span className={`text-sm font-medium ${i === step ? 'text-gray-900' : 'text-gray-400'}`}>{s}</span>
              {i < steps.length - 1 && <ChevronRight size={14} className="text-gray-300 mx-1" />}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 p-6">
            {/* Step 0: Shipping */}
            {step === 0 && (
              <div>
                <h2 className="font-bold text-lg text-gray-900 mb-5">Shipping Address</h2>
                <div className="grid grid-cols-2 gap-4">
                  <Field label="First Name" name="firstName" placeholder="John" />
                  <Field label="Last Name" name="lastName" placeholder="Doe" />
                  <Field label="Email" name="email" type="email" placeholder="john@email.com" className="col-span-2" />
                  <Field label="Phone" name="phone" type="tel" placeholder="+1 (555) 000-0000" className="col-span-2" />
                  <Field label="Street Address" name="address" placeholder="123 Main Street" className="col-span-2" />
                  <Field label="City" name="city" placeholder="New York" />
                  <Field label="State" name="state" placeholder="NY" />
                  <Field label="ZIP Code" name="zip" placeholder="10001" />
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">Country</label>
                    <select name="country" value={form.country} onChange={handleChange} className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-400">
                      <option value="US">United States</option>
                      <option value="CA">Canada</option>
                      <option value="GB">United Kingdom</option>
                      <option value="AU">Australia</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* Step 1: Payment */}
            {step === 1 && (
              <div>
                <h2 className="font-bold text-lg text-gray-900 mb-5">Payment Method</h2>
                <div className="flex gap-3 mb-6">
                  {[
                    { value: 'card', label: 'Credit / Debit Card' },
                    { value: 'paypal', label: 'PayPal' },
                  ].map(method => (
                    <label key={method.value} className={`flex items-center gap-2.5 flex-1 border-2 rounded-xl p-3.5 cursor-pointer transition-all ${form.paymentMethod === method.value ? 'border-brand-400 bg-brand-50' : 'border-gray-200'}`}>
                      <input type="radio" name="paymentMethod" value={method.value} checked={form.paymentMethod === method.value} onChange={handleChange} className="accent-brand-500" />
                      <CreditCard size={16} className="text-gray-500" />
                      <span className="text-sm font-medium">{method.label}</span>
                    </label>
                  ))}
                </div>
                {form.paymentMethod === 'card' && (
                  <div className="grid grid-cols-2 gap-4">
                    <Field label="Card Number" name="cardNumber" placeholder="1234 5678 9012 3456" className="col-span-2" />
                    <Field label="Name on Card" name="cardName" placeholder="John Doe" className="col-span-2" />
                    <Field label="Expiry Date" name="expiry" placeholder="MM/YY" />
                    <Field label="CVV" name="cvv" placeholder="123" />
                  </div>
                )}
                {form.paymentMethod === 'paypal' && (
                  <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 text-center">
                    <p className="text-blue-700 font-medium">You'll be redirected to PayPal to complete payment</p>
                  </div>
                )}
                <div className="flex items-center gap-2 mt-5 text-xs text-gray-400">
                  <Lock size={13} /> Your payment info is encrypted and secure
                </div>
              </div>
            )}

            {/* Step 2: Review */}
            {step === 2 && (
              <div>
                <h2 className="font-bold text-lg text-gray-900 mb-5">Review Your Order</h2>
                <div className="space-y-3 mb-6">
                  {cartItems.map(item => (
                    <div key={item.id} className="flex items-center gap-4 py-3 border-b border-gray-50 last:border-0">
                      <img src={item.image} alt={item.name} className="w-14 h-14 object-cover rounded-xl bg-gray-50" />
                      <div className="flex-1">
                        <p className="font-medium text-sm text-gray-900">{item.name}</p>
                        <p className="text-xs text-gray-400">{item.brand} · Qty: {item.qty}</p>
                      </div>
                      <p className="font-bold text-gray-900">${(item.price * item.qty).toFixed(2)}</p>
                    </div>
                  ))}
                </div>
                <div className="bg-gray-50 rounded-xl p-4 text-sm space-y-1 text-gray-600">
                  <p className="font-semibold text-gray-800 mb-2">Shipping to:</p>
                  <p>{form.firstName} {form.lastName}</p>
                  <p>{form.address}, {form.city}, {form.state} {form.zip}</p>
                  <p>{form.email}</p>
                </div>
              </div>
            )}

            {/* Buttons */}
            <div className="flex gap-3 mt-8">
              {step > 0 && (
                <button onClick={() => setStep(s => s - 1)} className="px-6 py-3 border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:border-gray-300 transition-colors">
                  Back
                </button>
              )}
              {step < 2 ? (
                <button onClick={handleNext} className="flex-1 bg-brand-500 hover:bg-brand-600 text-white font-semibold py-3 rounded-xl transition-colors">
                  Continue
                </button>
              ) : (
                <button onClick={handlePlaceOrder} className="flex-1 bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-xl transition-colors flex items-center justify-center gap-2">
                  <Lock size={16} /> Place Order · ${orderTotal.toFixed(2)}
                </button>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5 h-fit sticky top-24">
            <h3 className="font-bold text-gray-900 mb-4">Order Summary</h3>
            <div className="space-y-2 text-sm text-gray-600 mb-4">
              {cartItems.map(item => (
                <div key={item.id} className="flex justify-between">
                  <span className="truncate pr-2">{item.name} ×{item.qty}</span>
                  <span className="shrink-0">${(item.price * item.qty).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-100 pt-3 space-y-2 text-sm">
              <div className="flex justify-between text-gray-600"><span>Subtotal</span><span>${totalPrice.toFixed(2)}</span></div>
              <div className="flex justify-between text-gray-600"><span>Shipping</span><span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span></div>
              <div className="flex justify-between text-gray-600"><span>Tax</span><span>${tax.toFixed(2)}</span></div>
              <div className="flex justify-between font-bold text-gray-900 text-base border-t border-gray-100 pt-3 mt-1">
                <span>Total</span><span>${orderTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
