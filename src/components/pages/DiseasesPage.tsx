import React, { useState } from 'react';
import type { PageView } from '../../types';
import { Shield, Activity, AlertCircle, ArrowRight, Dna, Pill, Stethoscope, Sparkles } from 'lucide-react';

export const DiseasesPage: React.FC<{ setCurrentPage: (page: PageView) => void }> = ({ setCurrentPage }) => {
  const [activeTab, setActiveTab] = useState<'leprosy' | 'buruli' | 'myths'>('leprosy');

  return (
    <div className="pt-28 pb-24 bg-[#FBF4EA] text-[#4A3225] min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top Eyebrow & Title */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-terracotta text-xs font-mono tracking-widest uppercase mb-3 bg-terracotta/10 px-3.5 py-1 rounded-full border border-terracotta/20">
            <Shield className="w-3.5 h-3.5" />
            <span>CLINICAL & COMMUNITY KNOWLEDGE</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl font-medium tracking-tight text-charcoal leading-tight">
            Understanding the Two Diseases.
          </h1>
          <p className="mt-5 text-charcoal/70 text-base sm:text-lg font-light leading-relaxed">
            Leprosy and Buruli ulcer are skin neglected tropical diseases (skin NTDs). Both cause long-term disability if ignored, but both are entirely treatable when caught early.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1.5 rounded-full bg-cream-200/80 border border-terracotta/20 shadow-inner">
            <button
              onClick={() => setActiveTab('leprosy')}
              className={`px-5 sm:px-7 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-2 ${
                activeTab === 'leprosy'
                  ? 'bg-charcoal text-cream-100 shadow-md'
                  : 'text-charcoal/70 hover:text-charcoal'
              }`}
            >
              <Activity className="w-4 h-4 text-terracotta" />
              <span>Leprosy (Hansen's)</span>
            </button>

            <button
              onClick={() => setActiveTab('buruli')}
              className={`px-5 sm:px-7 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-2 ${
                activeTab === 'buruli'
                  ? 'bg-charcoal text-cream-100 shadow-md'
                  : 'text-charcoal/70 hover:text-charcoal'
              }`}
            >
              <Activity className="w-4 h-4 text-forest" />
              <span>Buruli Ulcer</span>
            </button>

            <button
              onClick={() => setActiveTab('myths')}
              className={`px-5 sm:px-7 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-2 ${
                activeTab === 'myths'
                  ? 'bg-charcoal text-cream-100 shadow-md'
                  : 'text-charcoal/70 hover:text-charcoal'
              }`}
            >
              <Sparkles className="w-4 h-4 text-gold" />
              <span>Myths vs Science</span>
            </button>
          </div>
        </div>

        {/* LEPROSY TAB CONTENT */}
        {activeTab === 'leprosy' && (
          <div className="space-y-12 animate-fade-in">
            {/* Overview Card */}
            <div className="bg-white rounded-3xl p-8 sm:p-12 border border-terracotta/20 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <span className="text-xs font-mono uppercase text-terracotta font-semibold tracking-wider">
                  Pathology & Transmission
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-charcoal font-bold">
                  What is Leprosy?
                </h2>
                <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed">
                  Leprosy (also called <strong>Hansen’s Disease</strong>) is a chronic granulomatous disease caused by <em>Mycobacterium leprae</em>. It primarily affects the skin, peripheral nerves, upper respiratory mucosa, and eyes.
                </p>
                <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed">
                  It multiplies very slowly; the average incubation period is 3 to 5 years. Over 95% of human beings have natural immunity and will never contract the disease even if exposed.
                </p>
              </div>

              <div className="lg:col-span-5 bg-cream-100/80 p-6 rounded-2xl border border-terracotta/15 space-y-4 text-xs font-mono">
                <div className="flex items-center gap-2 text-terracotta font-semibold text-sm">
                  <Stethoscope className="w-4 h-4" />
                  <span>Key Diagnostic Hallmark</span>
                </div>
                <p className="text-charcoal/80 font-sans text-xs leading-relaxed">
                  A pale (hypopigmented) or reddish skin patch with <strong>definite loss of sensation</strong> to light touch, pain, or temperature, accompanied by enlarged peripheral nerves (ulnar, common peroneal, or posterior tibial).
                </p>
                <div className="pt-2 border-t border-terracotta/10 text-[11px] text-charcoal/60">
                  Confirmed through voluntary slit-skin smears and clinical palpation.
                </div>
              </div>
            </div>

            {/* PB vs MB Classification & WHO MDT Regimen */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-8 rounded-3xl bg-white border border-terracotta/15 shadow-md">
                <span className="text-xs font-mono uppercase text-terracotta font-semibold block mb-2">Classification</span>
                <h3 className="font-serif text-2xl font-bold text-charcoal mb-4">Paucibacillary vs Multibacillary</h3>
                <div className="space-y-4 text-xs sm:text-sm text-charcoal/80">
                  <div className="p-4 rounded-xl bg-cream-50 border border-terracotta/10">
                    <span className="font-bold text-terracotta block mb-1">Paucibacillary (PB)</span>
                    <p className="text-charcoal/70">1 to 5 skin patches with no bacilli found on skin smears. Treated with a 6-month regimen.</p>
                  </div>
                  <div className="p-4 rounded-xl bg-cream-50 border border-terracotta/10">
                    <span className="font-bold text-terracotta block mb-1">Multibacillary (MB)</span>
                    <p className="text-charcoal/70">&gt; 5 skin lesions or positive skin smear. Treated with a 12-month triple-drug regimen.</p>
                  </div>
                </div>
              </div>

              <div className="p-8 rounded-3xl bg-charcoal text-cream-100 border border-gold/30 shadow-md">
                <span className="text-xs font-mono uppercase text-gold font-semibold block mb-2">WHO Standard Treatment</span>
                <h3 className="font-serif text-2xl font-bold text-cream-100 mb-4">Multidrug Therapy (MDT)</h3>
                <p className="text-xs sm:text-sm text-cream-200/80 leading-relaxed mb-4">
                  Provided free of charge worldwide by the WHO through national ministries and RedAid Nigeria:
                </p>
                <div className="space-y-2 text-xs font-mono text-gold/90">
                  <div className="flex items-center gap-2">
                    <Pill className="w-4 h-4 text-terracotta" />
                    <span><strong>Rifampicin</strong>: Powerful bactericidal pulse once monthly</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Pill className="w-4 h-4 text-forest" />
                    <span><strong>Dapsone</strong>: Daily bacteriostatic oral dose</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Pill className="w-4 h-4 text-gold" />
                    <span><strong>Clofazimine</strong>: Anti-inflammatory & bactericidal (for MB)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Disability Grading */}
            <div className="bg-white rounded-3xl p-8 border border-terracotta/20 shadow-md">
              <h3 className="font-serif text-2xl font-bold text-charcoal mb-4">WHO Disability Grading at Diagnosis</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
                <div className="p-4 rounded-xl bg-forest-50 border border-forest/20">
                  <span className="text-forest font-bold block text-sm mb-1">Grade 0</span>
                  <span className="text-charcoal/80">No disability, no sensory loss in eyes, hands, or feet. The goal of early detection.</span>
                </div>
                <div className="p-4 rounded-xl bg-gold-50 border border-gold/30">
                  <span className="text-gold-700 font-bold block text-sm mb-1">Grade 1</span>
                  <span className="text-charcoal/80">Loss of sensation in hand or foot, but no visible deformity or vision impairment.</span>
                </div>
                <div className="p-4 rounded-xl bg-terracotta/10 border border-terracotta/30">
                  <span className="text-terracotta font-bold block text-sm mb-1">Grade 2 (G2D)</span>
                  <span className="text-charcoal/80">Visible deformity (claw hand, foot drop, ulcer) or severe vision loss. Indicator of late care.</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* BURULI ULCER TAB CONTENT */}
        {activeTab === 'buruli' && (
          <div className="space-y-12 animate-fade-in">
            {/* Overview Card */}
            <div className="bg-white rounded-3xl p-8 sm:p-12 border border-forest/20 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <span className="text-xs font-mono uppercase text-forest font-semibold tracking-wider">
                  Environmental Pathogen
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-charcoal font-bold">
                  What is Buruli Ulcer?
                </h2>
                <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed">
                  Buruli ulcer is caused by <em>Mycobacterium ulcerans</em>, a slow-growing environmental bacterium that secretes a lipid toxin named <strong>mycolactone</strong>. This toxin destroys subcutaneous adipose tissue and suppresses the local immune response, resulting in large, painless ulcers.
                </p>
                <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed">
                  It frequently affects children living near wetlands, slow-moving rivers, and agricultural floodplains in tropical and subtropical regions.
                </p>
              </div>

              <div className="lg:col-span-5 bg-forest-50 p-6 rounded-2xl border border-forest/20 space-y-4 text-xs font-mono">
                <div className="flex items-center gap-2 text-forest-600 font-semibold text-sm">
                  <Dna className="w-4 h-4" />
                  <span>Gold-Standard Laboratory Diagnostic</span>
                </div>
                <p className="text-charcoal/80 font-sans text-xs leading-relaxed">
                  <strong>IS2404 Real-Time Polymerase Chain Reaction (PCR)</strong> targets specific insertion sequences of <em>M. ulcerans</em> DNA. In our South-East sentinel lab network, PCR confirmation rate stands at <strong>78.5%</strong>.
                </p>
                <div className="pt-2 border-t border-forest/20 text-[11px] text-charcoal/60">
                  Average turnaround time from clinic swab to result is 4.8 days.
                </div>
              </div>
            </div>

            {/* Severity Categories */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-3xl bg-white border border-forest/20 shadow-md">
                <span className="text-xs font-mono text-forest uppercase font-semibold block mb-1">Category I (Early)</span>
                <h3 className="font-serif text-xl font-bold text-charcoal mb-2">Single Lesion &lt; 5 cm</h3>
                <p className="text-xs text-charcoal/70 leading-relaxed mb-4">
                  Small painless nodule, plaque, or single shallow ulcer. Responds rapidly to oral antibiotics with zero surgery or scar contracture.
                </p>
                <span className="text-xs font-mono font-semibold text-forest bg-forest-50 px-2.5 py-1 rounded">
                  44.6% of Pilot Registry
                </span>
              </div>

              <div className="p-6 rounded-3xl bg-white border border-forest/20 shadow-md">
                <span className="text-xs font-mono text-forest uppercase font-semibold block mb-1">Category II (Moderate)</span>
                <h3 className="font-serif text-xl font-bold text-charcoal mb-2">Single Lesion 5–15 cm</h3>
                <p className="text-xs text-charcoal/70 leading-relaxed mb-4">
                  Deeper plaque, localized edema, or expanding ulceration. Requires 8 weeks oral antibiotic therapy and consistent wound dressing.
                </p>
                <span className="text-xs font-mono font-semibold text-charcoal bg-cream-100 px-2.5 py-1 rounded">
                  34.9% of Pilot Registry
                </span>
              </div>

              <div className="p-6 rounded-3xl bg-white border border-forest/20 shadow-md">
                <span className="text-xs font-mono text-terracotta uppercase font-semibold block mb-1">Category III (Severe)</span>
                <h3 className="font-serif text-xl font-bold text-charcoal mb-2">Lesion &gt; 15 cm / Bone</h3>
                <p className="text-xs text-charcoal/70 leading-relaxed mb-4">
                  Diffuse edema, multiple lesions, or involvement of underlying joint/bone. May require surgical skin grafting and physiotherapy.
                </p>
                <span className="text-xs font-mono font-semibold text-terracotta bg-terracotta/10 px-2.5 py-1 rounded">
                  20.5% of Pilot Registry
                </span>
              </div>
            </div>

            {/* Modern WHO Oral Treatment */}
            <div className="p-8 rounded-3xl bg-charcoal text-cream-100 border border-gold/30 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase text-gold">Revolution in Care</span>
                <h3 className="font-serif text-2xl font-bold text-cream-100">100% All-Oral Antibiotic Therapy</h3>
                <p className="text-xs sm:text-sm text-cream-200/80 max-w-2xl leading-relaxed">
                  Patients no longer require painful daily streptomycin injections. The WHO standard regimen is <strong>8 weeks of oral Rifampicin + Clarithromycin</strong>, allowing patients to be treated in their home communities.
                </p>
              </div>
              <button
                onClick={() => setCurrentPage('data')}
                className="whitespace-nowrap bg-gold hover:bg-gold-500 text-charcoal font-semibold text-xs px-6 py-3 rounded-full shadow-md transition-all"
              >
                Inspect Sentinel Lab Metrics
              </button>
            </div>
          </div>
        )}

        {/* MYTHS VS SCIENCE TAB */}
        {activeTab === 'myths' && (
          <div className="space-y-8 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-8 rounded-3xl bg-white border border-terracotta/20 shadow-md">
                <div className="flex items-center gap-2 text-red-500 font-mono text-xs uppercase font-bold mb-3">
                  <AlertCircle className="w-4 h-4" />
                  <span>Harmful Myth</span>
                </div>
                <h3 className="font-serif text-xl font-bold text-charcoal mb-3">
                  "Leprosy and Buruli ulcer are spiritual curses or generational punishments."
                </h3>
                <div className="pt-4 border-t border-cream-200 text-xs sm:text-sm text-charcoal/80 space-y-2">
                  <span className="font-semibold text-emerald-600 block">Scientific Truth:</span>
                  <p>
                    Both are purely biological infections caused by well-understood environmental and airborne bacteria (<em>M. leprae</em> and <em>M. ulcerans</em>). They have zero relation to curses and are cured with standard pharmaceutical antibiotics.
                  </p>
                </div>
              </div>

              <div className="p-8 rounded-3xl bg-white border border-terracotta/20 shadow-md">
                <div className="flex items-center gap-2 text-red-500 font-mono text-xs uppercase font-bold mb-3">
                  <AlertCircle className="w-4 h-4" />
                  <span>Harmful Myth</span>
                </div>
                <h3 className="font-serif text-xl font-bold text-charcoal mb-3">
                  "Leprosy causes fingers and toes to simply drop off instantly."
                </h3>
                <div className="pt-4 border-t border-cream-200 text-xs sm:text-sm text-charcoal/80 space-y-2">
                  <span className="font-semibold text-emerald-600 block">Scientific Truth:</span>
                  <p>
                    The bacteria do not dissolve flesh. Nerve damage reduces sensation, making hands and feet vulnerable to unnoticed repetitive burns or cuts. When treated early, peripheral nerves recover completely without any tissue absorption.
                  </p>
                </div>
              </div>

              <div className="p-8 rounded-3xl bg-white border border-terracotta/20 shadow-md">
                <div className="flex items-center gap-2 text-red-500 font-mono text-xs uppercase font-bold mb-3">
                  <AlertCircle className="w-4 h-4" />
                  <span>Harmful Myth</span>
                </div>
                <h3 className="font-serif text-xl font-bold text-charcoal mb-3">
                  "Touching someone with leprosy will immediately infect you."
                </h3>
                <div className="pt-4 border-t border-cream-200 text-xs sm:text-sm text-charcoal/80 space-y-2">
                  <span className="font-semibold text-emerald-600 block">Scientific Truth:</span>
                  <p>
                    Leprosy is one of the least contagious diseases in human medicine. Within 48 hours of starting the first dose of MDT, a patient is 100% non-infectious to family, coworkers, and community members.
                  </p>
                </div>
              </div>

              <div className="p-8 rounded-3xl bg-white border border-terracotta/20 shadow-md">
                <div className="flex items-center gap-2 text-red-500 font-mono text-xs uppercase font-bold mb-3">
                  <AlertCircle className="w-4 h-4" />
                  <span>Harmful Myth</span>
                </div>
                <h3 className="font-serif text-xl font-bold text-charcoal mb-3">
                  "Buruli ulcer requires radical limb amputation."
                </h3>
                <div className="pt-4 border-t border-cream-200 text-xs sm:text-sm text-charcoal/80 space-y-2">
                  <span className="font-semibold text-emerald-600 block">Scientific Truth:</span>
                  <p>
                    When diagnosed early at Category I or II via PCR, 96% of cases heal completely with dual oral antibiotics (rifampicin + clarithromycin) with zero surgical amputation or disabling contractures.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Action Footer */}
        <div className="mt-16 text-center pt-8 border-t border-terracotta/15 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => setCurrentPage('data')}
            className="inline-flex items-center gap-2 bg-terracotta hover:bg-terracotta-500 text-white font-semibold px-8 py-3.5 rounded-full shadow-lg transition-all"
          >
            <span>Query Disease Data in Data Hub</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => setCurrentPage('stories')}
            className="inline-flex items-center gap-2 bg-white text-charcoal font-medium px-6 py-3.5 rounded-full border border-terracotta/20 hover:bg-cream-50 transition-all"
          >
            <span>Read Field Case Stories</span>
          </button>
        </div>

      </div>
    </div>
  );
};
