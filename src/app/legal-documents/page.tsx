import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';

const documents = [
  { title: "CUMMINS", image: "/image/legal-documents/cummins-generator.jpg" },
  { title: "DOOSAN", image: "/image/legal-documents/doosan-generator.jpg" },
  { title: "FAWDE", image: "/image/legal-documents/fawde-logo.png" },
  { title: "KUBOTA", image: "/image/legal-documents/kubota-generator.jpg" },
  { title: "LEROY SOMER", image: "/image/legal-documents/leroy-somer-alternator.jpg" },
  { title: "LOVOL", image: "/image/legal-documents/lovol-generator.jpg" },
  { title: "MITSUBISHI", image: "/image/legal-documents/mitsubishi-generator.jpg" },
  { title: "PERKINS", image: "/image/legal-documents/perkins-generator.jpg" },
  { title: "STAMFORD", image: "/image/legal-documents/stamford-alternator.jpg" },
];

export default function LegalDocumentsPage() {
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
                <span className="text-white">Legal Documents</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight uppercase">
                LEGAL DOCUMENTS
              </h1>
              
              <p className="text-slate-300 text-lg sm:text-xl max-w-3xl mt-6 leading-relaxed">
                PT. Sahitya Karya Engineering operates with full regulatory compliance and holds official certifications and authorizations for the premium brands we supply and integrate.
              </p>
            </div>
          </section>

          {/* Documents Grid */}
          <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-[#0B2F6B] tracking-tight mb-12 text-center md:text-left">
              OUR CERTIFICATIONS & AUTHORIZATIONS
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
              {documents.map((doc, idx) => (
                <div 
                  key={idx} 
                  className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100 relative p-4 flex items-center justify-center">
                    <img 
                      src={doc.image} 
                      alt={doc.title} 
                      className="max-w-full max-h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500" 
                    />
                  </div>
                  <div className="p-6 border-t border-slate-50">
                    <h3 className="text-lg font-bold text-[#0B2F6B] text-center tracking-wide">{doc.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="mt-auto">
          <Footer />
        </div>
      </main>
    </div>
  );
}
