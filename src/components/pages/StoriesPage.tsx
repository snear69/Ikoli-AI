import React, { useState } from 'react';
import type { PageView, FieldStory } from '../../types';
import { FIELD_STORIES } from '../../data/surveillanceData';
import { HeartHandshake, MapPin, Clock, ArrowRight, Quote, X } from 'lucide-react';

export const StoriesPage: React.FC<{ setCurrentPage: (page: PageView) => void }> = ({ setCurrentPage }) => {
  const [selectedStory, setSelectedStory] = useState<FieldStory | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Health Worker', 'Dignity', 'Laboratory'];

  const filteredStories = selectedCategory === 'All'
    ? FIELD_STORIES
    : FIELD_STORIES.filter((s) => s.category === selectedCategory);

  return (
    <div className="pt-28 pb-24 bg-[#FBF4EA] text-[#4A3225] min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header Eyebrow */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-terracotta text-xs font-mono tracking-widest uppercase mb-3 bg-terracotta/10 px-3.5 py-1 rounded-full border border-terracotta/20">
            <HeartHandshake className="w-3.5 h-3.5" />
            <span>HUMAN & COMMUNITY VOICES</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl font-medium tracking-tight text-charcoal leading-tight">
            The People Behind the Numbers.
          </h1>
          <p className="mt-5 text-charcoal/70 text-base sm:text-lg font-light leading-relaxed">
            Not clinical case records, but lived human stories from the frontline health workers, communities, and families rewriting the story of skin NTDs in Nigeria.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex justify-center gap-2 mb-12 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-charcoal text-cream-100 shadow-md'
                  : 'bg-white text-charcoal/70 hover:text-charcoal border border-terracotta/15'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Stories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {filteredStories.map((story) => (
            <article
              key={story.id}
              className="bg-white rounded-3xl overflow-hidden border border-terracotta/20 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-56 overflow-hidden bg-charcoal-800">
                  <img
                    src={story.image}
                    alt={story.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-95"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="text-[10px] font-mono uppercase bg-terracotta text-white px-2.5 py-1 rounded-full font-semibold shadow-sm">
                      {story.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-3 text-[11px] font-mono text-charcoal/50 mb-2">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-terracotta" />
                      {story.location}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {story.readTime}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl font-bold text-charcoal mb-2 group-hover:text-terracotta transition-colors">
                    {story.title}
                  </h3>

                  <p className="text-xs text-charcoal/60 font-mono mb-3">{story.subtitle}</p>

                  <p className="text-xs sm:text-sm text-charcoal/80 leading-relaxed line-clamp-3">
                    {story.summary}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0">
                <button
                  onClick={() => setSelectedStory(story)}
                  className="w-full inline-flex items-center justify-center gap-2 bg-cream-100 hover:bg-terracotta hover:text-white text-charcoal text-xs font-semibold py-2.5 rounded-full border border-terracotta/20 transition-all duration-200"
                >
                  <span>Read Full Field Narrative</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Story Modal View */}
        {selectedStory && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
            <div className="bg-[#FAF7F2] rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-terracotta/30 shadow-2xl p-6 sm:p-10 relative">
              <button
                onClick={() => setSelectedStory(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-charcoal/10 hover:bg-charcoal/20 text-charcoal transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="inline-flex items-center gap-2 text-terracotta text-xs font-mono tracking-widest uppercase mb-2">
                <span>{selectedStory.category} • {selectedStory.location}</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal mb-2">
                {selectedStory.title}
              </h2>
              <p className="text-sm font-mono text-charcoal/60 mb-6">{selectedStory.subtitle}</p>

              <div className="relative rounded-2xl overflow-hidden mb-6 h-64 bg-charcoal-900">
                <img
                  src={selectedStory.image}
                  alt={selectedStory.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-4 rounded-2xl bg-terracotta/10 border-l-4 border-terracotta text-charcoal font-serif italic text-sm mb-6 flex items-start gap-3">
                <Quote className="w-6 h-6 text-terracotta shrink-0 opacity-70" />
                <p>"{selectedStory.quote}"</p>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-charcoal/80 leading-relaxed font-sans">
                {selectedStory.fullStory.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-terracotta/20 flex items-center justify-between text-xs font-mono text-charcoal/60">
                <span>Narrated by: <strong>{selectedStory.author}</strong> ({selectedStory.role})</span>
                <button
                  onClick={() => setSelectedStory(null)}
                  className="px-5 py-2 bg-charcoal text-cream-100 rounded-full font-semibold hover:bg-terracotta transition-colors"
                >
                  Close Story
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Bottom CTA */}
        <div className="text-center pt-8 border-t border-terracotta/15">
          <button
            onClick={() => setCurrentPage('data')}
            className="inline-flex items-center gap-2 bg-terracotta hover:bg-terracotta-500 text-white font-semibold px-8 py-3.5 rounded-full shadow-lg transition-all"
          >
            <span>Explore the Verified Surveillance Data</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
