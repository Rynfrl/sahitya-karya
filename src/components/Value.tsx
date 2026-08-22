import React from 'react';

export default function Value() {
  return (
    <section className="relative z-10 py-12 lg:py-20 px-4 sm:px-6 bg-slate-50">
      <div className="mx-auto max-w-6xl grid grid-cols-1 gap-8 lg:gap-12 lg:grid-cols-2">
        <div className="lg:col-span-2">
          <h2 className="mb-4 sm:mb-8 text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-semibold text-center text-[#3B6C8D]">
            OUR VALUE
          </h2>
        </div>

        {/* Vision */}
        <div className="flex h-full flex-col bg-white rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow border border-slate-100">
          <img
            alt="Our Vision"
            className="mb-6 sm:mb-8 h-48 sm:h-56 md:h-64 w-full rounded-2xl object-cover shadow-sm"
            src="/image/high-voltage-transformer-restricted-area.webp"
          />
          <h3 className="mb-3 sm:mb-4 text-2xl md:text-3xl font-semibold text-[#0B2F6B]">
            Our Vision
          </h3>
          <p className="text-base sm:text-lg leading-relaxed text-gray-700 italic border-l-4 border-[#3B6C8D] pl-4">
            &quot;To Become a Credibly Reputable EPC, Maintenance &amp; Engineering Company Provide Complete Solution for Customer Needs, Oriented Toward Customer Satisfaction and Mutual Success.&quot;
          </p>
        </div>

        {/* Mission */}
        <div className="flex h-full flex-col bg-white rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow border border-slate-100">
          <img
            alt="Our Mission"
            className="mb-6 sm:mb-8 h-48 sm:h-56 md:h-64 w-full rounded-2xl object-cover shadow-sm"
            src="/image/indoor-tan-electrical-panels.webp"
          />
          <h3 className="mb-3 sm:mb-4 text-2xl md:text-3xl font-semibold text-[#0B2F6B]">
            Our Mission
          </h3>
          <ul className="text-sm sm:text-base leading-relaxed text-gray-700 list-disc pl-5 space-y-3 font-medium">
            <li>Committing to keep on Health, Safety, Security &amp; Environment.</li>
            <li>Having highly expert human resources in each field.</li>
            <li>Giving a high-quality standard of products &amp; services.</li>
            <li>Offering the best quality, cost, delivery, and work method.</li>
            <li>Providing consultation, discussion, and product knowledge.</li>
            <li>Building outstanding good relationships with customers &amp; partners.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
