'use client';

import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { CheckCircle2, ChevronRight, ArrowRight, Cpu, Wrench, ShieldCheck, Zap } from 'lucide-react';
import Link from 'next/link';

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState<'PROJECT' | 'MAINTENANCE'>('PROJECT');

  return (
    <div className="min-h-screen relative bg-slate-50 font-sans">
      <Header />
      <main className="min-h-screen lg:mr-20">

        {/* 1. Hero Section (Dark Theme with Image) */}
        <section
          className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-cover bg-center"
          style={{ backgroundImage: 'url("/image/row-of-electrical-control-panels.webp")' }}
        >
          <div className="absolute inset-0 bg-[#0B0F19]/85 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-[#0B2F6B]/60 to-transparent"></div>

          <div className="max-w-7xl mx-auto relative z-10">
            <div className="flex items-center gap-2 text-slate-400 text-sm font-semibold tracking-wide uppercase mb-6">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <span>›</span>
              <span className="text-white">Our Services</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mt-4 uppercase">
              OUR SERVICES
            </h1>

            {/* Explanatory Paragraph with Bold Brand Name */}
            <p className="text-slate-300 text-base sm:text-lg lg:text-xl max-w-3xl mt-6 leading-relaxed">
              <strong className="font-bold text-[#3B6C8D]">PT. Sahitya Karya Engineering</strong>{' '}
              delivers high-tier, integrated solutions across major industrial sectors including Petrochemical, Energy, Mining, and Healthcare. We specialize in advanced EPC, custom electrical panel engineering, proactive lifecycle maintenance, and rigorous technical consultancies designed to keep your infrastructure reliable, cost-efficient, and fully optimized.
            </p>
          </div>
        </section>

        {/* 2. Services Grid Section (Light Theme with Pure Icon Badges) */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-[#3B6C8D] text-sm font-bold tracking-widest uppercase mb-10">CORE SERVICES</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

              {/* Card 1 */}
              <div className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl border border-slate-200 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                <div>
                  {/* Pure Logo Icon Badge (No Text) */}
                  <div className="w-14 h-14 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center mb-6 text-[#0B2F6B]">
                    <Cpu className="w-7 h-7 text-[#0B2F6B]" />
                  </div>
                  <h3 className="text-xl text-[#0B2F6B] font-bold mb-6">Panel Maker & Assembly</h3>
                  <ul className="space-y-3">
                    {[
                      "LV & MV Power Distribution Panels (LVMDP & MVMDP)",
                      "Automatic Transfer Switch (ATS) & Synchrone Genset Panels",
                      "Heavy-Duty Capacitor Banks & Active Harmonic Filters",
                      "Motor Control Centers (MCC), Star Delta & DOL Starters",
                      "Specialized Medical Anti-Stroom Panels for Healthcare",
                      "Integrated Protection, Control & Power Monitoring Systems"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-slate-600 text-sm sm:text-base">
                        <CheckCircle2 className="w-5 h-5 text-[#3B6C8D] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Card 2 */}
              <div className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl border border-slate-200 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                <div>
                  {/* Pure Logo Icon Badge (No Text) */}
                  <div className="w-14 h-14 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center mb-6 text-[#0B2F6B]">
                    <Zap className="w-7 h-7 text-[#0B2F6B]" />
                  </div>
                  <h3 className="text-xl text-[#0B2F6B] font-bold mb-6">Installation & Engineering</h3>
                  <ul className="space-y-3">
                    {[
                      "Power Transformer Installation & Site Commissioning",
                      "High-Voltage MV Cubicle Installation & 20kV Termination",
                      "Electrostatic Lightning Protection System Deployments",
                      "Grounding System Layouts & Resistance Testing",
                      "Overhead & Embedded Industrial Cable Pulling & Routing",
                      "Generator Set System Integration & Synchronization (PLN)"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-slate-600 text-sm sm:text-base">
                        <CheckCircle2 className="w-5 h-5 text-[#3B6C8D] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Card 3 */}
              <div className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl border border-slate-200 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                <div>
                  {/* Pure Logo Icon Badge (No Text) */}
                  <div className="w-14 h-14 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center mb-6 text-[#0B2F6B]">
                    <Wrench className="w-7 h-7 text-[#0B2F6B]" />
                  </div>
                  <h3 className="text-xl text-[#0B2F6B] font-bold mb-6">Maintenance & Supply</h3>
                  <ul className="space-y-3">
                    {[
                      "Predictive Inspections (Infrared Thermography & DGA Testing)",
                      "Transformer Oil Purification, BDV Testing & Assessment",
                      "Panel Rewiring, Retrofitting & Component Upgrades",
                      "AC/DC Motor, Transformer & ESP Transformer Rewinding",
                      "Comprehensive Generator Set Overhauls for All Capacities",
                      "Procurement of Certified Premium Electrical Parts & Components"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-slate-600 text-sm sm:text-base">
                        <CheckCircle2 className="w-5 h-5 text-[#3B6C8D] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

            </div>

            {/* 3. Large Banner Card */}
            <div className="mt-16 bg-[#0B2F6B] rounded-3xl p-10 sm:p-14 shadow-lg hover:shadow-2xl transition-all duration-300 relative overflow-hidden group">
              <div className="absolute -right-20 -top-20 w-64 h-64 bg-[#3B6C8D] rounded-full opacity-20 blur-3xl group-hover:opacity-40 transition-opacity duration-500"></div>

              <h3 className="text-3xl sm:text-4xl font-bold text-white mb-10 relative z-10">Comprehensive EPC Solutions</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
                <ul className="space-y-4">
                  {[
                    "Uncompromising Compliance with HSSE Standards",
                    "Smart Control, Monitoring & Energy Saving Programs",
                    "Detailed 2D/3D Design Drawing & Engineering Modelling"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-200 text-base sm:text-lg">
                      <CheckCircle2 className="w-6 h-6 text-[#4F8EB8] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <ul className="space-y-4">
                  {[
                    "Highly Certified Engineering & Electrical K3 Specialists",
                    "Official SLO & SUKET Regulatory Certification Management",
                    "Proven Execution Track Record with Industry Leaders"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-200 text-base sm:text-lg">
                      <CheckCircle2 className="w-6 h-6 text-[#4F8EB8] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </section>

        {/* 4. Services Category Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 border-t border-slate-200">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">

            <div className="lg:col-span-4">
              <h2 className="text-[#3B6C8D] text-sm font-bold tracking-widest uppercase mb-8">Services Category</h2>
              <div className="flex flex-row lg:flex-col gap-3 overflow-x-auto pb-4 lg:pb-0">
                <button
                  onClick={() => setActiveCategory('PROJECT')}
                  className={`px-6 py-4 text-left font-bold text-sm sm:text-base rounded-xl whitespace-nowrap transition-all ${activeCategory === 'PROJECT' ? 'bg-[#0B2F6B] text-white shadow-md' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'}`}
                >
                  PROJECT BASED
                </button>
                <button
                  onClick={() => setActiveCategory('MAINTENANCE')}
                  className={`px-6 py-4 text-left font-bold text-sm sm:text-base rounded-xl whitespace-nowrap transition-all ${activeCategory === 'MAINTENANCE' ? 'bg-[#0B2F6B] text-white shadow-md' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'}`}
                >
                  MAINTENANCE CONTRACTS
                </button>
              </div>
            </div>

            <div className="lg:col-span-8 bg-white rounded-3xl p-10 sm:p-14 shadow-sm border border-slate-200 flex items-center min-h-[300px]">
              <div>
                <h3 className="text-3xl sm:text-4xl font-bold text-[#0B2F6B] mb-6">
                  {activeCategory === 'PROJECT' ? 'PROJECT BASED' : 'MAINTENANCE CONTRACTS'}
                </h3>
                <p className="text-slate-600 text-lg leading-relaxed max-w-2xl">
                  {activeCategory === 'PROJECT'
                    ? "Tailored, execution-driven assignments managed from short to long-term timelines. This structures custom engineering operations from initial 2D/3D modeling and specialized panel assembly to asset deployment, site termination, and final integrated testing."
                    : "Strategic risk-mitigation programs built around routine predictive testing, technical inspections, oil diagnostics, and immediate troubleshooting. This model guarantees system longevity, sustains peak load efficiency, and mitigates unexpected down-time costs."}
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* 5. Our Specialities Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white border-t border-slate-200">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-[#3B6C8D] text-sm font-bold tracking-widest uppercase mb-10">Our Specialities</h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

              {/* Featured Card */}
              <div className="bg-[#0B0F19] rounded-3xl p-10 sm:p-12 shadow-lg relative overflow-hidden group">
                <div className="absolute inset-0 bg-[url('/image/technician-working-on-schneider-panel.webp')] opacity-20 bg-cover bg-center mix-blend-overlay group-hover:opacity-30 transition-opacity duration-700"></div>
                <div className="relative z-10 flex flex-col h-full justify-center">
                  <h3 className="text-3xl font-bold text-white mb-6">ELECTRICAL PANEL SPECIALISTS</h3>
                  <p className="text-slate-300 text-base leading-relaxed mb-10 max-w-md">
                    With deep domain technical knowledge and an unwavering commitment to a 'Zero Accident' policy, we design robust distribution configurations. Backed by strong alliances with world-class component giants like Schneider Electric, ABB, and Mitsubishi Electric, we tailor complex architectures to manage your facility's power quality seamlessly.
                  </p>
                  <Link href="/contact" className="inline-flex items-center gap-2 text-white font-bold hover:text-[#3B6C8D] transition-colors mt-auto w-max">
                    Discuss Your Project <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>

              {/* Links Stack */}
              <div className="flex flex-col gap-4">
                {[
                  { text: "PROJECT EXPERIENCE", link: "/experiences" },
                  { text: "QUALITY COMPONENTS", link: "/products" },
                  { text: "CERTIFIED TECHNICIANS", link: "/legal-documents" },
                  { text: "SAFETY & RELIABILITY", link: "/contact" }
                ].map((item, i) => (
                  <Link href={item.link} key={i} className="group bg-slate-50 border border-slate-200 hover:border-[#3B6C8D] rounded-2xl p-6 flex items-center justify-between transition-all duration-300 hover:shadow-md hover:bg-white">
                    <span className="font-bold text-slate-800 group-hover:text-[#3B6C8D] transition-colors">{item.text}</span>
                    <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-[#3B6C8D] group-hover:translate-x-1 transition-all" />
                  </Link>
                ))}
              </div>

            </div>
          </div>
        </section>

        <Footer />
      </main>
    </div>
  );
}
