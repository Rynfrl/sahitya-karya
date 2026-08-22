'use client';

import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';

const certifications = [
  { title: "DETROIT DIESEL", image: "/image/skill-certifications/detroit-diesel-generator.webp" },
  { title: "FOTON", image: "/image/skill-certifications/foton-generator.webp" },
  { title: "ISUZU", image: "/image/skill-certifications/isuzu-generator.webp" },
  { title: "JOHN DEERE", image: "/image/skill-certifications/john-deere-generator.webp" },
  { title: "LISTER PETTER", image: "/image/skill-certifications/lister-petter-generator.webp" },
  { title: "MTU", image: "/image/skill-certifications/mtu-generator.webp" },
  { title: "RICARDO", image: "/image/skill-certifications/ricardo-generator.webp" },
  { title: "SCANIA", image: "/image/skill-certifications/scania-generator.webp" },
  { title: "VOLVO PENTA", image: "/image/skill-certifications/volvo-penta-generator.webp" },
  { title: "YANMAR", image: "/image/skill-certifications/yanmar-generator.webp" },
];

export default function SkillCertificationsPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="min-h-screen relative bg-slate-50 font-sans text-slate-800">
      <Header />
      <main className="min-h-screen lg:mr-20 flex flex-col">
        
        <div className="flex-grow">
          {/* Hero Section */}
          <section className="bg-[#0B0F19] pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#0B2F6B]/20 to-transparent"></div>
            
            <div className="max-w-7xl mx-auto relative z-10">
              <div className="flex items-center gap-2 text-slate-400 text-sm font-semibold tracking-wide uppercase mb-6">
                <Link href="/" className="hover:text-white transition-colors">Home</Link>
                <span>›</span>
                <span className="text-white">Skill Certifications</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight uppercase">
                SKILL CERTIFICATIONS
              </h1>
              
              <p className="text-slate-300 text-lg sm:text-xl max-w-3xl mt-6 leading-relaxed">
                PT. Sahitya Karya Engineering's technical team holds authorized skill certifications from world-leading engine and generator set manufacturers, ensuring top-tier service, installation, and maintenance quality.
              </p>
            </div>
          </section>

          {/* Certifications Grid */}
          <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
            
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-[#0B2F6B] tracking-tight mb-8 text-center md:text-left border-b border-slate-200 pb-4">
                AUTHORIZED EXPERTISE
              </h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
                {certifications.map((doc, idx) => (
                  <div 
                    key={idx} 
                    className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer"
                    onClick={() => setSelectedImage(doc.image)}
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100 relative p-4 flex items-center justify-center">
                      <img 
                        src={doc.image} 
                        alt={doc.title} 
                        className="max-w-full max-h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500" 
                      />
                    </div>
                    <div className="p-4 border-t border-slate-50">
                      <h3 className="text-sm font-bold text-[#0B2F6B] text-center tracking-wide">{doc.title}</h3>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </section>
        </div>

        <div className="mt-auto">
          <Footer />
        </div>
      </main>

      {/* Image Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4" onClick={() => setSelectedImage(null)}>
          <button 
            className="absolute top-4 right-4 sm:top-8 sm:right-8 text-white hover:text-slate-300 transition-colors bg-black/50 rounded-full w-10 h-10 flex items-center justify-center text-xl font-bold"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedImage(null);
            }}
          >
            ×
          </button>
          <img 
            src={selectedImage} 
            alt="Expanded Certification" 
            className="max-w-full max-h-full object-contain shadow-2xl rounded-lg" 
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
