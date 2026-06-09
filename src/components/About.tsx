import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function About() {
  return (
    <section className="relative z-10 py-12 sm:py-16 lg:py-24 px-4 sm:px-6 bg-white">
      <div className="mx-auto max-w-7xl lg:max-w-7xl md:max-w-[700px] grid grid-cols-1 gap-8 sm:gap-10 lg:gap-16 lg:grid-cols-2 items-center md:px-4">
        
        {/* Images Grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-5 md:max-w-full md:mx-0">
          <img 
            className="h-32 sm:h-40 md:h-48 lg:h-56 w-full rounded-lg sm:rounded-xl object-cover shadow-md" 
            src="/image/technician-working-on-schneider-panel.png" 
            alt="Technician working on panel" 
          />
          <img 
            className="h-32 sm:h-40 md:h-48 lg:h-56 w-full rounded-lg sm:rounded-xl object-cover shadow-md" 
            src="/image/row-of-electrical-control-panels.png" 
            alt="Control Panels" 
          />
          <img 
            className="col-span-2 h-40 sm:h-48 md:h-56 lg:h-72 w-full rounded-lg sm:rounded-xl object-cover shadow-md object-top" 
            src="/image/technicians-safety-briefing-gas-station.png" 
            alt="Safety Briefing" 
          />
        </div>

        {/* Text Content */}
        <div className="px-0 sm:px-0 md:ml-0">
          <div className="md:max-w-full">
            <h2 className="mb-2 text-[#3B6C8D] font-bold tracking-wider uppercase text-sm sm:text-base">
              ABOUT COMPANY
            </h2>
            <h3 className="mb-5 sm:mb-6 md:mb-8 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-[#0B2F6B] leading-tight">
              Your Trusted Engineering &amp; Electrical Solutions
            </h3>
            
            <p className="mb-4 sm:mb-5 md:mb-6 text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed text-justify">
              <strong>PT. Sahitya Karya Engineering</strong> is a credibly reputable contractor company specializing in EPC (Engineering, Procurement, Construction), Mechanical, and Electrical Maintenance &amp; Engineering services.
            </p>
            <p className="mb-8 sm:mb-10 text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed text-justify">
              We are seriously dedicated to an outstanding, brilliant program focusing on monitoring, saving, and safety. This ensures that system reliability is maintained, costs remain low, and operations are profitable and sustainably environmentally friendly. We are completely committed to always keeping Health, Safety, Security &amp; Environment (HSSE) at the forefront of every single work activity.
            </p>
            
            {/* Button */}
            <a 
              className="group inline-flex items-center gap-2 rounded-full bg-[#3B6C8D] px-6 sm:px-8 md:px-9 py-2.5 sm:py-3 font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#2A4D65] text-sm sm:text-base" 
              href="#services"
            >
              Explore Our Services
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
