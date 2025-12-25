
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', company: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="pt-24 pb-20 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Contact Info Panel */}
          <div>
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-8 leading-tight">
              Get in <br/><span className="text-red-600">Touch</span>.
            </h1>
            <p className="text-xl text-slate-600 mb-12">
              Available 24/7 for emergency servicing and immediate consultation for building compliance.
            </p>

            <div className="space-y-8">
              {[
                { title: 'Corporate HQ', content: 'Shah Alam, Selangor', sub: 'Malaysia', icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z' },
                { title: 'Direct Hotline', content: '+60 3 5555 8888', sub: '24/7 Response Line', icon: 'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z' },
                { title: 'Email Support', content: 'hello@ignisguard.com', sub: 'Response within 4 hours', icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' }
              ].map((item, i) => (
                <div key={i} className="flex items-start space-x-6">
                  <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 text-red-600">
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} /></svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                    <p className="text-2xl font-black text-slate-700">{item.content}</p>
                    <p className="text-slate-500">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-16 p-8 bg-slate-900 rounded-3xl text-white">
              <h4 className="text-xl font-bold mb-4">Emergency Repair?</h4>
              <p className="text-slate-400 mb-6">If your fire alarm is malfunctioning or you've experienced a discharge, call our rapid response team immediately.</p>
              <a href="tel:+60355558888" className="inline-block bg-red-600 px-6 py-3 rounded-xl font-black text-lg animate-pulse">
                CALL NOW: 999-HELP-FIRE
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 md:p-12 rounded-[3rem] shadow-2xl border border-slate-100">
            <h2 className="text-3xl font-black text-slate-900 mb-8">Send an Inquiry</h2>
            {submitted ? (
              <div className="bg-green-50 border border-green-200 text-green-700 p-8 rounded-2xl text-center">
                <svg className="w-16 h-16 mx-auto mb-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <h3 className="text-2xl font-bold mb-2">Message Received!</h3>
                <p>One of our safety engineers will contact you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Name</label>
                    <input 
                      type="text" 
                      required
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all"
                      placeholder="John Doe"
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Email</label>
                    <input 
                      type="email" 
                      required
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all"
                      placeholder="john@company.com"
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Company / Organization</label>
                  <input 
                    type="text" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all"
                    placeholder="Enter company name"
                    onChange={(e) => setFormData({...formData, company: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Nature of Inquiry</label>
                  <select className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all appearance-none">
                    <option>Product Purchase</option>
                    <option>Site Audit Request</option>
                    <option>System Maintenance</option>
                    <option>Project Partnership</option>
                    <option>Careers</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Your Message</label>
                  <textarea 
                    rows={4}
                    required
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all"
                    placeholder="Tell us about your requirements..."
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  ></textarea>
                </div>
                <button type="submit" className="w-full bg-red-600 text-white font-black py-5 rounded-2xl hover:bg-red-700 transition-all transform hover:scale-[1.02] shadow-xl shadow-red-600/20 text-lg">
                  Submit Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
