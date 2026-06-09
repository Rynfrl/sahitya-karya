import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[65vh] md:h-screen w-full overflow-hidden">
      <img
        alt="Hero Background"
        className="absolute inset-0 h-full w-full object-cover object-top md:object-center"
        src="/image/technicians-inspecting-panels-cable-trays.png"
      />
      <div className="pointer-events-none absolute inset-0 z-0">
        <div
          className="absolute inset-y-0 left-0 w-full md:w-[80%] backdrop-blur-md backdrop-saturate-110 bg-black/40"
          style={{ clipPath: 'polygon(0% 0%, 100% 0%, 55% 0%, 35% 50%, 50% 90%, 55% 100%, 0% 100%)' }}
        ></div>
      </div>

      <div className="relative z-10 flex h-full max-w-3xl flex-col px-4 sm:px-10 md:px-20 text-white py-8 md:py-0">
        <div className="pt-8 md:pt-16 mb-8 md:mb-14">
          <img 
            src="/image/sahitya-logo.png" 
            alt="PT. Sahitya Karya Engineering" 
            className="h-12 sm:h-16 md:h-20 w-auto object-contain drop-shadow-md" 
          />
        </div>

        <div className="flex flex-1 flex-col justify-center md:-mt-40">
          <h1 className="mb-4 md:mb-6 text-2xl sm:text-3xl md:text-5xl lg:text-5xl font-semibold leading-tight drop-shadow-lg max-w-2xl">
            Credibly Reputable Business for Integrated EPC, Maintenance & Engineering Solution
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl font-medium mb-8 md:mb-10 text-blue-100 drop-shadow-md">
            Spirit of Creation
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <a
              className="group w-fit rounded-full bg-white px-8 sm:px-10 py-3 sm:py-3.5 font-semibold text-[#0B2F6B] shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-50 text-sm sm:text-base flex items-center gap-2"
              href="#contact"
            >
              Contact Us
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              className="group w-fit rounded-full border border-white/70 bg-white/10 px-8 sm:px-10 py-3 sm:py-3.5 font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-white/20 hover:border-white text-sm sm:text-base flex items-center gap-2"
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
