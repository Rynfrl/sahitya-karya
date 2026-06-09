import React from 'react';

export default function Partners() {
  const clients = [
    { name: "PT. Pertamina", desc: "(Retail, Patra Niaga, PDSI, KPI RU II)", logo: "/image/pertamina-retail.png" },
    { name: "PT. PLN Indonesia Power", desc: "Suralaya", logo: "/image/pln-indonesia-power-services" },
    { name: "PT. Antam Tbk", desc: "Mining & Metals", logo: "/image/antam.svg" },
    { name: "PT. Chandra Asri", desc: "Petrochemical", logo: "/image/candra-asri.webp" },
    { name: "PT. SCG Readymix", desc: "Indonesia", logo: "/image/jayamix-scg.png" },
    { name: "PT. Jembo Cable Company", desc: "Manufacturing", logo: "/image/jembo-cable-company" },
    { name: "Hospitals Sector", desc: "RSUD Tangerang, RS. Harapan Bunda, RSUD Demang Sepulau Raya", logo: "/image/rumah-sakit-umum-daerah-kota-tangerang" }
  ];

  return (
    <section className="bg-white py-12 sm:py-16 lg:py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-center text-3xl sm:text-4xl md:text-5xl font-semibold text-[#3B6C8D] mb-4 sm:mb-6">
            OUR CLIENTS
          </h2>
          <p className="mt-4 max-w-3xl mx-auto text-gray-700 text-base sm:text-lg leading-relaxed px-2">
            Trusted by dozens of national and multinational clients to handle various EPC infrastructure and maintenance challenges:
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {clients.map((client, index) => (
            <div 
              key={index} 
              className="bg-slate-50 border border-slate-100 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group flex flex-col items-center text-center"
            >
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-white shadow-sm border border-slate-100 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform overflow-hidden p-3">
                <img src={client.logo} alt={client.name} className="w-full h-full object-contain mix-blend-multiply" />
              </div>
              <h3 className="text-lg font-bold text-[#0B2F6B] mb-2">{client.name}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{client.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
