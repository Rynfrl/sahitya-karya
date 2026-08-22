'use client';

import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';

const experienceData = [
  {
    year: 'OIL & GAS',
    projects: [
      {
        title: "Nationwide Electrostatic Lightning Protection System Installation & Maintenance (2-Year Contract)",
        client: "PT. Pertamina Retail"
      },
      {
        title: "Rig MCC Panel Room Retrofit Service & 30kW VSD Inverter Panel Procurement (Rig PDSI #10.2/D700-M)",
        client: "PT. Pertamina Drilling Services Indonesia"
      },
      {
        title: "Preventive Maintenance of Cathodic Protection for Sea Water Pipelines",
        client: "PT. Kilang Pertamina Internasional RU II Dumai"
      },
      {
        title: "Procurement and Installation of a 1000kVA Silent-Type Generator Set at Fuel Terminal Bandung Group",
        client: "PT. Pertamina Patra Niaga"
      },
      {
        title: "VCB Contact Finger Repair & Ethylene Plant Ex-AC Anal Refurbishment",
        client: "PT. Chandra Asri Petrochemical"
      }
    ]
  },
  {
    year: 'POWER & UTILITIES',
    projects: [
      {
        title: "Fabrication of Generator Transformer Flexible Busbars (Unit 4) & 1000kVAR Capacitor Bank Supply",
        client: "PT. PLN Indonesia Power Suralaya"
      },
      {
        title: "EPTR & ESP Transformer Rewinding, Oil Purification, and Soft Starter Replacement (Ash & Coal Handling Units)",
        client: "PT. PLN Indonesia Power Suralaya"
      },
      {
        title: "Transformer Treatment, Bushing Replacement, and 132kW Star Delta Panel Installation",
        client: "PT. Antam Tbk"
      },
      {
        title: "20kV Transformer & Cubicle Comprehensive Maintenance and Plant Capacitor Bank Servicing",
        client: "PT. SCG Readymix Indonesia"
      }
    ]
  },
  {
    year: 'MANUFACTURING',
    projects: [
      {
        title: "Procurement & Installation of Heavy-Duty 4000A and 2500A LVMDP Panels",
        client: "PT. Jembo Cable Company"
      },
      {
        title: "Dismantling, Installation, Maintenance, and Repair of 3000kVA Distribution Transformers",
        client: "PT. Jembo Cable Company"
      },
      {
        title: "Integrated Power Monitoring System Deployment and 300A Active Harmonic Filter Installation",
        client: "PT. Jembo Cable Company"
      },
      {
        title: "Main Distribution Panel Assembly for a 15-Floor Hotel Project in Solo",
        client: "PT. Jayamarta Sentosa"
      }
    ]
  },
  {
    year: 'HEALTHCARE',
    projects: [
      {
        title: "Procurement & Installation of a 500kVA Synchronous Generator, 20kV MV Cubicle, and PLN Power Expansion",
        client: "RS. Harapan Bunda Lampung Tengah"
      },
      {
        title: "Electrical Installation Inspection, Compliance Testing (Riksa Uji), and Lightning Protection Certification (SUKET)",
        client: "RSUD Kota Tangerang"
      },
      {
        title: "Specialized 7.5kVA Anti-Stroom Panels Procurement for Medical Operating Theatres (MOT)",
        client: "PT. Medicare Internasional Indonesia (RSUD Bulungan & RSUD Tarakan)"
      },
      {
        title: "Medical Anti-Stroom Panels Supply for Military & Air Force Hospitals (Subang, Gorontalo, Mamuju)",
        client: "CV. Surya Titanich Mandiri"
      }
    ]
  }
];

export default function ExperiencesPage() {
  const [activeYear, setActiveYear] = useState(experienceData[0].year);

  const activeData = experienceData.find(d => d.year === activeYear) || experienceData[0];

  return (
    <div className="min-h-screen relative bg-slate-50 font-sans text-slate-800">
      <Header />
      <main className="min-h-screen lg:mr-20 flex flex-col">

        <div className="flex-grow">
          {/* Hero Section */}
          <section
            className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-cover bg-center"
            style={{ backgroundImage: 'url("/image/technicians-hardhats-outdoor-briefing.webp")' }}
          >
            <div className="absolute inset-0 bg-[#0B0F19]/85 mix-blend-multiply"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-[#0B2F6B]/60 to-transparent"></div>

            <div className="max-w-7xl mx-auto relative z-10">
              <div className="flex items-center gap-2 text-slate-400 text-sm font-semibold tracking-wide uppercase mb-6">
                <Link href="/" className="hover:text-white transition-colors">Home</Link>
                <span>›</span>
                <span className="text-white">Our Experiences</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight uppercase">
                OUR EXPERIENCES
              </h1>

              {/* Explanatory Paragraph with Bold Brand Name */}
              <p className="text-slate-300 text-base sm:text-lg lg:text-xl max-w-3xl mt-6 leading-relaxed">
                Explore the extensive project execution portfolio of{' '}
                <strong className="font-bold text-[#3B6C8D]">PT. Sahitya Karya Engineering</strong>{' '}
                across major industrial sectors including Oil &amp; Gas, Power &amp; Utilities, Manufacturing, and Healthcare.
              </p>
            </div>
          </section>

          {/* Main Content: Split Layout */}
          <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">

              {/* Left Sidebar: Sector Navigation */}
              <div className="col-span-1 flex flex-col space-y-2 md:border-r border-slate-200 pr-0 md:pr-8">

                <div className="flex flex-row md:flex-col overflow-x-auto md:overflow-visible gap-3 pb-4 md:pb-0 scrollbar-hide">
                  {experienceData.map((data) => (
                    <button
                      key={data.year}
                      onClick={() => setActiveYear(data.year)}
                      className={`text-left px-5 py-3.5 rounded-xl text-base lg:text-lg transition-all duration-300 min-w-[140px] md:min-w-0 ${activeYear === data.year
                        ? 'bg-[#0B2F6B] text-white shadow-md font-bold'
                        : 'text-slate-600 bg-white hover:text-[#0B2F6B] hover:bg-slate-100 border border-slate-200 hover:border-slate-300 font-medium'
                        }`}
                    >
                      {data.year}
                    </button>
                  ))}
                </div>
              </div>

              {/* Right Content Area: Projects List */}
              <div className="col-span-1 md:col-span-3 space-y-6">
                <h2 className="text-2xl md:text-3xl font-bold text-[#0B2F6B] tracking-tight mb-8">
                  {activeYear} EXPERIENCES
                </h2>

                <div className="space-y-4">
                  {activeData.projects.map((project, idx) => (
                    <div
                      key={idx}
                      className="bg-white border border-slate-200 p-6 md:p-8 rounded-2xl hover:border-[#3B6C8D] hover:shadow-lg transition-all duration-300 flex flex-col justify-center group"
                    >
                      <h3 className="text-base md:text-lg font-bold text-[#0B2F6B] group-hover:text-[#3B6C8D] transition-colors">{project.title}</h3>
                      <p className="text-sm md:text-base text-slate-600 mt-2 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#3B6C8D] shrink-0"></span>
                        {project.client}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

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
