'use client';

import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { MapPin, Phone, Mail, Building2 } from 'lucide-react';
import Link from 'next/link';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Website Inquiry from ${formData.name}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\n\nMessage:\n${formData.message}`);
    window.location.href = `mailto:ptsahityakaryaengineering@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen relative bg-slate-50 font-sans">
      <Header />
      <main className="min-h-screen lg:mr-20 flex flex-col">

        {/* Hero Banner with Title & Description */}
        <section className="bg-[#0B0F19] pt-32 pb-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-cover bg-center" style={{ backgroundImage: 'url("/image/technicians-safety-briefing-gas-station.webp")' }}>
          <div className="absolute inset-0 bg-[#0B0F19]/80 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-transparent"></div>

          <div className="max-w-7xl mx-auto relative z-10">
            <div className="inline-block bg-slate-900/60 backdrop-blur-sm rounded-full px-4 py-1.5 mb-6">
              <div className="flex items-center gap-2 text-sm font-semibold tracking-wide text-slate-300">
                <Link href="/" className="hover:text-white transition-colors">Home</Link>
                <span className="text-slate-500">›</span>
                <span className="text-white">Contact Us</span>
              </div>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight uppercase">
              CONTACT US
            </h1>

            {/* Explanatory Paragraph with Bold Brand Name */}
            <div className="mt-6 backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6 md:p-8 max-w-3xl shadow-2xl">
              <p className="text-base sm:text-lg text-white/90 leading-relaxed">
                Get in touch with{' '}
                <strong className="font-bold text-[#3B6C8D]">PT. Sahitya Karya Engineering</strong>{' '}
                for inquiries, engineering consultation, panel design requests, or maintenance support across Indonesia.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Us Content */}
        <section className="bg-white py-16 sm:py-24 px-4 sm:px-6 flex-grow">
          <div className="max-w-7xl mx-auto">

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
              
              {/* Left Column: Office Info */}
              <div className="flex flex-col gap-8">
                
                {/* 1. Head Office */}
                <div className="bg-slate-50 p-6 sm:p-8 rounded-3xl border border-slate-200 flex gap-5 items-start shadow-sm hover:shadow-md transition-shadow">
                  <div className="bg-white p-3.5 rounded-2xl shadow-sm shrink-0 border border-slate-100">
                    <Building2 className="w-8 h-8 text-[#3B6C8D]" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-[#0B2F6B] mb-2">Head Office</h2>
                    <p className="text-slate-700 font-semibold text-sm mb-1">PT. Sahitya Karya Engineering</p>
                    <p className="text-slate-600 text-sm leading-relaxed mb-4">
                      Jl. Kelapa 9, Yukum Jaya, Terbanggi Besar,<br />
                      Lampung Tengah, Lampung 34163.
                    </p>
                    <div className="flex flex-col gap-2.5">
                      <a href="tel:+6281578904211" className="flex items-center gap-3 text-slate-700 hover:text-[#3B6C8D] transition-colors text-sm">
                        <Phone className="w-4 h-4 text-[#3B6C8D]" />
                        <span className="font-medium">0815 7890 4211</span>
                      </a>
                      <a href="tel:+6281120094466" className="flex items-center gap-3 text-slate-700 hover:text-[#3B6C8D] transition-colors text-sm">
                        <Phone className="w-4 h-4 text-[#3B6C8D]" />
                        <span className="font-medium">0811 2009 4466</span>
                      </a>
                      <a href="mailto:ptsahityakaryaengineering@gmail.com" className="flex items-center gap-3 text-slate-700 hover:text-[#3B6C8D] transition-colors text-sm">
                        <Mail className="w-4 h-4 text-[#3B6C8D]" />
                        <span className="font-medium break-all">ptsahityakaryaengineering@gmail.com</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* 2. Representative & Workshop */}
                <div className="bg-slate-50 p-6 sm:p-8 rounded-3xl border border-slate-200 flex gap-5 items-start shadow-sm hover:shadow-md transition-shadow">
                  <div className="bg-white p-3.5 rounded-2xl shadow-sm shrink-0 border border-slate-100">
                    <MapPin className="w-8 h-8 text-[#3B6C8D]" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-[#0B2F6B] mb-2">Representative &amp; Workshop</h2>
                    <p className="text-slate-700 font-semibold text-sm mb-1">PT. Sahitya Karya Engineering (Branch)</p>
                    <p className="text-slate-600 text-sm leading-relaxed mb-4">
                      Cikupa, Tangerang, Banten 15710.
                    </p>
                    <div className="flex flex-col gap-2.5">
                      <a href="tel:+6281578904211" className="flex items-center gap-3 text-slate-700 hover:text-[#3B6C8D] transition-colors text-sm">
                        <Phone className="w-4 h-4 text-[#3B6C8D]" />
                        <span className="font-medium">0815 7890 4211 / 0811 2009 4466</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Headquarters Image Card */}
                <div className="rounded-3xl overflow-hidden shadow-sm border border-slate-200 hidden sm:block h-56 relative group">
                  <img 
                    src="/image/pt-triolion-office-building.webp" 
                    alt="Office Building" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B2F6B]/80 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-6 text-white font-bold text-base">
                    PT. Sahitya Karya Engineering Headquarters
                  </div>
                </div>

              </div>

              {/* Right Column: Contact Form */}
              <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-slate-200">
                <h2 className="text-3xl font-bold text-[#0B2F6B] mb-2">Send us a message</h2>
                <p className="text-slate-600 text-sm mb-8">Fill in your contact information and requirement details below.</p>
                
                <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="text-sm font-semibold text-slate-700">Full Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="Your full name" 
                      required
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#3B6C8D] focus:border-transparent transition-all bg-slate-50 focus:bg-white text-slate-800 text-sm"
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="email" className="text-sm font-semibold text-slate-700">Email Address</label>
                      <input 
                        type="email" 
                        id="email" 
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        placeholder="name@company.com" 
                        required
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#3B6C8D] focus:border-transparent transition-all bg-slate-50 focus:bg-white text-slate-800 text-sm"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="phone" className="text-sm font-semibold text-slate-700">Telephone Number</label>
                      <input 
                        type="tel" 
                        id="phone" 
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        placeholder="e.g. 081234567890" 
                        required
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#3B6C8D] focus:border-transparent transition-all bg-slate-50 focus:bg-white text-slate-800 text-sm"
                      />
                    </div>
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
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#3B6C8D] focus:border-transparent transition-all bg-slate-50 focus:bg-white text-slate-800 text-sm resize-none"
                    ></textarea>
                  </div>
                  
                  <button 
                    type="submit" 
                    className="mt-2 w-full bg-[#3B6C8D] hover:bg-[#2A4D65] text-white font-bold py-4 rounded-xl shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 text-base"
                  >
                    Send Message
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
