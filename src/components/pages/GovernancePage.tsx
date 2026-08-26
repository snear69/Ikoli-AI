import React from 'react';
import type { PageView } from '../../types';
import { Shield, Lock, ArrowRight, UserCheck } from 'lucide-react';
import { NATIONAL_SUMMARY } from '../../data/surveillanceData';

export const GovernancePage: React.FC<{ setCurrentPage: (page: PageView) => void }> = ({ setCurrentPage }) => {
  return (
    <div className="pt-28 pb-24 bg-[#FBF4EA] text-[#4A3225] min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-terracotta text-xs font-mono tracking-widest uppercase mb-3 bg-terracotta/10 px-3.5 py-1 rounded-full border border-terracotta/20">
            <Shield className="w-3.5 h-3.5" />
            <span>DATA TRUST & GOVERNANCE CHARTER</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl font-medium tracking-tight text-charcoal leading-tight">
            Confidence Built on Rigorous Verification.
          </h1>
          <p className="mt-5 text-charcoal/70 text-base sm:text-lg font-light leading-relaxed">
            Every number represents someone. We protect the dignity of individuals through strict privacy guarantees, transparent data pipelines, and clear human oversight.
          </p>
        </div>

        {/* The 3-Stage Pipeline Detailed */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-terracotta/20 shadow-xl mb-16">
          <span className="text-xs font-mono uppercase text-terracotta font-semibold tracking-wider block mb-2">
            The Surveillance Pipeline
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal mb-6">
            From Clinic Register to National Intelligence
          </h2>

          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-cream-50 border border-terracotta/15 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1 max-w-xl">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-terracotta text-white flex items-center justify-center font-mono text-xs font-bold">1</span>
                  <h3 className="font-serif font-bold text-lg text-charcoal">Stage 1: Submitted</h3>
                </div>
                <p className="text-xs sm:text-sm text-charcoal/80 leading-relaxed pl-8">
                  De-identified case notifications and cohort reports are ingested through standard OpenHIM interoperability adapters and DHIS2 data exchange protocols from facility registers.
                </p>
              </div>
              <div className="pl-8 md:pl-0 font-mono text-xs text-terracotta font-semibold">
                {NATIONAL_SUMMARY.recordsSubmitted.toLocaleString()} Records Ingested
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-cream-50 border border-forest/20 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1 max-w-xl">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-forest text-white flex items-center justify-center font-mono text-xs font-bold">2</span>
                  <h3 className="font-serif font-bold text-lg text-charcoal">Stage 2: Checked (Automated Anomaly Gates)</h3>
                </div>
                <p className="text-xs sm:text-sm text-charcoal/80 leading-relaxed pl-8">
                  Algorithms act as "a second pair of eyes" screening for duplicate entries, statistical outliers in lesion grading, sudden reporting drops, or prolonged laboratory transit times.
                </p>
              </div>
              <div className="pl-8 md:pl-0 font-mono text-xs text-forest-600 font-semibold">
                {NATIONAL_SUMMARY.recordsChecked.toLocaleString()} Automated Checks Passed
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-cream-50 border border-gold/40 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1 max-w-xl">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-gold text-charcoal flex items-center justify-center font-mono text-xs font-bold">3</span>
                  <h3 className="font-serif font-bold text-lg text-charcoal">Stage 3: Confirmed & Reconciled</h3>
                </div>
                <p className="text-xs sm:text-sm text-charcoal/80 leading-relaxed pl-8">
                  State TB & Leprosy control coordinators and national epidemiology teams review, reconcile, and officially sign off on surveillance figures prior to national indicator generation.
                </p>
              </div>
              <div className="pl-8 md:pl-0 font-mono text-xs text-gold-700 font-semibold">
                {NATIONAL_SUMMARY.recordsConfirmed.toLocaleString()} Nationally Confirmed
              </div>
            </div>
          </div>
        </div>

        {/* Privacy Principles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="p-8 rounded-3xl bg-white border border-terracotta/20 shadow-md space-y-4">
            <div className="w-10 h-10 rounded-xl bg-terracotta/10 text-terracotta flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-charcoal">Zero PII Storage</h3>
            <p className="text-xs sm:text-sm text-charcoal/80 leading-relaxed">
              Ikoli AI never collects patient names, residential street addresses, or National Identification Numbers (NIN). All analytics are aggregated to facility, ward, LGA, and state levels.
            </p>
            <span className="inline-block text-[11px] font-mono text-terracotta bg-cream-100 px-3 py-1 rounded-full">
              NDPA 2023 Compliant
            </span>
          </div>

          <div className="p-8 rounded-3xl bg-white border border-forest/20 shadow-md space-y-4">
            <div className="w-10 h-10 rounded-xl bg-forest-50 text-forest flex items-center justify-center">
              <UserCheck className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-charcoal">Human in the Loop</h3>
            <p className="text-xs sm:text-sm text-charcoal/80 leading-relaxed">
              Artificial intelligence on Ikoli is strictly limited to data quality anomaly screening and plain-language summary generation. <strong>No AI makes automated clinical diagnoses, prescriptions, or patient-level decisions.</strong>
            </p>
            <span className="inline-block text-[11px] font-mono text-forest-600 bg-forest-50 px-3 py-1 rounded-full">
              Ethical AI Safeguards
            </span>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="text-center pt-8 border-t border-terracotta/15 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => setCurrentPage('data')}
            className="inline-flex items-center gap-2 bg-terracotta hover:bg-terracotta-500 text-white font-semibold px-8 py-3.5 rounded-full shadow-lg transition-all"
          >
            <span>Open Surveillance Dashboard</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => setCurrentPage('home')}
            className="inline-flex items-center gap-2 bg-white text-charcoal font-medium px-6 py-3.5 rounded-full border border-terracotta/20 hover:bg-cream-50 transition-all"
          >
            <span>Return to Story</span>
          </button>
        </div>

      </div>
    </div>
  );
};
