'use client';

import React, { useState, useEffect } from 'react';
import { MessageCircle, X, MapPin, Phone, Mail, Camera } from 'lucide-react';


export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  // Prevent scrolling when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const InstagramIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <>
      {/* Mobile Top Header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-[50] bg-white shadow-md">
        <div className="flex items-center justify-between px-5 py-4">
          <img src="/image/sahitya-logo.png" alt="PT. Sahitya Karya Engineering" className="h-8 w-auto" />
          <button
            className="flex flex-col justify-center items-center gap-1.5 w-10 h-10 relative"
            onClick={toggleMenu}
            aria-label="Toggle Menu"
          >
            <span className="h-[2px] w-6 bg-[#0B2F6B]"></span>
            <span className="h-[2px] w-6 bg-[#0B2F6B]"></span>
            <span className="h-[2px] w-6 bg-[#0B2F6B]"></span>
          </button>
        </div>
      </header>
      <div className="lg:hidden h-[64px]"></div>

      {/* Desktop Persistent Sidebar (Closed State indicator) */}
      <div className="hidden lg:block fixed top-0 right-0 z-[50] h-screen pointer-events-none">
        <div className="h-full flex flex-col pointer-events-auto shadow-lg rounded-l-[32px] overflow-hidden w-20 py-8 justify-between items-center z-10 relative">
          <button
            className="flex flex-col justify-center items-center gap-1.5 w-12 h-12 hover:opacity-70 transition-opacity bg-white rounded-full shadow-sm"
            onClick={toggleMenu}
            aria-label="Open Menu"
          >
            <span className="h-[2px] w-5 bg-[#0B2F6B]"></span>
            <span className="h-[2px] w-5 bg-[#0B2F6B]"></span>
            <span className="h-[2px] w-5 bg-[#0B2F6B]"></span>
          </button>

          <div className="relative transform -rotate-90 whitespace-nowrap text-[#0B2F6B] font-bold tracking-widest text-sm">
            MENU
          </div>

          <div className="relative">
            <a
              href="https://wa.me/6281578904211"
              target="_blank"
              rel="noopener noreferrer"
              className="relative cursor-pointer flex items-center justify-center bg-white w-12 h-12 rounded-full shadow-md hover:bg-gray-50 transition-colors"
              title="Hubungi via WhatsApp"
            >
              <img src="/image/fg-wilson-logo.png" alt="FG Wilson Logo" className="w-8 h-8 object-contain" />
              <span className="absolute -right-1 -bottom-1 w-6 h-6 bg-[#25D366] rounded-full flex items-center justify-center border-2 border-white shadow-lg">
                <MessageCircle className="w-3 h-3 text-white fill-current" />
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Overlay Background */}
      <div
        className={`fixed inset-0 bg-[#0B2F6B]/30 z-[60] transition-opacity duration-500 backdrop-blur-sm ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsOpen(false)}
      ></div>

      {/* Slide-out Panel (Mobile & Desktop) */}
      <div className={`fixed top-0 right-0 h-screen w-full sm:w-[420px] bg-white z-[70] shadow-2xl transition-transform duration-500 ease-in-out overflow-y-auto ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>

        {/* Close Button */}
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-5 right-5 sm:top-8 sm:right-8 w-10 h-10 bg-slate-100 hover:bg-slate-200 text-[#0B2F6B] rounded-full flex items-center justify-center transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-8 sm:p-12 pt-20 sm:pt-20 h-full flex flex-col">

          <div className="mb-10">
            <img src="/image/sahitya-logo.png" alt="PT. Sahitya Karya Engineering" className="h-14 w-auto mb-6" />
            <p className="text-gray-600 text-sm leading-relaxed">
              PT. Sahitya Karya Engineering is a credibly reputable contractor company specializing in EPC, Mechanical, and Electrical Maintenance & Engineering services.
            </p>
          </div>

          <nav className="mb-12 flex-1">
            <h3 className="text-xs font-bold text-[#3B6C8D] uppercase tracking-widest mb-6">Navigation</h3>
            <ul className="space-y-4">
              <li>
                <a href="/" className="text-xl sm:text-2xl font-bold text-[#0B2F6B] hover:text-[#3B6C8D] transition-colors" onClick={() => setIsOpen(false)}>Home</a>
              </li>
              <li>
                <a href="/contact" className="text-xl sm:text-2xl font-bold text-[#0B2F6B] hover:text-[#3B6C8D] transition-colors" onClick={() => setIsOpen(false)}>Contact Us</a>
              </li>
              <li>
                <a href="/services" className="text-xl sm:text-2xl font-bold text-[#0B2F6B] hover:text-[#3B6C8D] transition-colors" onClick={() => setIsOpen(false)}>Our Services</a>
              </li>
              <li>
                <a href="/products" className="text-xl sm:text-2xl font-bold text-[#0B2F6B] hover:text-[#3B6C8D] transition-colors" onClick={() => setIsOpen(false)}>Our Products</a>
              </li>
              <li>
                <a href="/experiences" className="text-xl sm:text-2xl font-bold text-[#0B2F6B] hover:text-[#3B6C8D] transition-colors" onClick={() => setIsOpen(false)}>Our Experiences</a>
              </li>
              <li>
                <a href="/legal-documents" className="text-xl sm:text-2xl font-bold text-[#0B2F6B] hover:text-[#3B6C8D] transition-colors" onClick={() => setIsOpen(false)}>Legal Documents</a>
              </li>
              <li>
                <a href="/skill-certifications" className="text-xl sm:text-2xl font-bold text-[#0B2F6B] hover:text-[#3B6C8D] transition-colors" onClick={() => setIsOpen(false)}>Skill Certifications</a>
              </li>
            </ul>
          </nav>

          <div className="border-t border-gray-100 pt-8 mt-auto">
            <h3 className="text-xs font-bold text-[#3B6C8D] uppercase tracking-widest mb-6">Contact Info</h3>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-[#3B6C8D] mt-0.5 shrink-0" />
                <p className="text-sm text-gray-600 leading-relaxed">Jl. Kelapa 9, Yukum Jaya, Terbanggi Besar, Lampung Tengah, Lampung 34163.</p>
              </div>
              <div className="flex items-center gap-4">
                <Phone className="w-5 h-5 text-[#3B6C8D] shrink-0" />
                <p className="text-sm text-gray-600">0815 7890 4211</p>
              </div>
              <div className="flex items-center gap-4">
                <Mail className="w-5 h-5 text-[#3B6C8D] shrink-0" />
                <p className="text-sm text-gray-600 break-all">ptsahityakaryaengineering@gmail.com</p>
              </div>
              <div className="flex flex-col items-center md:items-start gap-3">
                <a href="https://www.instagram.com/sahityakarya/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-[#3B6C8D] transition-colors">
                  <InstagramIcon className="w-5 h-5 text-[#E1306C]" />
                  <span>@sahityakarya</span>
                </a>
              </div>
            </div>

          </div>

        </div>
      </div>
    </>
  );
}
