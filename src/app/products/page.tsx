import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function ProductsPage() {
  return (
    <div className="min-h-screen relative bg-slate-50 font-sans">
      <Header />
      <main className="min-h-screen lg:mr-20">
        
        {/* Hero Section */}
        <section className="bg-[#0B0F19] pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-cover bg-center" style={{ backgroundImage: 'url("/image/high-voltage-transformer-restricted-area.png")' }}>
          <div className="absolute inset-0 bg-[#0B0F19]/80 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-transparent"></div>
          
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="inline-block bg-slate-900/60 backdrop-blur-sm rounded-full px-4 py-1.5 mb-6">
              <div className="flex items-center gap-2 text-sm font-semibold tracking-wide">
                <Link href="/" className="text-slate-300 hover:text-white transition-colors">Home</Link>
                <span className="text-slate-500">›</span>
                <span className="text-white">Products</span>
              </div>
            </div>
            
            <h1 className="text-5xl sm:text-6xl font-extrabold text-white tracking-tight uppercase">
              OUR PRODUCTS
            </h1>
            
            <div className="mt-8 backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6 md:p-8 max-w-2xl shadow-2xl">
              <p className="text-lg text-white/90 leading-relaxed">
                PT. Sahitya Karya Engineering manufactures and supplies top-tier utility equipment and components. From precision-engineered custom LV/MV panel assemblies and high-capacity Generator Sets to heavy-duty Power Transformers, our products are built to preserve system reliability, lower operational costs, and secure absolute operational safety.
              </p>
            </div>
          </div>
        </section>

        {/* Card Grid Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-wider mb-12 text-center">OUR PRODUCTS</h2>

            {/* Row 1: Asymmetric Overlay Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              
              <div className="relative overflow-hidden rounded-3xl aspect-[4/3] shadow-lg group">
                <img src="/image/large-electrical-panel-with-busbars.png" alt="Electrical Panels" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute bottom-6 left-6 right-6 bg-slate-100/95 backdrop-blur-sm p-6 rounded-2xl shadow-md">
                  <h3 className="text-lg font-bold text-slate-900 mb-1 uppercase">CUSTOM ELECTRICAL PANELS</h3>
                  <p className="text-sm text-slate-600">High-performance ATS, LVMDP, MVMDP, and Synchrone Genset assemblies designed to manage seamless power distribution and optimize critical plant networks.</p>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-3xl aspect-[4/3] shadow-lg group">
                <img src="/image/cummins-generator.jpg" alt="Generator Sets" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute bottom-6 left-6 right-6 bg-slate-100/95 backdrop-blur-sm p-6 rounded-2xl shadow-md">
                  <h3 className="text-lg font-bold text-slate-900 mb-1 uppercase">INDUSTRIAL GENERATOR SETS</h3>
                  <p className="text-sm text-slate-600">High-capacity standby and prime power systems up to 1000kVA, featuring fully synchronized open or silent-type enclosures powered by premium brands like Cummins, Perkins, and CAT.</p>
                </div>
              </div>

            </div>

            {/* Row 2: Alternating Horizontal Cards */}
            <div className="flex flex-col gap-8 mb-12">
              
              <div className="flex flex-col md:flex-row overflow-hidden rounded-3xl bg-slate-100/80 shadow-md">
                <div className="w-full md:w-1/2 aspect-video md:aspect-auto overflow-hidden">
                  <img src="/image/capacitor-bank-panel-800-kvar.png" alt="Capacitor Banks" className="w-full h-full object-cover" />
                </div>
                <div className="p-8 md:p-12 flex flex-col justify-center w-full md:w-1/2">
                  <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-4 uppercase">POWER QUALITY & CAPACITOR BANKS</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Optimize your facility's power factor, eliminate utility penalties, and mitigate electrical noise with our heavy-duty Capacitor Banks and advanced Active Harmonic Filters engineered for high-demand industrial loads.
                  </p>
                </div>
              </div>

              <div className="flex flex-col md:flex-row-reverse overflow-hidden rounded-3xl bg-slate-100/80 shadow-md">
                <div className="w-full md:w-1/2 aspect-video md:aspect-auto overflow-hidden">
                  <img src="/image/presentation-main-transformer-150kv-pjb.png" alt="Power Transformers" className="w-full h-full object-cover" />
                </div>
                <div className="p-8 md:p-12 flex flex-col justify-center w-full md:w-1/2">
                  <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-4 uppercase">POWER & DISTRIBUTION TRANSFORMERS</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Heavy-duty voltage regulation solutions built for continuous industrial configurations. We supply, install, and commission complete transformer systems with up to 3000kVA capacity.
                  </p>
                </div>
              </div>

            </div>

            {/* Row 3: Standard 3-Column Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              <div className="flex flex-col overflow-hidden rounded-3xl bg-slate-100/80 shadow-md group">
                <div className="w-full aspect-video md:h-56 overflow-hidden">
                  <img src="/image/technician-testing-aeg-motor.png" alt="Motor Control Centers" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-6 flex-grow flex flex-col">
                  <h3 className="text-lg font-bold text-slate-900 mb-2 uppercase">MOTOR CONTROL CENTERS (MCC)</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">Centralized Star-Delta, DOL, and complex Soft Starter configurations engineered alongside advanced VSD/VFD systems for smooth, safe, and efficient operations of heavy industrial machinery.</p>
                </div>
              </div>

              <div className="flex flex-col overflow-hidden rounded-3xl bg-slate-100/80 shadow-md group">
                <div className="w-full aspect-video md:h-56 overflow-hidden">
                  <img src="/image/technicians-erecting-tall-pole.png" alt="Lightning Protection" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-6 flex-grow flex flex-col">
                  <h3 className="text-lg font-bold text-slate-900 mb-2 uppercase">LIGHTNING PROTECTION & GROUNDING</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">Complete structural protection using premium electro-static terminals, certified lightning air terminals, and low-resistance grounding networks built to fully safeguard critical physical and electronic assets.</p>
                </div>
              </div>

              <div className="flex flex-col overflow-hidden rounded-3xl bg-slate-100/80 shadow-md group">
                <div className="w-full aspect-video md:h-56 overflow-hidden">
                  <img src="/image/schneider-contactors-inside-panel.png" alt="Quality Components" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-6 flex-grow flex flex-col">
                  <h3 className="text-lg font-bold text-slate-900 mb-2 uppercase">PREMIUM UTILITY SPARE PARTS</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">Direct access to authentic, high-grade components sourced exclusively from certified global leaders including Schneider Electric, ABB, Mitsubishi Electric, and Chint.</p>
                </div>
              </div>

            </div>

          </div>
        </section>

        <Footer />
      </main>
    </div>
  );
}
