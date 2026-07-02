import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, MessageSquare, ChevronDown } from 'lucide-react';

const faqs = [
  { q: 'How do I submit my prescription?', a: 'After placing your order, you can upload your prescription directly in your account, or email it to prescriptions@spectra.com.' },
  { q: 'How long does shipping take?', a: 'Standard shipping takes 5–7 business days. Express (2–3 days) and overnight options are also available at checkout.' },
  { q: 'Can I return my glasses if they don\'t fit?', a: 'Yes! We offer a 30-day return policy. Simply initiate a return from your order history page and we\'ll send a prepaid label.' },
  { q: 'Do you offer virtual try-on?', a: 'Yes! Click "Try On" on any product page to use our AR virtual try-on feature (available on mobile and compatible browsers).' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      {/* Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <p className="text-brand-600 text-sm font-semibold mb-2">Get in Touch</p>
          <h1 className="text-4xl font-bold text-gray-900 mb-3">We're Here to Help</h1>
          <p className="text-gray-500 max-w-xl">Have a question about your order, prescription, or just want to say hi? We'd love to hear from you.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Contact Info */}
          <div className="space-y-5">
            {[
              { Icon: Mail, title: 'Email Us', detail: 'hello@spectra.com', sub: 'We reply within 24 hours' },
              { Icon: Phone, title: 'Call Us', detail: '+1 (800) 555-SPEC', sub: 'Mon–Fri, 9AM–6PM PST' },
              { Icon: MapPin, title: 'Visit Us', detail: '123 Vision Street', sub: 'Lens District, CA 90210' },
              { Icon: Clock, title: 'Hours', detail: 'Mon–Fri: 9AM–6PM', sub: 'Sat: 10AM–4PM, Sun: Closed' },
            ].map(({ Icon, title, detail, sub }) => (
              <div key={title} className="bg-white rounded-2xl border border-gray-100 p-5 flex items-start gap-4">
                <div className="w-11 h-11 bg-brand-100 rounded-xl flex items-center justify-center shrink-0">
                  <Icon size={20} className="text-brand-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{title}</p>
                  <p className="text-gray-700 text-sm mt-0.5">{detail}</p>
                  <p className="text-gray-400 text-xs mt-0.5">{sub}</p>
                </div>
              </div>
            ))}

            {/* Live Chat */}
            <div className="bg-brand-500 rounded-2xl p-5 text-white">
              <MessageSquare size={22} className="mb-2" />
              <p className="font-bold mb-1">Live Chat</p>
              <p className="text-brand-100 text-xs mb-3">Get instant answers from our support team</p>
              <button className="bg-white text-brand-600 font-semibold text-xs px-4 py-2 rounded-xl hover:bg-brand-50 transition-colors">
                Start Chat
              </button>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 p-7">
            {submitted ? (
              <div className="flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-4">
                  <CheckCircle size={32} className="text-green-500" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Message Sent!</h3>
                <p className="text-gray-500 mb-6">Thanks for reaching out. We'll get back to you within 24 hours.</p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }); }}
                  className="text-brand-600 font-medium text-sm hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <h2 className="text-xl font-bold text-gray-900 mb-6">Send Us a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {[
                      { label: 'Your Name', name: 'name', placeholder: 'John Doe', type: 'text' },
                      { label: 'Email Address', name: 'email', placeholder: 'john@email.com', type: 'email' },
                    ].map(field => (
                      <div key={field.name}>
                        <label className="block text-xs font-semibold text-gray-600 mb-1.5">{field.label}</label>
                        <input
                          type={field.type}
                          required
                          value={form[field.name]}
                          onChange={e => setForm(prev => ({ ...prev, [field.name]: e.target.value }))}
                          placeholder={field.placeholder}
                          className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
                        />
                      </div>
                    ))}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">Subject</label>
                    <select
                      value={form.subject}
                      onChange={e => setForm(prev => ({ ...prev, subject: e.target.value }))}
                      required
                      className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
                    >
                      <option value="">Select a topic...</option>
                      <option>Order Inquiry</option>
                      <option>Prescription Help</option>
                      <option>Returns & Exchanges</option>
                      <option>Product Question</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">Message</label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={e => setForm(prev => ({ ...prev, message: e.target.value }))}
                      placeholder="Tell us how we can help you..."
                      className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-400 resize-none"
                    />
                  </div>
                  <button type="submit" className="w-full bg-brand-500 hover:bg-brand-600 text-white font-semibold py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2">
                    <Send size={16} /> Send Message
                  </button>
                </form>
              </>
            )}
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-16">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Frequently Asked Questions</h2>
            <p className="text-gray-500 mt-1">Quick answers to common questions</p>
          </div>
          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-4 text-left"
                >
                  <span className="font-semibold text-gray-900 text-sm">{faq.q}</span>
                  <ChevronDown size={16} className={`text-gray-400 transition-transform shrink-0 ml-4 ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-4">
                    <p className="text-gray-600 text-sm leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
