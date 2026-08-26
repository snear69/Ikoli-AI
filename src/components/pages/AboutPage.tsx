import React from 'react';
import type { PageView } from '../../types';
import { BookOpen, Music, CheckCircle2, ArrowRight } from 'lucide-react';

export const AboutPage: React.FC<{ setCurrentPage: (page: PageView) => void }> = ({ setCurrentPage }) => {
  return (
    <div className="pt-28 pb-24 bg-[#FBF4EA] text-[#4A3225] min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Eyebrow */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-terracotta text-xs font-mono tracking-widest uppercase mb-3 bg-terracotta/10 px-3.5 py-1 rounded-full border border-terracotta/20">
            <BookOpen className="w-3.5 h-3.5" />
            <span>THE ORIGIN & PHILOSOPHY</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl font-medium tracking-tight text-charcoal leading-tight">
            Technology should make people more visible, not less human.
          </h1>
          <p className="mt-6 text-charcoal/70 text-lg sm:text-xl font-light leading-relaxed">
            The story behind Ikoli AI, the legacy of Ikoli Harcourt Whyte, and the national mission to bring light to Nigeria's neglected skin diseases.
          </p>
        </div>

        {/* The Name: Ikoli Harcourt Whyte Deep Dive */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-terracotta/20 shadow-xl mb-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-gold/10 rounded-full filter blur-3xl pointer-events-none"></div>

          <div className="flex items-center gap-3 text-terracotta font-mono text-xs uppercase tracking-wider mb-4">
            <Music className="w-4 h-4" />
            <span>Historical Tribute & Legacy</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal mb-6">
            Who Was Ikoli Harcourt Whyte?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7 space-y-4 text-charcoal/80 text-sm sm:text-base leading-relaxed">
              <p>
                In 1919, a young man from Abonnema in the Niger Delta named <strong>Ikoli Harcourt Whyte (1905–1977)</strong> developed symptoms of leprosy. As physical disabilities progressed, he was brought to the Uzuakoli Leprosy Hospital in present-day Abia State.
              </p>
              <p>
                Rather than letting isolation silence his soul, Harcourt Whyte taught himself tonic sol-fa musical notation. He formed a renowned choir composed entirely of patients recovering at the settlement, writing over 200 transcendent sacred hymns in the Igbo language.
              </p>
              <p>
                His choral masterworks—infused with themes of unbreakable hope, divine dignity, and perseverance—were recorded by the Nigerian Broadcasting Corporation and sung across the world.
              </p>
              <blockquote className="p-4 rounded-2xl bg-cream-100/80 border-l-4 border-terracotta text-charcoal italic text-sm font-serif">
                "His life proved forever that a person affected by a disease is never diminished in dignity, intellect, or spiritual brilliance."
              </blockquote>
            </div>

            <div className="md:col-span-5 relative rounded-2xl overflow-hidden shadow-lg border border-terracotta/20 bg-charcoal-900">
              <img
                src="/assets/community_gathering.jpg"
                alt="Community gathering honoring Ikoli Harcourt Whyte legacy"
                className="w-full h-full object-cover min-h-[300px]"
              />
              <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/80 to-transparent text-white text-xs">
                <span className="font-serif font-semibold block text-gold">Uzuakoli Settlement Legacy</span>
                <span className="text-[11px] opacity-80">Where dignity triumphed over despair</span>
              </div>
            </div>
          </div>
        </div>

        {/* The Problem & The Solution Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* Problem */}
          <div className="p-8 rounded-3xl bg-white border border-terracotta/20 shadow-md flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono uppercase text-terracotta font-semibold block mb-2">The Operational Problem</span>
              <h3 className="font-serif text-2xl font-bold text-charcoal mb-4">Scattered Systems & Delayed Visibility</h3>
              <p className="text-sm text-charcoal/70 leading-relaxed mb-4">
                Historically, skin NTD surveillance in Nigeria has been fragmented across separate state spreadsheets, partner databases, and physical paper registers.
              </p>
              <ul className="space-y-2 text-xs text-charcoal/80 font-mono">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-terracotta"></span>
                  <span>Months of delay in national consolidation</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-terracotta"></span>
                  <span>Inconsistent organization unit and facility codes</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-terracotta"></span>
                  <span>Blind spots in laboratory specimen turnaround</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Solution */}
          <div className="p-8 rounded-3xl bg-charcoal text-cream-100 border border-gold/30 shadow-md flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono uppercase text-gold font-semibold block mb-2">The Architectural Solution</span>
              <h3 className="font-serif text-2xl font-bold text-cream-100 mb-4">Federated Interoperability & Intelligence</h3>
              <p className="text-sm text-cream-200/80 leading-relaxed mb-4">
                Ikoli AI does not replace state systems. It connects them through open interoperability standards (OpenHIM & DHIS2) into an authoritative national intelligence repository.
              </p>
              <ul className="space-y-2 text-xs text-gold/90 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Real-time data recency and validation status</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Automated data-quality anomaly detection</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Natural language epidemiological querying</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Navigation Link */}
        <div className="text-center pt-8 border-t border-terracotta/15 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => setCurrentPage('data')}
            className="inline-flex items-center gap-2 bg-terracotta hover:bg-terracotta-500 text-white font-semibold px-8 py-3.5 rounded-full shadow-lg transition-all"
          >
            <span>Explore the Live Data Intelligence</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => setCurrentPage('diseases')}
            className="inline-flex items-center gap-2 bg-white text-charcoal font-medium px-6 py-3.5 rounded-full border border-terracotta/20 hover:bg-cream-50 transition-all"
          >
            <span>Learn About the Diseases</span>
          </button>
        </div>

      </div>
    </div>
  );
};
