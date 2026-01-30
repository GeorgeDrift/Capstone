
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, User, MessageCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: 'Global Sourcing',
    message: ''
  });

  const whatsappNumber = '265885313313';
  const whatsappLink = `https://wa.me/${whatsappNumber}`;
  const companyEmail = 'bhana.salmaan@gmail.com';

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const subject = encodeURIComponent(`New Inquiry from ${formData.name} (${formData.company})`);
    const body = encodeURIComponent(
      `Full Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Company: ${formData.company}\n` +
      `Service: ${formData.service}\n\n` +
      `Message:\n${formData.message}`
    );

    // WhatsApp Trigger
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${body}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="bg-white dark:bg-slate-950 min-h-screen">
      {/* Contact Header */}
      <section className="bg-navy py-20 text-white">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">Let's Discuss Your Sourcing Needs</h1>
            <p className="text-xl text-slate-400">
              Our experts are ready to help you optimize your supply chain and source the world.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20">
            {/* Info */}
            <div className="space-y-12">
              <div>
                <h2 className="text-3xl font-bold text-navy dark:text-white mb-6">Contact Information</h2>
                <p className="text-slate-600 dark:text-slate-300 mb-10 text-lg">
                  Reach out to our primary contact or visit our regional office. We typically respond within 12 business hours.
                </p>

                <div className="space-y-6">
                  <div className="flex items-start space-x-6 p-6 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
                    <div className="bg-white dark:bg-slate-800 p-3 rounded-lg shadow-sm text-amber-500">
                      <User size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-navy dark:text-white">Primary Contact</h4>
                      <p className="text-slate-500 dark:text-slate-400 font-semibold">Salmaan Bhana</p>
                    </div>
                  </div>

                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start space-x-6 p-6 bg-green-50 dark:bg-green-950 rounded-2xl border border-green-100 dark:border-green-800 hover:bg-green-100 dark:hover:bg-green-900 transition-all group"
                  >
                    <div className="bg-white dark:bg-slate-800 p-3 rounded-lg shadow-sm text-green-600 group-hover:scale-110 transition-transform">
                      <MessageCircle size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-navy dark:text-white">WhatsApp Chat</h4>
                      <p className="text-green-700 dark:text-green-400 font-bold">+265 885 313 313</p>
                      <p className="text-xs text-green-600 dark:text-green-400 mt-1 uppercase tracking-widest font-bold">Inbox Salmaan Directly</p>
                    </div>
                  </a>

                  <div className="flex items-start space-x-6 p-6 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
                    <div className="bg-white dark:bg-slate-800 p-3 rounded-lg shadow-sm text-amber-500">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-navy dark:text-white">Headquarters</h4>
                      <p className="text-slate-500 dark:text-slate-400">Capstone Corporation Limited</p>
                      <p className="text-slate-500 dark:text-slate-400">P.O. Box 5845, Limbe</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-6 p-6 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
                    <div className="bg-white dark:bg-slate-800 p-3 rounded-lg shadow-sm text-amber-500">
                      <Phone size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-navy dark:text-white">Phone Support</h4>
                      <p className="text-slate-500 dark:text-slate-400">+265 885 313 313</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-6 p-6 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
                    <div className="bg-white dark:bg-slate-800 p-3 rounded-lg shadow-sm text-amber-500">
                      <Mail size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-navy dark:text-white">Email Inquiry</h4>
                      <p className="text-slate-500 dark:text-slate-400">{companyEmail}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-amber-50 dark:bg-amber-950/30 p-8 rounded-3xl border border-amber-100 dark:border-amber-900">
                <div className="flex items-center space-x-4 mb-4 text-amber-700 dark:text-amber-400">
                  <MessageSquare />
                  <span className="font-bold uppercase tracking-widest text-sm text-amber-700 dark:text-amber-400">Expert Consultation</span>
                </div>
                <h3 className="text-xl font-bold text-navy dark:text-white mb-2">Need a Custom Quote?</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  For complex industrial RFQs, please attach your technical specifications or bill of materials (BoM) in the message section.
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="bg-white p-8 md:p-12 rounded-3xl border border-slate-200 shadow-xl">
              <h2 className="text-2xl font-bold text-black mb-8">Send a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-black mb-2">Full Name</label>
                    <input
                      required
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-100 text-black rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-black mb-2">Email Address</label>
                    <input
                      required
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-100 text-black rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500"
                      placeholder="john@company.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-black mb-2">Company Name</label>
                  <input
                    required
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-100 text-black rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500"
                    placeholder="Acme Industrial Corp"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-black mb-2">Service of Interest</label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-100 text-black rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500"
                  >
                    <option>Global Sourcing</option>
                    <option>Procurement Service Provider (PSP)</option>
                    <option>Strategic Sourcing</option>
                    <option>Logistics & Freight</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-black mb-2">Message</label>
                  <textarea
                    required
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-100 text-black rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500"
                    placeholder="Tell us about your procurement needs..."
                  ></textarea>
                </div>
                <button type="submit" className="w-full bg-green-600 text-white dark:text-white py-4 rounded-xl font-bold flex items-center justify-center hover:bg-green-700 active:scale-95 transition-all shadow-lg">
                  Send via WhatsApp <MessageCircle className="ml-2 w-5 h-5" />
                </button>
                <div className="text-center mt-4">
                  <p className="text-slate-600 dark:text-slate-400 text-sm">
                    Prefer email? <a href={`mailto:${companyEmail}`} className="text-navy dark:text-amber-500 font-bold hover:underline">Click here to email us directly</a>
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="h-96 bg-slate-200 dark:bg-slate-800 relative grayscale opacity-70">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-navy dark:text-slate-400 font-bold text-4xl">Interactive Global Operations Map</div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
