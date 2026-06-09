'use client';

import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { MapPin, Phone, Mail } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Website Inquiry from ${formData.name}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
    window.location.href = `mailto:ptsahityakaryaengineering@gmail.com?subject=${subject}&body=${body}`;
  };
  return (
    <div className="min-h-screen relative bg-slate-50 font-sans">
      <Header />
      <main className="min-h-screen lg:mr-20 flex flex-col">
        {/* Contact Us Content */}
        <section className="bg-white py-16 sm:py-24 px-4 sm:px-6 flex-grow">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-4xl sm:text-5xl font-bold text-[#0B2F6B] text-center mb-16">
              Contact Us
            </h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
              
              {/* Left Column: Office Info */}
              <div className="flex flex-col gap-8">
                <h2 className="text-3xl font-bold text-[#3B6C8D] mb-4">Our Office</h2>
                
                <div className="bg-slate-50 p-6 sm:p-8 rounded-2xl border border-slate-100 flex gap-5 items-start shadow-sm hover:shadow-md transition-shadow">
                  <div className="bg-white p-3 rounded-full shadow-sm shrink-0">
                    <MapPin className="w-8 h-8 text-[#3B82F6]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#0B2F6B] mb-2">PT. Sahitya Karya Engineering</h3>
                    <p className="text-slate-600 leading-relaxed mb-5">
                      Jl. Kelapa 9, Yukum Jaya, Terbanggi Besar,<br />
                      Lampung Tengah, Lampung 34163.
                    </p>
                    <div className="flex flex-col gap-3">
                      <a href="tel:+6281578904211" className="flex items-center gap-3 text-slate-700 hover:text-[#3B82F6] transition-colors">
                        <Phone className="w-5 h-5 text-[#3B82F6]" />
                        <span className="font-medium">0815 7890 4211</span>
                      </a>
                      <a href="mailto:ptsahityakaryaengineering@gmail.com" className="flex items-center gap-3 text-slate-700 hover:text-[#3B82F6] transition-colors">
                        <Mail className="w-5 h-5 text-[#3B82F6]" />
                        <span className="font-medium break-all">ptsahityakaryaengineering@gmail.com</span>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="mt-2 rounded-2xl overflow-hidden shadow-sm border border-slate-100 hidden sm:block h-64 relative group">
                  <img 
                    src="/image/pt-triolion-office-building.jpg" 
                    alt="Office Building" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B2F6B]/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-6 text-white font-medium">Headquarters</div>
                </div>
              </div>

              {/* Right Column: Contact Form */}
              <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-slate-100">
                <h2 className="text-3xl font-bold text-[#0B2F6B] mb-8">Send us a message</h2>
                
                <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="text-sm font-semibold text-slate-700">Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="Your full name" 
                      required
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent transition-all bg-slate-50 focus:bg-white"
                    />
                  </div>
                  
                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-sm font-semibold text-slate-700">Email</label>
                    <input 
                      type="email" 
                      id="email" 
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="Your email address" 
                      required
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent transition-all bg-slate-50 focus:bg-white"
                    />
                  </div>
                  
                  <div className="flex flex-col gap-2">
                    <label htmlFor="message" className="text-sm font-semibold text-slate-700">Message</label>
                    <textarea 
                      id="message" 
                      rows={5} 
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      placeholder="How can we help you?" 
                      required
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent transition-all bg-slate-50 focus:bg-white resize-none"
                    ></textarea>
                  </div>
                  
                  <button 
                    type="submit" 
                    className="mt-4 w-full bg-[#3B82F6] hover:bg-[#2563EB] text-white font-bold py-4 rounded-xl shadow-md hover:shadow-lg transition-all transform hover:-translate-y-1"
                  >
                    Submit
                  </button>
                </form>
              </div>

            </div>
          </div>
        </section>

        <div className="mt-auto">
          <Footer />
        </div>
      </main>
    </div>
  );
}
