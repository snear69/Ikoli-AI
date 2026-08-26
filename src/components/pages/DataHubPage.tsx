import React, { useState } from 'react';
import type { PageView } from '../../types';
import { STATES_DATA, NATIONAL_SUMMARY, QUARTERLY_TRENDS } from '../../data/surveillanceData';
import { AskIkoliPanel } from '../AskIkoliPanel';
import { 
  TrendingDown, 
  Clock, 
  Calendar, 
  Download, 
  Filter
} from 'lucide-react';

export const DataHubPage: React.FC<{ setCurrentPage: (page: PageView) => void }> = ({ setCurrentPage }) => {
  const [selectedStateId, setSelectedStateId] = useState<string>('all');

  const currentState = STATES_DATA[selectedStateId] || STATES_DATA.all;

  // Custom South-East state map points coordinates (SVG viewBox 0 0 500 400)
  const stateCoordinates: Record<string, { x: number; y: number; label: string }> = {
    enugu: { x: 260, y: 150, label: 'Enugu' },
    ebonyi: { x: 330, y: 160, label: 'Ebonyi' },
    anambra: { x: 210, y: 190, label: 'Anambra' },
    abia: { x: 270, y: 240, label: 'Abia' },
    imo: { x: 230, y: 260, label: 'Imo' },
  };

  return (
    <div className="pt-28 pb-24 bg-[#FBF4EA] text-[#4A3225] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top Header Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6 pb-6 border-b border-terracotta/15">
          <div>
            <div className="inline-flex items-center gap-2 text-terracotta text-xs font-mono tracking-widest uppercase mb-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              <span>LIVE INTEROPERABILITY REPOSITORY • SOUTH-EAST ZONE</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-charcoal">
              Skin NTD Surveillance Intelligence
            </h1>
            <p className="text-xs sm:text-sm text-charcoal/60 font-mono mt-1">
              National Interoperable Skin NTD Registry • OpenHIM & DHIS2 Interoperability Layer
            </p>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-xs font-mono text-charcoal/70 bg-white px-3.5 py-2 rounded-xl border border-terracotta/20 shadow-sm">
              <Calendar className="w-3.5 h-3.5 text-terracotta" />
              <span>Updated: {currentState.lastUpdated}</span>
            </div>

            <button
              onClick={() => {
                alert("Authorized national surveillance summary downloaded in CSV format.");
              }}
              className="inline-flex items-center gap-1.5 bg-white hover:bg-cream-100 text-charcoal border border-terracotta/20 text-xs font-mono px-3.5 py-2 rounded-xl shadow-sm transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-terracotta" />
              <span className="hidden sm:inline">Export Dataset</span>
            </button>
          </div>
        </div>

        {/* State Selector Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8">
          <span className="text-xs font-mono uppercase text-charcoal/50 mr-2 flex items-center gap-1">
            <Filter className="w-3 h-3" /> Filter State:
          </span>
          {Object.values(STATES_DATA).map((st) => (
            <button
              key={st.id}
              onClick={() => setSelectedStateId(st.id)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                selectedStateId === st.id
                  ? 'bg-charcoal text-cream-100 shadow-md'
                  : 'bg-white text-charcoal/70 hover:text-charcoal border border-terracotta/15'
              }`}
            >
              {st.name.replace(' State', '').replace('National Pilot Overview (South-East)', 'All South-East')}
            </button>
          ))}
        </div>

        {/* Primary Metric KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-10">
          {/* Card 1: Leprosy Cases */}
          <div className="bg-white p-6 rounded-3xl border border-terracotta/20 shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-terracotta uppercase mb-1">
                <span>Leprosy Total</span>
                <span className="bg-terracotta/10 px-2 py-0.5 rounded text-[10px] font-semibold">Active</span>
              </div>
              <div className="font-serif text-3xl sm:text-4xl font-bold text-charcoal">
                {currentState.leprosyCases.toLocaleString()}
              </div>
            </div>
            <div className="pt-3 border-t border-cream-200 mt-4 text-[11px] font-mono text-charcoal/70 space-y-1">
              <div className="flex justify-between">
                <span>MB (Multibacillary):</span>
                <strong className="text-terracotta">{currentState.leprosyMB}</strong>
              </div>
              <div className="flex justify-between">
                <span>PB (Paucibacillary):</span>
                <strong className="text-charcoal">{currentState.leprosyPB}</strong>
              </div>
            </div>
          </div>

          {/* Card 2: Buruli Cases */}
          <div className="bg-white p-6 rounded-3xl border border-forest/20 shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-forest uppercase mb-1">
                <span>Buruli Ulcer Total</span>
                <span className="bg-forest-50 px-2 py-0.5 rounded text-[10px] font-semibold text-forest-600">IS2404 PCR</span>
              </div>
              <div className="font-serif text-3xl sm:text-4xl font-bold text-charcoal">
                {currentState.buruliCases.toLocaleString()}
              </div>
            </div>
            <div className="pt-3 border-t border-cream-200 mt-4 text-[11px] font-mono text-charcoal/70 space-y-1">
              <div className="flex justify-between">
                <span>Cat I (&lt;5cm Early):</span>
                <strong className="text-forest">{currentState.buruliCat1}</strong>
              </div>
              <div className="flex justify-between">
                <span>Cat II & III:</span>
                <strong className="text-charcoal">{currentState.buruliCat2 + currentState.buruliCat3}</strong>
              </div>
            </div>
          </div>

          {/* Card 3: Grade 2 Disability Rate */}
          <div className="bg-white p-6 rounded-3xl border border-gold/40 shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-gold-600 uppercase mb-1">
                <span>Grade 2 Disability (G2D)</span>
                <TrendingDown className="w-4 h-4 text-emerald-500" />
              </div>
              <div className="font-serif text-3xl sm:text-4xl font-bold text-charcoal">
                {currentState.leprosyG2D}%
              </div>
            </div>
            <div className="pt-3 border-t border-cream-200 mt-4 text-[11px] font-mono text-charcoal/70 space-y-1">
              <div className="flex justify-between">
                <span>WHO 2030 Target:</span>
                <strong className="text-emerald-600">&lt; 5.0%</strong>
              </div>
              <div className="flex justify-between">
                <span>Cure Success:</span>
                <strong className="text-charcoal">{currentState.leprosyCureRate}%</strong>
              </div>
            </div>
          </div>

          {/* Card 4: Laboratory Network & Turnaround */}
          <div className="bg-white p-6 rounded-3xl border border-terracotta/20 shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-charcoal/60 uppercase mb-1">
                <span>Lab Turnaround</span>
                <Clock className="w-3.5 h-3.5 text-terracotta" />
              </div>
              <div className="font-serif text-3xl sm:text-4xl font-bold text-charcoal">
                {currentState.avgLabTurnaroundDays} <span className="text-lg font-sans font-normal text-charcoal/60">Days</span>
              </div>
            </div>
            <div className="pt-3 border-t border-cream-200 mt-4 text-[11px] font-mono text-charcoal/70 space-y-1">
              <div className="flex justify-between">
                <span>Active Facilities:</span>
                <strong className="text-charcoal">{currentState.activeFacilities}</strong>
              </div>
              <div className="flex justify-between">
                <span>Sentinel Labs:</span>
                <strong className="text-terracotta">{currentState.sentinelLabs} Reference</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Main Grid: Interactive Map + Quarterly Trend + Ask Ikoli Chat */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          
          {/* Left Column: Interactive Map & Trends (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Interactive SVG South-East Map */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-terracotta/20 shadow-md">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-serif text-xl font-bold text-charcoal">South-East Pilot Surveillance Map</h3>
                  <p className="text-xs text-charcoal/60 font-mono">Click a state hotspot to filter telemetry</p>
                </div>
                <span className="text-xs font-mono px-2.5 py-1 rounded bg-cream-100 text-terracotta border border-terracotta/20">
                  {currentState.name}
                </span>
              </div>

              {/* Responsive SVG Map */}
              <div className="relative w-full aspect-[16/10] bg-[#FAF7F2] rounded-2xl border border-terracotta/15 flex items-center justify-center overflow-hidden">
                <svg viewBox="0 0 500 350" className="w-full h-full p-4">
                  {/* Nigeria Outline abstract boundary */}
                  <path
                    d="M 50 150 Q 150 40 300 50 Q 450 60 460 200 Q 420 320 250 330 Q 100 340 50 220 Z"
                    fill="#F5E8D3"
                    stroke="#EAD3B5"
                    strokeWidth="2"
                    opacity="0.5"
                  />

                  {/* South-East Cluster Highlight Area */}
                  <path
                    d="M 180 130 L 370 130 L 370 290 L 180 290 Z"
                    fill="rgba(201, 122, 74, 0.08)"
                    stroke="#C97A4A"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    rx="16"
                  />

                  {/* Connecting network lines between pilot state capitals */}
                  <line x1="260" y1="150" x2="330" y2="160" stroke="#C97A4A" strokeWidth="1.5" strokeOpacity="0.4" />
                  <line x1="260" y1="150" x2="210" y2="190" stroke="#C97A4A" strokeWidth="1.5" strokeOpacity="0.4" />
                  <line x1="210" y1="190" x2="230" y2="260" stroke="#C97A4A" strokeWidth="1.5" strokeOpacity="0.4" />
                  <line x1="230" y1="260" x2="270" y2="240" stroke="#C97A4A" strokeWidth="1.5" strokeOpacity="0.4" />
                  <line x1="270" y1="240" x2="330" y2="160" stroke="#C97A4A" strokeWidth="1.5" strokeOpacity="0.4" />

                  {/* State Hotspot Markers */}
                  {Object.entries(stateCoordinates).map(([key, coord]) => {
                    const isSelected = selectedStateId === key;
                    const st = STATES_DATA[key];
                    return (
                      <g
                        key={key}
                        onClick={() => setSelectedStateId(key)}
                        className="cursor-pointer group"
                      >
                        {/* Outer pulsating circle when selected */}
                        {isSelected && (
                          <circle
                            cx={coord.x}
                            cy={coord.y}
                            r="22"
                            fill="rgba(201, 122, 74, 0.25)"
                            className="animate-ping"
                          />
                        )}

                        {/* Base node circle */}
                        <circle
                          cx={coord.x}
                          cy={coord.y}
                          r={isSelected ? "14" : "10"}
                          fill={isSelected ? "#C97A4A" : "#3F5A3E"}
                          stroke="#FFFFFF"
                          strokeWidth="3"
                          className="transition-all duration-300 group-hover:scale-125"
                        />

                        {/* Text Label */}
                        <text
                          x={coord.x}
                          y={coord.y - 16}
                          textAnchor="middle"
                          fill="#2B1D15"
                          fontSize={isSelected ? "12" : "11"}
                          fontWeight={isSelected ? "bold" : "600"}
                          fontFamily="Plus Jakarta Sans, sans-serif"
                        >
                          {coord.label}
                        </text>

                        {/* Case count sub-pill */}
                        <rect
                          x={coord.x - 24}
                          y={coord.y + 12}
                          width="48"
                          height="16"
                          rx="8"
                          fill={isSelected ? "#2B1D15" : "#FFFFFF"}
                          stroke="#C97A4A"
                          strokeWidth="1"
                        />
                        <text
                          x={coord.x}
                          y={coord.y + 24}
                          textAnchor="middle"
                          fill={isSelected ? "#FAF4EA" : "#C97A4A"}
                          fontSize="9"
                          fontFamily="JetBrains Mono, monospace"
                          fontWeight="bold"
                        >
                          {st.leprosyCases + st.buruliCases}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-terracotta/20 text-[10px] font-mono text-charcoal/70">
                  <span>5 States • 38 Sentinel LGAs Active</span>
                </div>
              </div>
            </div>

            {/* Quarterly Trend Visualizer */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-terracotta/20 shadow-md">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-serif text-xl font-bold text-charcoal">Quarterly Surveillance Trends (2024–2026)</h3>
                  <p className="text-xs text-charcoal/60 font-mono">Case Detection Volumes & Grade 2 Disability Rate Decline</p>
                </div>
                <div className="flex items-center gap-3 text-xs font-mono">
                  <span className="flex items-center gap-1 text-terracotta">
                    <span className="w-2.5 h-2.5 rounded bg-terracotta"></span> Leprosy
                  </span>
                  <span className="flex items-center gap-1 text-forest">
                    <span className="w-2.5 h-2.5 rounded bg-forest"></span> Buruli
                  </span>
                </div>
              </div>

              {/* Bar Chart Visualization */}
              <div className="space-y-3">
                {QUARTERLY_TRENDS.slice(-6).map((q) => (
                  <div key={q.quarter} className="space-y-1">
                    <div className="flex justify-between text-xs font-mono text-charcoal/70">
                      <span className="font-semibold text-charcoal">{q.quarter}</span>
                      <span>
                        Leprosy: <strong>{q.leprosyCases}</strong> | Buruli: <strong>{q.buruliCases}</strong> | G2D: <strong className="text-emerald-600">{q.g2dRate}%</strong>
                      </span>
                    </div>

                    <div className="h-4 w-full bg-cream-100 rounded-full overflow-hidden flex gap-0.5 p-0.5">
                      <div
                        style={{ width: `${(q.leprosyCases / 1200) * 100}%` }}
                        className="bg-terracotta rounded-l-full h-full transition-all duration-500"
                        title={`Leprosy: ${q.leprosyCases}`}
                      ></div>
                      <div
                        style={{ width: `${(q.buruliCases / 1200) * 100}%` }}
                        className="bg-forest rounded-r-full h-full transition-all duration-500"
                        title={`Buruli: ${q.buruliCases}`}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Embedded Ask Ikoli Conversational Engine (5 cols) */}
          <div className="lg:col-span-5 h-full">
            <AskIkoliPanel className="min-h-[620px]" />
          </div>

        </div>

        {/* Validation Pipeline Summary Footer */}
        <div className="bg-charcoal text-cream-100 p-6 sm:p-8 rounded-3xl border border-gold/30 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-terracotta/20 border border-terracotta/40 flex items-center justify-center text-gold shrink-0">
              <Calendar className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif font-bold text-lg text-cream-100">National Data Verification Status</h4>
              <p className="text-xs text-cream-200/70 mt-0.5">
                {NATIONAL_SUMMARY.recordsSubmitted.toLocaleString()} records ingested • {NATIONAL_SUMMARY.recordsChecked.toLocaleString()} auto-checked • {NATIONAL_SUMMARY.recordsConfirmed.toLocaleString()} officially reconciled.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage('governance')}
              className="px-5 py-2.5 rounded-full bg-gold hover:bg-gold-500 text-charcoal font-semibold text-xs shadow-md transition-all"
            >
              Data Protection Charter
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
