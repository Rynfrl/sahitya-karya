'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Industry() {
  const industries = [
    { name: "Hospitality / Healthcare", img: "/image/hospital-corridor-ruang-subing-paru.webp" },
    { name: "Agro-industry", img: "/image/technicians-hardhats-outdoor-briefing.webp" },
    { name: "Chemical & Petrochemical", img: "/image/pertamina-workers-inspecting-oil-filtration.webp" },
    { name: "F&B (Food & Beverage)", img: "/image/technicians-cleaning-electrical-panel.webp" },
    { name: "Manufacturing", img: "/image/technicians-inspecting-industrial-machine.webp" },
    { name: "Mining", img: "/image/zoomlion-telehandler-moving-generator-night.webp" },
    { name: "Oil & Gas", img: "/image/pertamina-technicians-looking-inside-panel.webp" }
  ];

  const [activeIndex, setActiveIndex] = useState(3);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % industries.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + industries.length) % industries.length);
  };

  const getVisibleItems = () => {
    const items = [];
    for (let i = -3; i <= 3; i++) {
      let index = (activeIndex + i) % industries.length;
      if (index < 0) index += industries.length;
      items.push({ ...industries[index], offset: i });
    }
    return items;
  };

  return (
    <section className="py-12 sm:py-16 lg:py-24 bg-slate-50 relative overflow-hidden px-4 sm:px-6">
      <div className="mx-auto max-w-7xl text-center relative z-10">
        <h2 className="text-center text-3xl sm:text-4xl md:text-5xl font-semibold text-[#3B6C8D] mb-4">
          INDUSTRY CATEGORY
        </h2>
        <p className="max-w-2xl mx-auto text-gray-600 mb-12 sm:mb-16 lg:mb-20 text-sm sm:text-base px-2">
          We have a proven track record of supporting successful projects across various industry sectors.
        </p>
        
        <div className="relative flex items-center justify-center overflow-x-hidden -mx-4 px-4 sm:mx-0 sm:px-0 pb-10 h-80">
          <div className="absolute flex items-center justify-center top-1/2 -translate-y-1/2 w-full max-w-[1000px]">
            {getVisibleItems().map((item, idx) => {
              // Calculate styling based on offset
              let scale = 1;
              let zIndex = 50;
              let opacity = 1;
              let translateX = "0%";
              
              if (item.offset === 0) {
                scale = 1;
                zIndex = 50;
              } else if (Math.abs(item.offset) === 1) {
                scale = 0.8;
                zIndex = 40;
                translateX = item.offset < 0 ? "-70%" : "70%";
              } else if (Math.abs(item.offset) === 2) {
                scale = 0.65;
                zIndex = 30;
                translateX = item.offset < 0 ? "-130%" : "130%";
              } else {
                scale = 0.5;
                zIndex = 20;
                opacity = 0;
                translateX = item.offset < 0 ? "-190%" : "190%";
              }

              return (
                <div 
                  key={`${idx}-${item.name}`}
                  className="absolute transition-all duration-500 ease-in-out cursor-pointer"
                  style={{
                    transform: `translateX(${translateX}) scale(${scale})`,
                    zIndex,
                    opacity,
                  }}
                  onClick={() => {
                    if (item.offset < 0) handlePrev();
                    if (item.offset > 0) handleNext();
                  }}
                >
                  <div className={`relative overflow-hidden rounded-[20px] sm:rounded-[32px] shadow-xl ${item.offset === 0 ? 'w-48 h-48 sm:w-64 sm:h-64 lg:w-72 lg:h-72' : 'w-48 h-48 sm:w-64 sm:h-64 lg:w-72 lg:h-72'}`}>
                    <img alt={item.name} className="w-full h-full object-cover" src={item.img} />
                    {item.offset === 0 && (
                      <div className="absolute inset-x-0 bottom-0 flex items-end justify-center px-4 sm:px-6 pb-4 sm:pb-6 pt-12 bg-gradient-to-t from-[#0B2F6B]/95 via-[#0B2F6B]/70 to-transparent transition-opacity duration-300">
                        <h3 className="text-sm sm:text-lg lg:text-xl font-bold leading-snug text-white text-center tracking-wide">{item.name}</h3>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        
        <div className="mt-8 flex items-center justify-center gap-4 sm:gap-6">
          <button onClick={handlePrev} className="w-12 h-12 flex items-center justify-center rounded-full border-2 border-[#3B6C8D] hover:bg-[#3B6C8D] hover:text-white transition-colors text-[#3B6C8D]">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="flex gap-2">
            {industries.map((_, idx) => (
              <span 
                key={idx}
                className={`h-2.5 rounded-full transition-all duration-300 ${idx === activeIndex ? 'w-8 bg-[#0B2F6B]' : 'w-2.5 bg-gray-300 cursor-pointer hover:bg-gray-400'}`}
                onClick={() => setActiveIndex(idx)}
              ></span>
            ))}
          </div>
          <button onClick={handleNext} className="w-12 h-12 flex items-center justify-center rounded-full border-2 border-[#3B6C8D] hover:bg-[#3B6C8D] hover:text-white transition-colors text-[#3B6C8D]">
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  );
}
