import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function ProductsPage() {
  const brandSupports = [
    { name: "Schneider Electric", logo: "/image/schneider-electric-logo.webp" },
    { name: "ABB", logo: "/image/abb-logo.webp" },
    { name: "Mitsubishi Electric", logo: "/image/mitsubishi-electric-logo.webp" },
    { name: "Siemens", logo: "/image/siemens-logo.webp" },
    { name: "Omron", logo: "/image/omron-logo.webp" },
    { name: "Eaton", logo: "/image/eaton-logo.webp" },
    { name: "Honeywell", logo: "/image/honeywell-logo.webp" },
    { name: "Fuji Electric", logo: "/image/fuji-electric-logo.webp" },
    { name: "Allen Bradley", logo: "/image/allen-bradley-logo.webp" },
    { name: "Raychem", logo: "/image/raychem-logo.webp" },
    { name: "Rittal", logo: "/image/rittal-logo.webp" },
    { name: "Stamford", logo: "/image/stamford-logo.webp" },
    { name: "Yanmar", logo: "/image/yanmar-logo.webp" },
    { name: "Deutz", logo: "/image/deutz-logo.webp" },
    { name: "Denyo", logo: "/image/denyo-logo.webp" },
    { name: "Grundfos", logo: "/image/grundfos-logo.webp" },
    { name: "Emerson", logo: "/image/emerson-logo.webp" },
    { name: "Endress+Hauser", logo: "/image/endress-hauser-logo.webp" },
    { name: "Panasonic", logo: "/image/panasonic-logo.webp" },
    { name: "Toshiba", logo: "/image/toshiba-logo.webp" },
    { name: "Legrand", logo: "/image/legrand-logo.webp" },
    { name: "LS Industrial Systems", logo: "/image/ls-industrial-systems-logo.webp" },
    { name: "Autonics", logo: "/image/autonics-logo.webp" },
    { name: "Cirprotec", logo: "/image/cirprotec-logo.webp" }
  ];

  return (
    <div className="min-h-screen relative bg-slate-50 font-sans">
      <Header />
      <main className="min-h-screen lg:mr-20">
        
        {/* Hero Section */}
        <section className="bg-[#0B0F19] pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-cover bg-center" style={{ backgroundImage: 'url("/image/high-voltage-transformer-restricted-area.webp")' }}>
          <div className="absolute inset-0 bg-[#0B0F19]/80 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-transparent"></div>
          
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="inline-block bg-slate-900/60 backdrop-blur-sm rounded-full px-4 py-1.5 mb-6">
              <div className="flex items-center gap-2 text-sm font-semibold tracking-wide">
                <Link href="/" className="text-slate-300 hover:text-white transition-colors">Home</Link>
                <span className="text-slate-500">›</span>
                <span className="text-white">Our Product</span>
              </div>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight uppercase">
              OUR PRODUCT
            </h1>
            
            {/* Explanatory Paragraph with Bold Brand Name */}
            <div className="mt-6 backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6 md:p-8 max-w-3xl shadow-2xl">
              <p className="text-base sm:text-lg text-white/90 leading-relaxed">
                <strong className="font-bold text-[#3B6C8D]">PT. Sahitya Karya Engineering</strong> manufactures and supplies top-tier utility equipment and components. From precision-engineered custom LV/MV panel assemblies and high-capacity Generator Sets to heavy-duty Power Transformers, our products are built to preserve system reliability, lower operational costs, and secure absolute operational safety.
              </p>
            </div>
          </div>
        </section>

        {/* Card Grid Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0B2F6B] tracking-wider mb-12 text-center">FEATURED PRODUCTS</h2>

            {/* Row 1: Asymmetric Overlay Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              
              <div className="relative overflow-hidden rounded-3xl aspect-[4/3] shadow-lg group">
                <img src="/image/large-electrical-panel-with-busbars.webp" alt="Electrical Panels" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute bottom-6 left-6 right-6 bg-slate-100/95 backdrop-blur-sm p-6 rounded-2xl shadow-md">
                  <h3 className="text-lg font-bold text-slate-900 mb-1 uppercase">CUSTOM ELECTRICAL PANELS</h3>
                  <p className="text-sm text-slate-600">High-performance ATS, LVMDP, MVMDP, and Synchrone Genset assemblies designed to manage seamless power distribution and optimize critical plant networks.</p>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-3xl aspect-[4/3] shadow-lg group">
                <img src="/image/perkins-generator-open.webp" alt="Generator Sets" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute bottom-6 left-6 right-6 bg-slate-100/95 backdrop-blur-sm p-6 rounded-2xl shadow-md">
                  <h3 className="text-lg font-bold text-slate-900 mb-1 uppercase">INDUSTRIAL GENERATOR SETS</h3>
                  <p className="text-sm text-slate-600">High-capacity standby and prime power systems up to 1000kVA, featuring fully synchronized open or silent-type enclosures powered by premium brands like Cummins, Perkins, and CAT.</p>
                </div>
              </div>

            </div>

            {/* Row 2: Alternating Horizontal Cards */}
            <div className="flex flex-col gap-8 mb-12">
              
              <div className="flex flex-col md:flex-row overflow-hidden rounded-3xl bg-white shadow-sm border border-slate-200">
                <div className="w-full md:w-1/2 aspect-video md:aspect-auto overflow-hidden">
                  <img src="/image/capacitor-bank-panel-800-kvar.webp" alt="Capacitor Banks" className="w-full h-full object-cover" />
                </div>
                <div className="p-8 md:p-12 flex flex-col justify-center w-full md:w-1/2">
                  <h3 className="text-xl md:text-2xl font-bold text-[#0B2F6B] mb-4 uppercase">POWER QUALITY & CAPACITOR BANKS</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Optimize your facility's power factor, eliminate utility penalties, and mitigate electrical noise with our heavy-duty Capacitor Banks and advanced Active Harmonic Filters engineered for high-demand industrial loads.
                  </p>
                </div>
              </div>

              <div className="flex flex-col md:flex-row-reverse overflow-hidden rounded-3xl bg-white shadow-sm border border-slate-200">
                <div className="w-full md:w-1/2 aspect-video md:aspect-auto overflow-hidden">
                  <img src="/image/presentation-main-transformer-150kv-pjb.webp" alt="Power Transformers" className="w-full h-full object-cover" />
                </div>
                <div className="p-8 md:p-12 flex flex-col justify-center w-full md:w-1/2">
                  <h3 className="text-xl md:text-2xl font-bold text-[#0B2F6B] mb-4 uppercase">POWER & DISTRIBUTION TRANSFORMERS</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Heavy-duty voltage regulation solutions built for continuous industrial configurations. We supply, install, and commission complete transformer systems with up to 3000kVA capacity.
                  </p>
                </div>
              </div>

            </div>

            {/* Row 3: Standard 3-Column Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              <div className="flex flex-col overflow-hidden rounded-3xl bg-white border border-slate-200 shadow-sm group">
                <div className="w-full aspect-video md:h-56 overflow-hidden">
                  <img src="/image/technician-testing-aeg-motor.webp" alt="Motor Control Centers" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-6 flex-grow flex flex-col">
                  <h3 className="text-lg font-bold text-[#0B2F6B] mb-2 uppercase">MOTOR CONTROL CENTERS (MCC)</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">Centralized Star-Delta, DOL, and complex Soft Starter configurations engineered alongside advanced VSD/VFD systems for smooth, safe, and efficient operations of heavy industrial machinery.</p>
                </div>
              </div>

              <div className="flex flex-col overflow-hidden rounded-3xl bg-white border border-slate-200 shadow-sm group">
                <div className="w-full aspect-video md:h-56 overflow-hidden">
                  <img src="/image/technicians-erecting-tall-pole.webp" alt="Lightning Protection" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-6 flex-grow flex flex-col">
                  <h3 className="text-lg font-bold text-[#0B2F6B] mb-2 uppercase">LIGHTNING PROTECTION & GROUNDING</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">Complete structural protection using premium electro-static terminals, certified lightning air terminals, and low-resistance grounding networks built to fully safeguard critical physical and electronic assets.</p>
                </div>
              </div>

              <div className="flex flex-col overflow-hidden rounded-3xl bg-white border border-slate-200 shadow-sm group">
                <div className="w-full aspect-video md:h-56 overflow-hidden">
                  <img src="/image/schneider-contactors-inside-panel.webp" alt="Quality Components" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-6 flex-grow flex flex-col">
                  <h3 className="text-lg font-bold text-[#0B2F6B] mb-2 uppercase">PREMIUM UTILITY SPARE PARTS</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">Direct access to authentic, high-grade components sourced exclusively from certified global leaders including Schneider Electric, ABB, Mitsubishi Electric, and Chint.</p>
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* Brand Support Sub-Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white border-t border-slate-200">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-[#3B6C8D] text-sm font-bold tracking-widest uppercase mb-3">GLOBAL ALLIANCES</h2>
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0B2F6B]">
                BRAND SUPPORT
              </h3>
              <p className="mt-4 max-w-3xl mx-auto text-slate-600 text-base sm:text-lg leading-relaxed">
                <strong className="font-bold text-[#3B6C8D]">PT. Sahitya Karya Engineering</strong> works directly with top international manufacturers to source, supply, and integrate authentic high-specification electrical components and machinery.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-6">
              {brandSupports.map((brand, idx) => (
                <div 
                  key={idx}
                  className="bg-slate-50 border border-slate-200 hover:border-[#3B6C8D] rounded-2xl p-4 flex flex-col items-center justify-center text-center shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 group h-32"
                >
                  <div className="w-full h-16 flex items-center justify-center p-2 mb-2">
                    <img 
                      src={brand.logo} 
                      alt={brand.name} 
                      className="max-w-full max-h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <span className="text-xs font-bold text-slate-700 truncate w-full group-hover:text-[#0B2F6B] transition-colors">{brand.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </div>
  );
}
