import React from 'react';
import { ShieldCheck, Award } from 'lucide-react';

export default function Experiences() {
  const brands = [
    { name: "ABB", src: "/image/schneider-electric-logo.webp" },
    { name: "Schneider Electric", src: "/image/siemens-logo.webp" },
    { name: "Mitsubishi Electric", src: "/image/mitsubishi-electric-alt-logo.webp" },
    { name: "Cummins", src: "/image/emerson-logo.webp" },
    { name: "Philips", src: "/image/philips-logo.webp" },
    { name: "Kabel Metal Indonesia", src: "/image/endress-hauser-logo.webp" },
  ];

  return (
    <section className="bg-slate-50 py-12 sm:py-16 lg:py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center text-3xl sm:text-4xl md:text-5xl font-semibold text-[#3B6C8D] mb-12 sm:mb-16 lg:mb-20">
          KEY EXPERIENCES & BRAND SUPPORT
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
          {/* Zero Accident */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-sm border border-slate-100 flex flex-col hover:shadow-md transition-shadow">
            <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center mb-6">
              <ShieldCheck className="w-8 h-8 text-[#3B6C8D]" />
            </div>
            <h3 className="text-[#0B2F6B] text-2xl font-bold leading-snug mb-4">
              Standard Zero Accident
            </h3>
            <p className="text-gray-700 leading-relaxed text-lg">
              Our field team is equipped with certified Occupational Health and Safety (K3) expertise and strictly adheres to high-standard operating procedures at every project site to achieve Zero Accidents.
            </p>
          </div>

          {/* Brand Support */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-sm border border-slate-100 flex flex-col hover:shadow-md transition-shadow">
            <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center mb-6">
              <Award className="w-8 h-8 text-[#3B6C8D]" />
            </div>
            <h3 className="text-[#0B2F6B] text-2xl font-bold leading-snug mb-4">
              Supported by World-Class Brands
            </h3>
            <p className="text-gray-700 leading-relaxed text-lg mb-8">
              We only supply the highest quality components supported by leading electrical principals such as ABB, Schneider Electric, Mitsubishi Electric, Cummins, Philips, Kabel Metal Indonesia and more.
            </p>

            <div className="grid grid-cols-3 sm:grid-cols-3 gap-4 mt-auto">
              {brands.map((brand, idx) => (
                <div key={idx} className="bg-slate-50 rounded-xl h-16 p-2 flex items-center justify-center border border-slate-100 grayscale hover:grayscale-0 transition-all cursor-pointer" title={brand.name}>
                  <img src={brand.src} alt={brand.name} className="max-w-full max-h-full object-contain mix-blend-multiply" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
