'use client';

import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';

const companyLegalCategories = [
  {
    title: "Articles of Incorporation",
    documents: [
      { title: "Articles of Incorporation of a Limited Liability Company", image: "/image/legal-documents/akta-pendirian.webp" },
    ]
  },
  {
    title: "Taxpayer Identification Number (NPWP)",
    documents: [
      { title: "Taxpayer Identification Number 1", image: "/image/legal-documents/npwp-1.webp" },
      { title: "Taxpayer Identification Number 2", image: "/image/legal-documents/npwp-2.webp" },
    ]
  },
  {
    title: "Official Ministry Approval",
    documents: [
      { title: "Approval of the Incorporation 1", image: "/image/legal-documents/pengesahan-pendirian-1.webp" },
      { title: "Approval of the Incorporation 2", image: "/image/legal-documents/pengesahan-pendirian-2.webp" },
    ]
  },
  {
    title: "Risk-Based Business Licensing (NIB)",
    documents: [
      { title: "Risk-Based Business Licensing 1", image: "/image/legal-documents/perizinan-berusaha-berbasis-risiko-1.webp" },
      { title: "Risk-Based Business Licensing 2", image: "/image/legal-documents/perizinan-berusaha-berbasis-risiko-2.webp" },
      { title: "Risk-Based Business Licensing 3", image: "/image/legal-documents/perizinan-berusaha-berbasis-risiko-3.webp" },
      { title: "Risk-Based Business Licensing 4", image: "/image/legal-documents/perizinan-berusaha-berbasis-risiko-4.webp" },
    ]
  }
];

const certificationDocuments = [
  { title: "DETROIT DIESEL AUTHORIZED CERTIFICATION", image: "/image/skill-certifications/detroit-diesel-generator.webp" },
  { title: "FOTON ENGINE CERTIFICATION", image: "/image/skill-certifications/foton-generator.webp" },
  { title: "ISUZU HEAVY EQUIPMENT CERTIFICATION", image: "/image/skill-certifications/isuzu-generator.webp" },
  { title: "JOHN DEERE POWER SYSTEMS", image: "/image/skill-certifications/john-deere-generator.webp" },
  { title: "LISTER PETTER INDUSTRIAL CERTIFICATE", image: "/image/skill-certifications/lister-petter-generator.webp" },
  { title: "MTU FRIEDRICHSHAFEN DIESEL CERTIFICATE", image: "/image/skill-certifications/mtu-generator.webp" },
  { title: "RICARDO ENGINE TECHNICAL CERTIFICATE", image: "/image/skill-certifications/ricardo-generator.webp" },
  { title: "SCANIA HEAVY POWER CERTIFICATION", image: "/image/skill-certifications/scania-generator.webp" },
  { title: "VOLVO PENTA INDUSTRIAL POWER", image: "/image/skill-certifications/volvo-penta-generator.webp" },
  { title: "YANMAR DIESEL ENGINE AUTHORIZATION", image: "/image/skill-certifications/yanmar-generator.webp" },
];

