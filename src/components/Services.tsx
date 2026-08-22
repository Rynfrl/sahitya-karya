'use client';

import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Settings, Wrench, PenTool, Lightbulb } from 'lucide-react';

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(0);

  const services = [
    {
      title: "Material & Sparepart Component",
      arcTexts: ["MATERIAL &", "SPAREPART", "COMPONENT"],
      icon: <Settings className="w-8 h-8 text-[#3B6C8D]" />,
      desc: "Providing essential industrial electrical supplies with high specifications, including Cable Power & Control, Power Transformers, Electric Motors, Generator Sets, Solar Panels (Photovoltaic), and fast-moving components like ACB, MCCB, MCB, Contactors, and VSD/VFD.",
    },
    {
      title: "Panel Assembly & Installation",
      arcTexts: ["PANEL", "ASSEMBLY &", "INSTALLATION"],
      icon: <Wrench className="w-8 h-8 text-[#3B6C8D]" />,
      desc: "Comprehensive electrical panel assembly and installation, ranging from ATS Panels, LVMDP, MVMDP, SDP, Synchrone Gensets, Capacitor Banks, Active Harmonic Filters, to Anti-Stroom Panels for the healthcare sector.",
    },
    {
      title: "Maintenance & Commissioning",
      arcTexts: ["MAINTENANCE", "INSTALLATION &", "COMMISSIONING"],
      icon: <PenTool className="w-8 h-8 text-[#3B6C8D]" />,
      desc: "Delivering integrated maintenance services (Predictive, Preventive, and Corrective), including Infrared Thermography, Transformer Oil Purification, Motor Rewinding, and Generator Set Overhauls. We also handle Lightning Protection Systems, power transformers, MV/LV jointing & termination, and Fire Alarm systems.",
    },
    {
      title: "Technical Consultation",
      arcTexts: ["TECHNICAL", "CONSULTATION", "SERVICES"],
      icon: <Lightbulb className="w-8 h-8 text-[#3B6C8D]" />,
      desc: "Technical consulting for designing safe electrical systems (Smart Control & Safety Program), Single Line Diagram (SLD) & wiring layout design, 2D/3D Drawing Modelling, Troubleshooting, and managing SLO & SUKET certifications.",
    }
  ];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % services.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + services.length) % services.length);
  };

  const colors = ['#3B82F6', '#60A5FA', '#93C5FD', '#BFDBFE'];

  const getArcPath = (index: number, r: number) => {
    if (index === 0) return `M 160 ${160 - r} A ${r} ${r} 0 0 1 ${160 + r} 160`; // Top Right
    if (index === 1) return `M ${160 + r} 160 A ${r} ${r} 0 0 1 160 ${160 + r}`; // Bottom Right
    if (index === 2) return `M 160 ${160 + r} A ${r} ${r} 0 0 1 ${160 - r} 160`; // Bottom Left
    if (index === 3) return `M ${160 - r} 160 A ${r} ${r} 0 0 1 160 ${160 - r}`; // Top Left
    return '';
  };

  return (
    <section id="services" className="relative bg-slate-50 py-12 sm:py-16 lg:py-24 px-4 sm:px-6 overflow-hidden">
      <h2 className="text-center text-3xl sm:text-4xl md:text-5xl font-semibold text-[#3B6C8D] mb-16 sm:mb-20 lg:mb-24">
        OUR SERVICES
      </h2>
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-start lg:items-center">
        
        {/* Circular Graphic */}
        <div className="flex justify-center order-1 lg:order-1 px-4 sm:px-0">
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-[400px] lg:h-[400px]">
            
            {/* Base Quad layers */}
            <div className="absolute inset-0 rounded-full bg-[#3B82F6]" style={{ clipPath: 'polygon(50% 50%, 100% 50%, 100% 0, 50% 0)' }}></div>
            <div className="absolute inset-0 rounded-full bg-[#60A5FA]" style={{ clipPath: 'polygon(50% 50%, 100% 50%, 100% 100%, 50% 100%)' }}></div>
            <div className="absolute inset-0 rounded-full bg-[#93C5FD]" style={{ clipPath: 'polygon(50% 50%, 50% 100%, 0 100%, 0 50%)' }}></div>
            <div className="absolute inset-0 rounded-full bg-[#BFDBFE]" style={{ clipPath: 'polygon(50% 50%, 0 50%, 0 0, 50% 0)' }}></div>

            {/* Highlighted scaled layer */}
            <div 
              className="absolute inset-0 rounded-full transition-all duration-500 ease-out" 
              style={{ 
                background: `conic-gradient(transparent 0deg, transparent ${activeIndex * 90}deg, ${colors[activeIndex]} ${activeIndex * 90}deg, ${colors[activeIndex]} ${(activeIndex + 1) * 90}deg, transparent ${(activeIndex + 1) * 90}deg, transparent 360deg)`,
                transform: 'scale(1.1)',
                boxShadow: 'rgba(0, 0, 0, 0.15) 0px 20px 40px',
                zIndex: 5
              }}
            ></div>

            {/* SVG Text */}
            <svg className="absolute inset-0 z-10 w-full h-full transition-all duration-500 ease-out" viewBox="0 0 320 320" style={{ transform: 'scale(1.1)' }}>
              <defs>
                <path id="arcOuter" d={getArcPath(activeIndex, 134)}></path>
                <path id="arcMiddle" d={getArcPath(activeIndex, 116)}></path>
                <path id="arcInner" d={getArcPath(activeIndex, 98)}></path>
              </defs>
              <text fill="white" fontSize="16" fontWeight="700" style={{ letterSpacing: '1px' }}>
                <textPath href="#arcOuter" startOffset="50%" textAnchor="middle" dominantBaseline="middle">{services[activeIndex].arcTexts[0]}</textPath>
              </text>
              <text fill="white" fontSize="14" fontWeight="700" style={{ letterSpacing: '1px' }}>
                <textPath href="#arcMiddle" startOffset="50%" textAnchor="middle" dominantBaseline="middle">{services[activeIndex].arcTexts[1]}</textPath>
              </text>
              <text fill="white" fontSize="13" fontWeight="700" style={{ letterSpacing: '1px' }}>
                <textPath href="#arcInner" startOffset="50%" textAnchor="middle" dominantBaseline="middle">{services[activeIndex].arcTexts[2]}</textPath>
              </text>
            </svg>

            {/* Inner White Hole */}
            <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
              <div className="w-40 h-40 sm:w-44 sm:h-44 lg:w-52 lg:h-52 bg-white rounded-full flex items-center justify-center shadow-inner relative overflow-hidden pointer-events-auto">
                 <img src="/image/sahitya-logo.webp" alt="Logo" className="w-24 sm:w-28 object-contain" />
              </div>
            </div>
            
          </div>
        </div>

        {/* Services List / Card */}
        <div className="flex flex-col gap-6 order-2 lg:order-2 w-full max-w-lg lg:max-w-xl mx-auto lg:mx-0">
          <div className="bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-[28px] sm:rounded-[32px] p-6 sm:p-8 lg:p-10 w-full min-h-[360px] sm:min-h-[400px] flex flex-col order-1 border border-slate-100 transition-all duration-300 relative z-10">
            <div className="flex items-center gap-4 mb-5 border-b-2 border-slate-100 pb-5 shrink-0">
              <div key={`icon-${activeIndex}`} className="animate-[fadeIn_0.3s_ease-out]">
                {services[activeIndex].icon}
              </div>
              <h3 key={`title-${activeIndex}`} className="text-xl sm:text-2xl font-bold text-[#0B2F6B] animate-[fadeIn_0.4s_ease-out]">
                {services[activeIndex].title}
              </h3>
            </div>
            <p key={`desc-${activeIndex}`} className="text-base sm:text-lg text-slate-600 leading-relaxed overflow-y-auto pr-2 flex-1 animate-[fadeIn_0.5s_ease-out]">
              {services[activeIndex].desc}
            </p>
            <div className="flex gap-2 mt-4 pt-4 shrink-0">
              {services.map((_, idx) => (
                <button 
                  key={idx} 
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${idx === activeIndex ? 'w-8 bg-[#3B82F6]' : 'w-2.5 bg-slate-200 hover:bg-slate-300'}`}
                  aria-label={`Go to service ${idx + 1}`}
                />
              ))}
            </div>
          </div>
          
          <div className="flex justify-center lg:justify-start gap-5 sm:gap-6 order-2 relative z-10">
            <button 
              onClick={handlePrev}
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white border border-slate-200 text-slate-500 hover:bg-[#3B82F6] hover:text-white hover:border-[#3B82F6] flex items-center justify-center transition-all duration-300 shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2"
            >
              <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
            <button 
              onClick={handleNext}
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white border border-slate-200 text-slate-500 hover:bg-[#3B82F6] hover:text-white hover:border-[#3B82F6] flex items-center justify-center transition-all duration-300 shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2"
            >
              <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>
        </div>
        
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(5px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}} />
    </section>
  );
}
