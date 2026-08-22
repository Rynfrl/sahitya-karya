import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="bg-[#F3F4F6] border-t border-slate-200 text-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10">

        {/* Company Info */}
        <div className="space-y-6 md:col-span-2 text-center md:text-left">
          <img src="/image/sahitya-logo.webp" alt="PT. Sahitya Karya Engineering" className="h-10 sm:h-12 w-auto mb-2 mx-auto md:mx-0 scale-125 origin-left" />
          <p className="font-bold text-lg text-slate-900">
            PT. Sahitya Karya Engineering
          </p>

          <div className="mt-6 space-y-5 text-sm">
            <div className="flex items-start gap-3 p-4 rounded-2xl bg-white/80 border border-slate-200/80 transition shadow-sm md:p-0 md:bg-transparent md:border-none md:shadow-none group">
              <MapPin className="w-5 h-5 text-[#3B6C8D] mt-0.5 flex-shrink-0 group-hover:text-[#0B2F6B]" />
              <div>
                <p className="font-bold text-base text-slate-900 text-left">Head Office</p>
                <p className="text-slate-600 leading-relaxed text-left">
                  Jl. Kelapa 9, Yukum Jaya, Terbanggi Besar, Lampung Tengah, Lampung 34163.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-2xl bg-white/80 border border-slate-200/80 transition shadow-sm md:p-0 md:bg-transparent md:border-none md:shadow-none group">
              <MapPin className="w-5 h-5 text-[#3B6C8D] mt-0.5 flex-shrink-0 group-hover:text-[#0B2F6B]" />
              <div>
                <p className="font-bold text-base text-slate-900 text-left">Representative &amp; Workshop</p>
                <p className="text-slate-600 leading-relaxed text-left">
                  Cikupa, Tangerang, Banten 15710.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="text-center md:text-left lg:col-span-1">
          <h3 className="font-bold text-lg text-slate-900 mb-6">Company</h3>
          <ul className="space-y-3 font-medium text-sm">
            <li><a href="/" className="hover:text-[#3B6C8D] transition-colors">Home</a></li>
            <li><a href="/legal-documents" className="hover:text-[#3B6C8D] transition-colors">Legal Documents</a></li>
            <li><a href="/products" className="hover:text-[#3B6C8D] transition-colors">Our Product</a></li>
            <li><a href="/services" className="hover:text-[#3B6C8D] transition-colors">Our Services</a></li>
            <li><a href="/experiences" className="hover:text-[#3B6C8D] transition-colors">Our Experiences</a></li>
            <li><a href="/contact" className="hover:text-[#3B6C8D] transition-colors">Contact Us</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="text-center md:text-left lg:col-span-2">
          <h3 className="font-bold text-lg text-slate-900 mb-6">Contact Us</h3>
          <div className="space-y-4 text-sm font-medium">
            <a href="tel:+6281578904211" className="flex items-center justify-center md:justify-start gap-3 hover:text-[#3B6C8D] transition-colors">
              <Phone className="w-5 h-5 text-[#3B6C8D]" />
              <span>0815 7890 4211</span>
            </a>
            <a href="tel:+6281120094466" className="flex items-center justify-center md:justify-start gap-3 hover:text-[#3B6C8D] transition-colors">
              <Phone className="w-5 h-5 text-[#3B6C8D]" />
              <span>0811 2009 4466</span>
            </a>
            <a href="mailto:ptsahityakaryaengineering@gmail.com" className="flex items-center justify-center md:justify-start gap-3 hover:text-[#3B6C8D] transition-colors">
              <Mail className="w-5 h-5 text-[#3B6C8D] shrink-0" />
              <span className="break-all">ptsahityakaryaengineering@gmail.com</span>
            </a>
          </div>

          <div className="mt-8">
            <h3 className="font-bold text-lg text-slate-900 mb-4">Follow Us</h3>
            <div className="flex flex-col items-center md:items-start gap-3 text-sm">
              <a href="https://www.instagram.com/sahityakarya/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-[#3B6C8D] transition-colors font-medium">
                <InstagramIcon className="w-5 h-5 text-[#E1306C]" />
                <span>@sahityakarya</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200/80 py-6 mt-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>Copyright © PT. Sahitya Karya Engineering. All Rights Reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-slate-800 transition">Privacy Policy</a>
            <a href="#" className="hover:text-slate-800 transition">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