export default function LegalDocumentsPage() {
  const [activeTab, setActiveTab] = useState<'COMPANY_LEGAL' | 'CERTIFICATION'>('COMPANY_LEGAL');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="min-h-screen relative bg-slate-50 font-sans text-slate-800">
      <Header />
      <main className="min-h-screen lg:mr-20 flex flex-col">

        <div className="flex-grow">
          {/* Hero Section */}
          <section className="bg-[#0B0F19] pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-cover bg-center" style={{ backgroundImage: 'url("/image/technicians-hardhats-outdoor-briefing.webp")' }}>
            <div className="absolute inset-0 bg-[#0B0F19]/80 mix-blend-multiply"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-transparent"></div>

            <div className="max-w-7xl mx-auto relative z-10">
              <div className="inline-block bg-slate-900/60 backdrop-blur-sm rounded-full px-4 py-1.5 mb-6">
                <div className="flex items-center gap-2 text-sm font-semibold tracking-wide text-slate-300">
                  <Link href="/" className="hover:text-white transition-colors">Home</Link>
                  <span className="text-slate-500">›</span>
                  <span className="text-white">Legal Documents</span>
                </div>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight uppercase">
                LEGAL DOCUMENTS
              </h1>

              {/* Explanatory Paragraph with Bold Brand Name */}
              <div className="mt-6 backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6 md:p-8 max-w-3xl shadow-2xl">
                <p className="text-base sm:text-lg text-white/90 leading-relaxed">
                  <strong className="font-bold text-[#3B6C8D]">PT. Sahitya Karya Engineering</strong> operates with full regulatory compliance and holds official corporate legality, government licenses, and technical skill certifications from world-renowned engine manufacturers to ensure highest service standards.
                </p>
              </div>

              {/* Category Tabs */}
              <div className="flex flex-wrap gap-4 mt-10">
                <button
                  onClick={() => setActiveTab('COMPANY_LEGAL')}
                  className={`px-8 py-3.5 rounded-full font-bold text-sm sm:text-base transition-all duration-300 shadow-md ${
                    activeTab === 'COMPANY_LEGAL'
                      ? 'bg-[#3B6C8D] text-white ring-2 ring-white/20'
                      : 'bg-white/10 text-slate-300 hover:bg-white/20 hover:text-white backdrop-blur-sm'
                  }`}
                >
                  Company Legal
                </button>
                <button
                  onClick={() => setActiveTab('CERTIFICATION')}
                  className={`px-8 py-3.5 rounded-full font-bold text-sm sm:text-base transition-all duration-300 shadow-md ${
                    activeTab === 'CERTIFICATION'
                      ? 'bg-[#3B6C8D] text-white ring-2 ring-white/20'
                      : 'bg-white/10 text-slate-300 hover:bg-white/20 hover:text-white backdrop-blur-sm'
                  }`}
                >
                  Certification
                </button>
              </div>
            </div>
          </section>

          {/* Documents Content Grid */}
          <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">

            {activeTab === 'COMPANY_LEGAL' ? (
              <div className="space-y-16">
                {companyLegalCategories.map((category, catIdx) => (
                  <div key={catIdx}>
                    <h2 className="text-xl md:text-2xl font-bold text-[#0B2F6B] tracking-tight mb-8 text-center md:text-left border-b border-slate-200 pb-4">
                      {category.title.toUpperCase()}
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
                      {category.documents.map((doc, idx) => (
                        <div
                          key={idx}
                          className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group cursor-pointer"
                          onClick={() => setSelectedImage(doc.image)}
                        >
                          <div className="aspect-[3/4] w-full overflow-hidden bg-slate-100 relative p-4 flex items-center justify-center">
                            <img
                              src={doc.image}
                              alt={doc.title}
                              className="max-w-full max-h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
                            />
                          </div>
                          <div className="p-4 border-t border-slate-100">
                            <h3 className="text-xs sm:text-sm font-bold text-[#0B2F6B] text-center tracking-wide">{doc.title}</h3>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div>
                <div className="mb-10 text-center md:text-left border-b border-slate-200 pb-4">
                  <h2 className="text-xl md:text-2xl font-bold text-[#0B2F6B] tracking-tight">
                    AUTHORIZED TECHNICAL SKILL CERTIFICATIONS
                  </h2>
                  <p className="text-slate-600 text-sm mt-2">
                    Official certifications authorizing <strong className="font-bold text-[#3B6C8D]">PT. Sahitya Karya Engineering</strong> technicians to inspect, maintain, and overhaul global power generation equipment.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
                  {certificationDocuments.map((doc, idx) => (
                    <div
                      key={idx}
                      className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group cursor-pointer"
                      onClick={() => setSelectedImage(doc.image)}
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100 relative p-4 flex items-center justify-center">
                        <img
                          src={doc.image}
                          alt={doc.title}
                          className="max-w-full max-h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-4 border-t border-slate-100">
                        <h3 className="text-xs sm:text-sm font-bold text-[#0B2F6B] text-center tracking-wide">{doc.title}</h3>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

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
