'use client';

import React from 'react';
import { ShieldCheck, Cpu, Wrench, FileCheck2, Calculator, Users, Award } from 'lucide-react';

export default function OrgStructure() {
  const divisions = [
    {
      title: "EPC & Project Division",
      lead: "Engineering & Procurement Manager",
      icon: <Cpu className="w-6 h-6" />,
      roles: ["Panel Design Engineer", "2D/3D Drafter", "Project Manager", "Site Engineer"]
    },
    {
      title: "M&E Maintenance Division",
      lead: "Maintenance Operations Manager",
      icon: <Wrench className="w-6 h-6" />,
      roles: ["High Voltage Specialist", "GenSet & Transformer Tech", "Field Service Team"]
    },
    {
      title: "HSSE & Quality Control",
      lead: "HSSE & QA/QC Manager",
      icon: <ShieldCheck className="w-6 h-6" />,
      roles: ["K3 Electrical Officer", "Quality Inspector", "Safety Supervisor"]
    },
    {
      title: "Finance & Administration",
      lead: "Finance & Commercial Manager",
      icon: <Calculator className="w-6 h-6" />,
      roles: ["Procurement & Logistics", "Accounting & Tax", "HR & Legal Compliance"]
    }
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-24 px-4 sm:px-6 bg-white relative overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-[#3B6C8D] text-sm font-bold tracking-widest uppercase mb-3">
            GOVERNANCE & LEADERSHIP
          </h2>
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#0B2F6B]">
            ORGANIZATION STRUCTURE
          </h3>
          <p className="mt-4 max-w-3xl mx-auto text-gray-600 text-sm sm:text-base md:text-lg leading-relaxed">
            Our organizational framework is structured to ensure operational excellence, strict HSSE compliance, and agile execution across all engineering and maintenance projects.
          </p>
        </div>

        {/* Tree Container */}
        <div className="flex flex-col items-center">
          
          {/* Top Level: Board of Commissioners */}
          <div className="bg-gradient-to-r from-[#0B2F6B] to-[#1A4F9C] text-white p-6 rounded-2xl shadow-lg w-full max-w-md text-center relative group hover:scale-[1.02] transition-transform">
            <div className="inline-flex items-center justify-center p-3 bg-white/10 rounded-full mb-3">
              <Award className="w-6 h-6 text-amber-300" />
            </div>
            <h4 className="text-lg font-bold uppercase tracking-wide">Board of Commissioners</h4>
            <p className="text-xs text-blue-200 mt-1">Strategic Oversight & Corporate Governance</p>
          </div>

          {/* Connector Line 1 */}
          <div className="w-0.5 h-8 bg-blue-300"></div>

          {/* Second Level: President Director / Board of Directors */}
          <div className="bg-white border-2 border-[#0B2F6B] text-[#0B2F6B] p-6 rounded-2xl shadow-md w-full max-w-md text-center relative group hover:scale-[1.02] transition-transform">
            <div className="inline-flex items-center justify-center p-3 bg-blue-50 rounded-full mb-2">
              <Users className="w-6 h-6 text-[#0B2F6B]" />
            </div>
            <h4 className="text-lg font-bold uppercase tracking-wide">Board of Directors</h4>
            <p className="text-xs text-slate-500 mt-1">Executive Leadership & Strategic Direction</p>
          </div>

          {/* Connector Line 2 */}
          <div className="w-0.5 h-10 bg-blue-300"></div>

          {/* Horizontal Branch Line for Divisions */}
          <div className="hidden lg:block w-[80%] h-0.5 bg-blue-300 mb-8 relative">
            <div className="absolute top-0 left-0 w-0.5 h-6 bg-blue-300"></div>
            <div className="absolute top-0 left-1/3 w-0.5 h-6 bg-blue-300"></div>
            <div className="absolute top-0 left-2/3 w-0.5 h-6 bg-blue-300"></div>
            <div className="absolute top-0 right-0 w-0.5 h-6 bg-blue-300"></div>
          </div>

          {/* Third Level: Divisions Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full mt-4 lg:mt-0">
            {divisions.map((div, index) => (
              <div 
                key={index} 
                className="bg-slate-50 border border-slate-200 hover:border-[#3B6C8D] rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2.5 bg-white rounded-xl shadow-sm border border-slate-100 text-[#3B6C8D] group-hover:bg-[#3B6C8D] group-hover:text-white transition-colors">
                      {div.icon}
                    </div>
                    <h5 className="font-bold text-[#0B2F6B] text-base leading-snug">{div.title}</h5>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-slate-100 mb-4">
                    <p className="text-xs font-semibold text-[#3B6C8D] uppercase tracking-wider">Division Lead</p>
                    <p className="text-sm font-bold text-slate-800 mt-0.5">{div.lead}</p>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Core Teams</p>
                  <ul className="space-y-1.5 text-xs text-slate-600 font-medium">
                    {div.roles.map((role, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#3B6C8D]"></span>
                        {role}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
