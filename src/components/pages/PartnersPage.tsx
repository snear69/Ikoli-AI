import React from 'react';
import type { PageView } from '../../types';
import { HeartHandshake, Building2, Globe, ArrowRight } from 'lucide-react';

export const PartnersPage: React.FC<{ setCurrentPage: (page: PageView) => void }> = ({ setCurrentPage }) => {
  const partners = [
    {
      name: 'RedAid Nigeria',
      role: 'Programme Leadership & Implementation Host',
      type: 'National NGO Lead',
      description: 'A leading Nigerian NGO championing the control and elimination of tuberculosis, leprosy, Buruli ulcer, and other skin NTDs through direct community engagement, case management, and healthcare worker training.',
      badge: 'Product & Field Lead',
    },
    {
      name: 'Federal Ministry of Health & Social Welfare',
      role: 'National Ownership & Surveillance Custodian',
      type: 'Federal Government',
      description: 'The national governing body directing health policy, national leprosy & Buruli ulcer control programmes, and the DHIS2 integrated surveillance architecture across Nigeria.',
      badge: 'National Custodian',
    },
    {
      name: 'Circles AI',
      role: 'Technical Architecture & Interoperability Mediator',
      type: 'Technology & AI Partner',
      description: 'Specialists in healthcare interoperability, federated surveillance pipelines, privacy-preserving data models, and low-risk epidemiological AI analytics.',
      badge: 'Technical Co-Lead',
    },
    {
      name: 'State Ministries of Health',
      role: 'State Data Stewardship & Facility Coordination',
      type: 'State Governments (Abia, Anambra, Ebonyi, Enugu, Imo)',
      description: 'State TB & Leprosy Control Officers (STBLCO), LGA supervisors, facility focal persons, and sentinel laboratory teams maintaining direct ground-level care.',
      badge: 'State Stewards',
    },
  ];

  return (
    <div className="pt-28 pb-24 bg-[#FBF4EA] text-[#4A3225] min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-terracotta text-xs font-mono tracking-widest uppercase mb-3 bg-terracotta/10 px-3.5 py-1 rounded-full border border-terracotta/20">
            <HeartHandshake className="w-3.5 h-3.5" />
            <span>THE COALITION BEHIND THE RESPONSE</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl font-medium tracking-tight text-charcoal leading-tight">
            No single organization can solve a neglected disease alone.
          </h1>
          <p className="mt-5 text-charcoal/70 text-base sm:text-lg font-light leading-relaxed">
            Ikoli AI brings together government leadership, grassroots clinical frontline teams, and health data engineers into one shared mission of human dignity.
          </p>
        </div>

        {/* Partners Grid */}
        <div className="space-y-6 mb-16">
          {partners.map((p, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-8 border border-terracotta/20 shadow-md hover:shadow-lg transition-all flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono uppercase bg-terracotta/10 text-terracotta px-2.5 py-0.5 rounded-full font-semibold">
                    {p.badge}
                  </span>
                  <span className="text-xs font-mono text-charcoal/50">{p.type}</span>
                </div>

                <h3 className="font-serif text-2xl font-bold text-charcoal">{p.name}</h3>
                <p className="text-xs font-mono text-terracotta font-medium">{p.role}</p>
                <p className="text-sm text-charcoal/80 leading-relaxed pt-1">{p.description}</p>
              </div>

              <div className="shrink-0">
                <div className="w-14 h-14 rounded-2xl bg-cream-100 border border-terracotta/20 flex items-center justify-center text-terracotta">
                  <Building2 className="w-7 h-7" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* International Alignment */}
        <div className="bg-charcoal text-cream-100 rounded-3xl p-8 sm:p-10 border border-gold/30 shadow-xl mb-16">
          <div className="flex items-center gap-2 text-gold text-xs font-mono tracking-widest uppercase mb-3">
            <Globe className="w-4 h-4" />
            <span>GLOBAL STANDARDS & ALIGNMENT</span>
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
            Aligned with the WHO 2030 NTD Roadmap
          </h3>
          <p className="text-xs sm:text-sm text-cream-200/80 leading-relaxed max-w-3xl mb-6">
            Our indicators, Grade 2 disability metrics, and laboratory tracking protocols directly adhere to the <em>World Health Organization's Ending the Neglect to Attain the Sustainable Development Goals: A Road Map for Neglected Tropical Diseases 2021–2030</em> and the <em>Global Leprosy Strategy 2021–2030 (Towards Zero Leprosy)</em>.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono pt-4 border-t border-cream-100/15">
            <div>
              <span className="text-gold font-bold block mb-1">Target 1</span>
              <span className="text-cream-200/70">Zero new indigenous leprosy cases</span>
            </div>
            <div>
              <span className="text-gold font-bold block mb-1">Target 2</span>
              <span className="text-cream-200/70">Zero child cases with Grade 2 disability</span>
            </div>
            <div>
              <span className="text-gold font-bold block mb-1">Target 3</span>
              <span className="text-cream-200/70">Zero discrimination & legislation against persons affected</span>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center pt-8 border-t border-terracotta/15 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => setCurrentPage('data')}
            className="inline-flex items-center gap-2 bg-terracotta hover:bg-terracotta-500 text-white font-semibold px-8 py-3.5 rounded-full shadow-lg transition-all"
          >
            <span>Explore Partner Data Streams</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
