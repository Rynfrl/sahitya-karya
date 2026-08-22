'use client';

import React from 'react';

export default function Partners() {
  const clients = [
    { name: "PT. Pertamina", desc: "(Retail, Patra Niaga, PDSI, KPI RU II)", logo: "/image/pertamina-retail.webp" },
    { name: "PT. PLN Indonesia Power", desc: "PLTU Suralaya Unit 1-8", logo: "/image/pln-indonesia-power-services" },
    { name: "PT. Antam Tbk", desc: "Mining & Metals Division", logo: "/image/antam.svg" },
    { name: "PT. Chandra Asri", desc: "Petrochemical Complex", logo: "/image/candra-asri.webp" },
    { name: "PT. SCG Readymix", desc: "Building Materials", logo: "/image/jayamix-scg.webp" },
    { name: "PT. Jembo Cable Company", desc: "Manufacturing", logo: "/image/jembo-cable-company" },
    { name: "Hospitals Sector", desc: "RSUD Tangerang, RS. Harapan Bunda", logo: "/image/rumah-sakit-umum-daerah-kota-tangerang" }
  ];

  // Duplicate items for infinite seamless scroll loop
  const duplicatedClients = [...clients, ...clients, ...clients];

  return (
    <section className="bg-white py-12 sm:py-16 lg:py-24 overflow-hidden border-t border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 text-center mb-12 sm:mb-16">
        <h2 className="text-[#3B6C8D] text-sm font-bold tracking-widest uppercase mb-3">
          TRUSTED BY INDUSTRY LEADERS
        </h2>
        <h3 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#0B2F6B]">
          OUR CLIENTS
        </h3>
        <p className="mt-4 max-w-3xl mx-auto text-gray-600 text-sm sm:text-base md:text-lg leading-relaxed">
          Trusted by national energy giants, healthcare providers, and multinational manufacturing corporations across Indonesia.
        </p>
      </div>

      {/* Single Row Auto-Scrolling Slider Container */}
      <div className="relative w-full overflow-hidden py-4">
        {/* Gradient Fades for Left and Right Edge */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

        <div className="flex w-max animate-marquee space-x-6 hover:[animation-play-state:paused]">
          {duplicatedClients.map((client, index) => (
            <div
              key={index}
              className="w-72 sm:w-80 shrink-0 bg-slate-50 border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 flex items-center gap-4 group cursor-pointer"
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-white shadow-sm border border-slate-100 flex items-center justify-center p-2.5 shrink-0 group-hover:scale-105 transition-transform">
                <img
                  src={client.logo}
                  alt={client.name}
                  className="max-w-full max-h-full object-contain mix-blend-multiply"
                />
              </div>
              <div className="text-left overflow-hidden">
                <h4 className="text-base sm:text-lg font-bold text-[#0B2F6B] truncate">{client.name}</h4>
                <p className="text-xs sm:text-sm text-slate-500 truncate mt-0.5">{client.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Custom CSS Animation Keyframes */}
      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-33.333333%); }
        }
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
      `}} />
    </section>
  );
}
