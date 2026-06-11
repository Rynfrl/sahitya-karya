'use client';

import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';

const documentCategories = [
  {
    title: "Articles of Incorporation of a Limited Liability Company",
    documents: [
      { title: "Articles of Incorporation of a Limited Liability Company", image: "/image/legal-documents/akta-pendirian.jpg" },
    ]
  },
  {
    title: "Taxpayer Identification Number",
    documents: [
      { title: "Taxpayer Identification Number 1", image: "/image/legal-documents/npwp-1.jpg" },
      { title: "Taxpayer Identification Number 2", image: "/image/legal-documents/npwp-2.png" },
    ]
  },
  {
    title: "Approval of the Incorporation of a Limited Liability Company",
    documents: [
      { title: "Approval of the Incorporation of a Limited Liability Company 1", image: "/image/legal-documents/pengesahan-pendirian-1.jpg" },
      { title: "Approval of the Incorporation of a Limited Liability Company 2", image: "/image/legal-documents/pengesahan-pendirian-2.jpg" },
    ]
  },
  {
    title: "Risk-Based Business Licensing",
    documents: [
      { title: "Risk-Based Business Licensing 1", image: "/image/legal-documents/perizinan-berusaha-berbasis-risiko-1.jpg" },
      { title: "Risk-Based Business Licensing 2", image: "/image/legal-documents/perizinan-berusaha-berbasis-risiko-2.jpg" },
      { title: "Risk-Based Business Licensing 3", image: "/image/legal-documents/perizinan-berusaha-berbasis-risiko-3.jpg" },
      { title: "Risk-Based Business Licensing 4", image: "/image/legal-documents/perizinan-berusaha-berbasis-risiko-4.jpg" },
    ]
  }
];

export default function LegalDocumentsPage() {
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
          <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">

            {documentCategories.map((category, catIdx) => (
              <div key={catIdx}>
                <h2 className="text-2xl md:text-3xl font-bold text-[#0B2F6B] tracking-tight mb-8 text-center md:text-left border-b border-slate-200 pb-4">
                  {category.title.toUpperCase()}
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
                  {category.documents.map((doc, idx) => (
                    <div
                      key={idx}
                      className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer"
                      onClick={() => setSelectedImage(doc.image)}
                    >
                      <div className="aspect-[3/4] w-full overflow-hidden bg-slate-100 relative p-4 flex items-center justify-center">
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
            ))}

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
            alt="Expanded Document"
            className="max-w-full max-h-full object-contain shadow-2xl rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
