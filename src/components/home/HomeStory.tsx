import React from 'react';
import type { PageView } from '../../types';
import { AskIkoliPanel } from '../AskIkoliPanel';
import { 
  ArrowUpRight, 
  Sparkles, 
  ShieldCheck, 
  Activity, 
  Clock, 
  ArrowRight,
  Database,
  Plus
} from 'lucide-react';
import { FIELD_STORIES } from '../../data/surveillanceData';

interface HomeStoryProps {
  setCurrentPage: (page: PageView) => void;
  onOpenAskModal?: () => void;
}

export const HomeStory: React.FC<HomeStoryProps> = ({ setCurrentPage, onOpenAskModal }) => {

  return (
    <div className="flex flex-col bg-[#F6F6F6] text-[#161616]">

      {/* ========================================================================= */}
      {/* 1. HERO SECTION (STODIO FRAME STYLE) */}
      {/* ========================================================================= */}
      <section className="px-4 sm:px-6 pt-24 pb-8 max-w-[90rem] mx-auto w-full">
        <div className="relative w-full rounded-3xl overflow-hidden min-h-[640px] md:min-h-[720px] bg-[#161616] text-white flex flex-col justify-between p-8 sm:p-14 border border-black/10 shadow-2xl">
          
          {/* Ambient Video Background */}
          <div className="absolute inset-0 w-full h-full overflow-hidden opacity-40 pointer-events-none">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover filter brightness-90 saturate-125"
              src="/assets/hero.mp4"
            />
          </div>

          {/* Clean dark gradient scrim */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#161616] via-[#161616]/40 to-[#161616]/80 pointer-events-none"></div>

          {/* Top Tag & Meta Row */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
            <div className="stodio-tag bg-white/10 text-white/90 border border-white/15 backdrop-blur-md">
              <span className="text-[#DE322D] font-bold">+</span>
              <span>Next-Gen Skin NTD Surveillance</span>
            </div>

            <div className="hidden sm:flex items-center gap-4 text-xs font-mono text-white/60">
              <span>+ Pilot: South-East Nigeria</span>
              <span>+ 312 Active Sentinel Clinics</span>
              <span className="text-[#DE322D] font-semibold">● Live Node</span>
            </div>
          </div>

          {/* Main Editorial Hero Headline */}
          <div className="relative z-10 max-w-4xl my-auto py-8">
            <h1 className="font-sans text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tighter leading-[1.05] text-white">
              Designing the Next Generation of Public Health Intelligence.
            </h1>

            <p className="mt-6 text-base sm:text-xl text-white/80 font-normal max-w-2xl leading-relaxed">
              An interoperable national platform bringing leprosy and Buruli ulcer out of fragmented spreadsheets into one living, verified record across Nigeria.
            </p>

            {/* Sub-tag row with plus signs */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-6 mt-8 pt-6 border-t border-white/10 text-xs sm:text-sm font-mono text-white/70">
              <span className="flex items-center gap-1.5"><span className="text-[#DE322D] font-bold">+</span> Define</span>
              <span className="flex items-center gap-1.5"><span className="text-[#DE322D] font-bold">+</span> 5 Pilot States</span>
              <span className="flex items-center gap-1.5"><span className="text-[#DE322D] font-bold">+</span> Zero PII</span>
              <span className="flex items-center gap-1.5 text-white/90"><span className="text-[#DE322D] font-bold">+</span> system: IKOLI AI</span>
            </div>
          </div>

          {/* Bottom Action Controls */}
          <div className="relative z-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-4">
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => setCurrentPage('data')}
                className="btn-pill-brand"
              >
                <span>Explore Live Data Hub</span>
                <div className="btn-arrow-badge">
                  <ArrowUpRight className="w-4 h-4 text-[#DE322D]" />
                </div>
              </button>

              {onOpenAskModal && (
                <button
                  onClick={onOpenAskModal}
                  className="inline-flex items-center justify-center gap-2.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 text-sm font-medium px-6 py-3 rounded-full backdrop-blur-md transition-all active:scale-95"
                >
                  <Sparkles className="w-4 h-4 text-[#DE322D]" />
                  <span>Ask Ikoli AI</span>
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-white/60">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Federal Ministry of Health & Social Welfare Custodianship</span>
            </div>
          </div>
        </div>
      </section>


      {/* ========================================================================= */}
      {/* 2. INFINITE BRAND MARQUEE (PARTNERS & CONSORTIUM) */}
      {/* ========================================================================= */}
      <section className="py-12 border-y border-black/10 bg-white overflow-hidden">
        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-tight text-[#666666]">
            <div className="w-5 h-5 rounded bg-[#161616] text-[#DE322D] flex items-center justify-center font-bold">
              <Plus className="w-3.5 h-3.5" />
            </div>
            <span>National Governance & Implementing Consortium</span>
          </div>

          <span className="text-xs font-mono text-[#888888] hidden sm:inline">
            5 Pilot States • 312 Sentinel Facilities
          </span>
        </div>

        {/* Marquee Track */}
        <div className="relative overflow-hidden w-full">
          <div className="marquee-track flex items-center gap-12 text-sm md:text-base font-medium text-[#444444]">
            {[...Array(2)].map((_, loopIdx) => (
              <React.Fragment key={loopIdx}>
                <span className="flex items-center gap-3 whitespace-nowrap font-bold text-[#161616]">
                  <span className="w-2 h-2 rounded-full bg-[#DE322D]"></span>
                  RedAid Nigeria
                </span>
                <span className="flex items-center gap-3 whitespace-nowrap">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#888888]"></span>
                  Federal Ministry of Health & Social Welfare
                </span>
                <span className="flex items-center gap-3 whitespace-nowrap font-bold text-[#161616]">
                  <span className="w-2 h-2 rounded-full bg-[#DE322D]"></span>
                  Circles AI
                </span>
                <span className="flex items-center gap-3 whitespace-nowrap">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#888888]"></span>
                  World Health Organization (WHO)
                </span>
                <span className="flex items-center gap-3 whitespace-nowrap">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#888888]"></span>
                  German Leprosy Relief Association (GLRA)
                </span>
                <span className="flex items-center gap-3 whitespace-nowrap">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#888888]"></span>
                  Enugu State Ministry of Health
                </span>
                <span className="flex items-center gap-3 whitespace-nowrap">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#888888]"></span>
                  Ebonyi State Ministry of Health
                </span>
                <span className="flex items-center gap-3 whitespace-nowrap">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#888888]"></span>
                  Anambra State Ministry of Health
                </span>
                <span className="flex items-center gap-3 whitespace-nowrap">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#888888]"></span>
                  Abia State Ministry of Health
                </span>
                <span className="flex items-center gap-3 whitespace-nowrap">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#888888]"></span>
                  Imo State Ministry of Health
                </span>
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>


      {/* ========================================================================= */}
      {/* 3. BY THE NUMBERS (STODIO COUNTER BLOCK) */}
      {/* ========================================================================= */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 max-w-[90rem] mx-auto w-full">
        <div className="mb-14">
          <div className="stodio-tag mb-4">
            <span className="text-[#DE322D] font-bold">+</span>
            <span>By The Numbers</span>
          </div>
          <h2 className="font-sans text-3xl sm:text-5xl font-bold tracking-tight text-[#161616] max-w-2xl leading-tight">
            Surveillance telemetry engineered for rapid clinical action.
          </h2>
        </div>

        {/* 4 Counter Columns with Dividers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 bg-white p-8 sm:p-12 rounded-3xl border border-black/10 shadow-sm">
          {/* Counter 1 */}
          <div className="lg:pr-8 flex flex-col justify-between">
            <div>
              <div className="flex items-baseline gap-1 text-5xl sm:text-6xl font-bold font-sans tracking-tight text-[#161616]">
                <span>11.4</span>
                <span className="text-[#DE322D] text-4xl">%</span>
              </div>
              <span className="inline-block mt-2 text-xs font-mono uppercase px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-semibold border border-emerald-200">
                Reduced from 16.8% Baseline
              </span>
            </div>
            <div className="mt-8 pt-4 border-t border-black/10">
              <h3 className="font-sans font-bold text-base text-[#161616]">Grade 2 Disability Rate</h3>
              <p className="text-xs text-[#666666] mt-1 leading-relaxed">
                Early community detection by RedAid officers stops irreversible nerve loss before deformity occurs.
              </p>
            </div>
          </div>

          {/* Counter 2 */}
          <div className="lg:px-8 lg:border-l border-black/10 flex flex-col justify-between">
            <div>
              <div className="flex items-baseline gap-1 text-5xl sm:text-6xl font-bold font-sans tracking-tight text-[#161616]">
                <span>4,680</span>
                <span className="text-[#DE322D] text-4xl">+</span>
              </div>
              <span className="inline-block mt-2 text-xs font-mono uppercase px-2 py-0.5 rounded bg-black/5 text-[#444444] font-semibold">
                Reconciled Records
              </span>
            </div>
            <div className="mt-8 pt-4 border-t border-black/10">
              <h3 className="font-sans font-bold text-base text-[#161616]">Confirmed NTD Cases</h3>
              <p className="text-xs text-[#666666] mt-1 leading-relaxed">
                2,842 Leprosy and 1,838 Buruli ulcer cases actively tracked through WHO multidrug protocols.
              </p>
            </div>
          </div>

          {/* Counter 3 */}
          <div className="lg:px-8 lg:border-l border-black/10 flex flex-col justify-between">
            <div>
              <div className="flex items-baseline gap-1 text-5xl sm:text-6xl font-bold font-sans tracking-tight text-[#161616]">
                <span>4.8</span>
                <span className="text-sm font-mono text-[#888888]">Days</span>
              </div>
              <span className="inline-block mt-2 text-xs font-mono uppercase px-2 py-0.5 rounded bg-[#DE322D]/10 text-[#DE322D] font-semibold">
                From 21+ Days
              </span>
            </div>
            <div className="mt-8 pt-4 border-t border-black/10">
              <h3 className="font-sans font-bold text-base text-[#161616]">Average PCR Turnaround</h3>
              <p className="text-xs text-[#666666] mt-1 leading-relaxed">
                IS2404 laboratory specimen routes tracked across 14 reference sentinel labs in South-East Nigeria.
              </p>
            </div>
          </div>

          {/* Counter 4 */}
          <div className="lg:pl-8 lg:border-l border-black/10 flex flex-col justify-between">
            <div>
              <div className="flex items-baseline gap-1 text-5xl sm:text-6xl font-bold font-sans tracking-tight text-[#161616]">
                <span>100</span>
                <span className="text-[#DE322D] text-4xl">%</span>
              </div>
              <span className="inline-block mt-2 text-xs font-mono uppercase px-2 py-0.5 rounded bg-black/5 text-[#444444] font-semibold">
                NDPA 2023 Compliant
              </span>
            </div>
            <div className="mt-8 pt-4 border-t border-black/10">
              <h3 className="font-sans font-bold text-base text-[#161616]">Zero-PII Privacy Protection</h3>
              <p className="text-xs text-[#666666] mt-1 leading-relaxed">
                No patient names, home street addresses, or NIN numbers are ever ingested into the central layer.
              </p>
            </div>
          </div>
        </div>
      </section>


      {/* ========================================================================= */}
      {/* 4. CORE SURVEILLANCE SERVICES / PILLARS ([01], [02], [03], [04]) */}
      {/* ========================================================================= */}
      <section className="py-20 bg-white border-t border-black/10">
        <div className="max-w-[90rem] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <div className="stodio-tag mb-4">
                <span className="text-[#DE322D] font-bold">+</span>
                <span>Core Capabilities</span>
              </div>
              <h2 className="font-sans text-3xl sm:text-5xl font-bold tracking-tight text-[#161616]">
                Everything the national response needs.
              </h2>
            </div>
            <p className="text-[#666666] text-sm sm:text-base max-w-md leading-relaxed">
              We replace fragmented manual reporting with automated data quality gates, real-time indicator tracking, and plain-language querying.
            </p>
          </div>

          {/* 4 Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Pillar 01 */}
            <div className="group bg-[#F6F6F6] rounded-3xl p-6 sm:p-8 border border-black/10 hover:border-black/30 transition-all duration-300 flex flex-col justify-between min-h-[420px]">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs font-mono font-bold text-[#DE322D]">[01]</span>
                  <Activity className="w-5 h-5 text-[#161616]" />
                </div>
                <h3 className="font-sans text-2xl font-bold text-[#161616] mb-3">
                  Leprosy Sentinel Surveillance
                </h3>
                <p className="text-xs sm:text-sm text-[#666666] leading-relaxed">
                  Proactive community contact tracing and sensory nerve examinations to detect <em>M. leprae</em> at Grade 0 before irreversible deformity can take root.
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-black/10 flex items-center justify-between text-xs font-mono text-[#161616]">
                <span>WHO MDT Blister Packs</span>
                <span className="font-bold text-[#DE322D]">Curable</span>
              </div>
            </div>

            {/* Pillar 02 */}
            <div className="group bg-[#F6F6F6] rounded-3xl p-6 sm:p-8 border border-black/10 hover:border-black/30 transition-all duration-300 flex flex-col justify-between min-h-[420px]">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs font-mono font-bold text-[#DE322D]">[02]</span>
                  <Clock className="w-5 h-5 text-[#161616]" />
                </div>
                <h3 className="font-sans text-2xl font-bold text-[#161616] mb-3">
                  Buruli Ulcer IS2404 Radar
                </h3>
                <p className="text-xs sm:text-sm text-[#666666] leading-relaxed">
                  Tracking cold-chain specimen routes to reference laboratories for IS2404 PCR confirmation, enabling 8-week dual oral antibiotic therapy without surgery.
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-black/10 flex items-center justify-between text-xs font-mono text-[#161616]">
                <span>44.6% Category I Early</span>
                <span className="font-bold text-emerald-600">4.8d Lab</span>
              </div>
            </div>

            {/* Pillar 03 */}
            <div className="group bg-[#F6F6F6] rounded-3xl p-6 sm:p-8 border border-black/10 hover:border-black/30 transition-all duration-300 flex flex-col justify-between min-h-[420px]">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs font-mono font-bold text-[#DE322D]">[03]</span>
                  <Database className="w-5 h-5 text-[#161616]" />
                </div>
                <h3 className="font-sans text-2xl font-bold text-[#161616] mb-3">
                  OpenHIM & DHIS2 Mesh
                </h3>
                <p className="text-xs sm:text-sm text-[#666666] leading-relaxed">
                  Federating disparate state spreadsheets and facility ledgers through open interoperability standards into one authoritative national surveillance layer.
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-black/10 flex items-center justify-between text-xs font-mono text-[#161616]">
                <span>Federated Source</span>
                <span className="font-bold text-[#161616]">FMoHSW</span>
              </div>
            </div>

            {/* Pillar 04 */}
            <div className="group bg-[#161616] text-white rounded-3xl p-6 sm:p-8 border border-black/10 hover:border-[#DE322D]/40 transition-all duration-300 flex flex-col justify-between min-h-[420px] shadow-xl">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs font-mono font-bold text-[#DE322D]">[04]</span>
                  <Sparkles className="w-5 h-5 text-[#DE322D]" />
                </div>
                <h3 className="font-sans text-2xl font-bold text-white mb-3">
                  Ask Ikoli AI Intelligence
                </h3>
                <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                  Plain-language epidemiological querying for health leaders. Every response is strictly linked to cryptographic database citations.
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-white/90">
                <span>Verifiable Citations</span>
                <span className="text-[#DE322D] font-bold">Zero Hallucination</span>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* ========================================================================= */}
      {/* 5. INTERACTIVE LIVE DATA & ASK IKOLI STATION */}
      {/* ========================================================================= */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 max-w-[90rem] mx-auto w-full">
        <div className="mb-14 text-center max-w-3xl mx-auto">
          <div className="stodio-tag mb-4">
            <span className="text-[#DE322D] font-bold">+</span>
            <span>Surveillance Software</span>
          </div>
          <h2 className="font-sans text-3xl sm:text-5xl font-bold tracking-tight text-[#161616] leading-tight">
            Don't just store surveillance data. <br />
            <span className="text-[#DE322D]">Understand it in real time.</span>
          </h2>
          <p className="mt-4 text-[#666666] text-sm sm:text-base">
            Test the live intelligence engine below. Ask any epidemiological question or inspect South-East pilot state metrics.
          </p>
        </div>

        {/* Embedded Application Frame */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Quick State Telemetry Preview (7 cols) */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-3xl border border-black/10 shadow-sm space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-black/10">
              <div>
                <span className="text-xs font-mono uppercase text-[#DE322D] font-semibold">South-East Pilot Overview</span>
                <h3 className="font-sans text-2xl font-bold text-[#161616]">National Skin NTD Registry</h3>
              </div>
              <button
                onClick={() => setCurrentPage('data')}
                className="btn-pill-secondary text-xs"
              >
                <span>Full Dashboard View</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Quick Metrics Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-[#F6F6F6] border border-black/5">
                <span className="text-xs font-mono text-[#888888] uppercase block">Total Leprosy</span>
                <div className="text-2xl sm:text-3xl font-bold font-sans text-[#161616] mt-1">2,842</div>
                <span className="text-[10px] font-mono text-[#DE322D]">77% Multibacillary (MB)</span>
              </div>

              <div className="p-4 rounded-2xl bg-[#F6F6F6] border border-black/5">
                <span className="text-xs font-mono text-[#888888] uppercase block">Buruli Ulcer</span>
                <div className="text-2xl sm:text-3xl font-bold font-sans text-[#161616] mt-1">1,838</div>
                <span className="text-[10px] font-mono text-emerald-600">44.6% Category I</span>
              </div>

              <div className="p-4 rounded-2xl bg-[#F6F6F6] border border-black/5 col-span-2 sm:col-span-1">
                <span className="text-xs font-mono text-[#888888] uppercase block">G2D Rate</span>
                <div className="text-2xl sm:text-3xl font-bold font-sans text-[#161616] mt-1">11.4%</div>
                <span className="text-[10px] font-mono text-emerald-600">Target &lt;5%</span>
              </div>
            </div>

            {/* 5 States Quick Telemetry Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono">
                <thead>
                  <tr className="border-b border-black/10 text-[#888888]">
                    <th className="pb-2">State</th>
                    <th className="pb-2">Leprosy</th>
                    <th className="pb-2">Buruli</th>
                    <th className="pb-2">G2D %</th>
                    <th className="pb-2">Lab Days</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/5 text-[#333333]">
                  <tr>
                    <td className="py-2.5 font-bold text-[#161616]">Enugu State</td>
                    <td className="py-2.5 font-semibold text-[#DE322D]">742</td>
                    <td className="py-2.5">495</td>
                    <td className="py-2.5 text-emerald-600 font-semibold">9.8%</td>
                    <td className="py-2.5">3.9d</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 font-bold text-[#161616]">Ebonyi State</td>
                    <td className="py-2.5 font-semibold text-[#DE322D]">684</td>
                    <td className="py-2.5">512</td>
                    <td className="py-2.5">13.6%</td>
                    <td className="py-2.5">5.4d</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 font-bold text-[#161616]">Anambra State</td>
                    <td className="py-2.5 font-semibold text-[#DE322D]">512</td>
                    <td className="py-2.5">380</td>
                    <td className="py-2.5">10.2%</td>
                    <td className="py-2.5">4.2d</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 font-bold text-[#161616]">Abia State</td>
                    <td className="py-2.5 font-semibold text-[#DE322D]">498</td>
                    <td className="py-2.5">265</td>
                    <td className="py-2.5">11.8%</td>
                    <td className="py-2.5">4.9d</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 font-bold text-[#161616]">Imo State</td>
                    <td className="py-2.5 font-semibold text-[#DE322D]">406</td>
                    <td className="py-2.5">186</td>
                    <td className="py-2.5">12.1%</td>
                    <td className="py-2.5">5.6d</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Right Column: Embedded Ask Ikoli Panel (5 cols) */}
          <div className="lg:col-span-5">
            <AskIkoliPanel onNavigateToData={() => setCurrentPage('data')} />
          </div>
        </div>
      </section>


      {/* ========================================================================= */}
      {/* 6. SELECTED FIELD WORK & STORIES (STODIO CASES LAYOUT) */}
      {/* ========================================================================= */}
      <section className="py-20 bg-white border-t border-black/10">
        <div className="max-w-[90rem] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <div className="stodio-tag mb-4">
                <span className="text-[#DE322D] font-bold">+</span>
                <span>Selected Field Cases</span>
              </div>
              <h2 className="font-sans text-3xl sm:text-5xl font-bold tracking-tight text-[#161616]">
                The human stories behind the metrics.
              </h2>
            </div>

            <button
              onClick={() => setCurrentPage('stories')}
              className="btn-pill-secondary"
            >
              <span>View All Field Stories</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {/* Stories Showcase Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FIELD_STORIES.map((story) => (
              <div
                key={story.id}
                onClick={() => setCurrentPage('stories')}
                className="cursor-pointer group bg-[#F6F6F6] rounded-3xl overflow-hidden border border-black/10 hover:border-black/30 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-64 overflow-hidden bg-[#161616]">
                    <img
                      src={story.image}
                      alt={story.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="text-[11px] font-mono uppercase bg-[#161616]/90 text-white px-3 py-1 rounded-md font-semibold backdrop-blur-md">
                        {story.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8">
                    <span className="text-xs font-mono text-[#888888] block mb-1">
                      {story.location} • {story.readTime}
                    </span>
                    <h3 className="font-sans text-2xl font-bold text-[#161616] group-hover:text-[#DE322D] transition-colors mb-2">
                      {story.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#666666] leading-relaxed line-clamp-3">
                      {story.summary}
                    </p>
                  </div>
                </div>

                <div className="p-6 sm:p-8 pt-0">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#161616] group-hover:text-[#DE322D] transition-colors">
                    <span>Read Full Case Narrative</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ========================================================================= */}
      {/* 7. BIG BOLD CLOSING CTA BANNER (STODIO STYLE) */}
      {/* ========================================================================= */}
      <section className="px-4 sm:px-6 py-20 max-w-[90rem] mx-auto w-full">
        <div className="rounded-3xl bg-[#161616] text-white p-10 sm:p-20 relative overflow-hidden border border-black/10 shadow-2xl flex flex-col md:flex-row items-start md:items-end justify-between gap-10">
          
          <div className="max-w-3xl space-y-6">
            <div className="stodio-tag bg-white/10 text-white border border-white/15">
              <span className="text-[#DE322D] font-bold">+</span>
              <span>National Vision</span>
            </div>

            <h2 className="font-sans text-4xl sm:text-6xl font-bold tracking-tighter leading-tight text-white">
              Ready to see skin NTD data clearly?
            </h2>

            <p className="text-base sm:text-xl text-white/70 font-normal leading-relaxed max-w-2xl">
              A country where no one living with leprosy or Buruli ulcer is hidden by silence — where every case is seen, understood, and answered with care, not shame.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 shrink-0">
            <button
              onClick={() => setCurrentPage('data')}
              className="btn-pill-brand text-sm"
            >
              <span>Explore Live Platform</span>
              <div className="btn-arrow-badge">
                <ArrowUpRight className="w-4 h-4 text-[#DE322D]" />
              </div>
            </button>

            <button
              onClick={() => setCurrentPage('about')}
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white text-sm font-medium px-6 py-3.5 rounded-full border border-white/20 transition-all"
            >
              <span>Harcourt Whyte Legacy</span>
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
