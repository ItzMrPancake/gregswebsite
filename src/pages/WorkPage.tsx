import { useState } from 'react';
import { ArrowRight, Check, ChevronDown, ExternalLink, MapPin, Star } from 'lucide-react';
import { ResponsiveImage } from '../components/ResponsiveImage';
import {
  BUSINESS_INFO,
  LOCAL_PROJECTS,
  TREE_CARE_FAQS,
  type ProjectCategory,
} from '../data/siteData';
import type { PageRoute } from '../utils/validation';

interface WorkPageProps {
  onNavigate: (route: PageRoute) => void;
}

const FILTER_TABS: Array<{ id: ProjectCategory; label: string }> = [
  { id: 'all', label: 'All Projects' },
  { id: 'tree-removal', label: 'Tree Removal' },
  { id: 'crown-pruning', label: 'Trimming & Care' },
  { id: 'storm-cleanup', label: 'Storm Cleanup' },
  { id: 'stump-grinding', label: 'Stump Grinding' },
];

export function WorkPage({ onNavigate }: WorkPageProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const visibleProjects =
    activeCategory === 'all'
      ? LOCAL_PROJECTS
      : LOCAL_PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 lg:py-14 space-y-14">
      {/* Page Header & Segmented Filters */}
      <div className="space-y-6 pb-8 border-b border-[#DCE2DC]">
        <div className="space-y-3 max-w-3xl">
          <div className="text-xs font-medium text-[#1B4D3E]">
            Wichita Falls &amp; Wichita County Portfolio
          </div>
          <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.1] tracking-tight text-[#111C17] text-balance">
            Recent local tree work across Wichita Falls neighborhoods.
          </h1>
          <p className="text-base text-[#44524B]">
            From mature live oaks in Country Club to storm-damaged pecans near Faith Village and Burkburnett, inspect how we handle tight yards, heavy limbs, and complete site cleanup.
          </p>
        </div>

        {/* Interactive Filter Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            role="group"
            aria-label="Filter projects by service category"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EDF1ED] rounded-xl border border-[#DCE2DC]"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategory(tab.id)}
                  aria-pressed={isActive}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-white text-[#111C17] shadow-sm'
                      : 'text-[#44524B] hover:text-[#111C17]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="text-xs font-mono tabular-nums text-[#526058]">
            Showing {visibleProjects.length} of {LOCAL_PROJECTS.length} local jobs
          </div>
        </div>
      </div>

      {/* Filtered Project Grid */}
      <section aria-label="Local Project Gallery">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-testid="projects-grid">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="bg-white border border-[#DCE2DC] rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/10] bg-[#EDF1ED]">
                  <ResponsiveImage
                    src={project.image.src}
                    alt={project.image.alt}
                    className="w-full h-full object-cover"
                    fallbackLabel={project.title}
                  />
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#526058]">
                    <span className="font-semibold text-[#1B4D3E]">{project.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.neighborhood}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.species}</span>
                  </div>

                  <h2 className="font-display text-xl font-bold text-[#111C17]">
                    {project.title}
                  </h2>

                  <p className="text-sm leading-relaxed text-[#44524B]">
                    {project.summary}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-4 border-t border-[#EDF1ED] space-y-3">
                <div className="font-mono tabular-nums text-xs font-semibold text-[#111C17]">
                  Scope: {project.scopeMetric}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {project.highlights.map((item) => (
                    <div key={item} className="flex items-center gap-1.5 text-xs text-[#313D37]">
                      <Check className="w-3.5 h-3.5 text-[#1B4D3E] shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Verified Google Rating & Service Area Section */}
      <section className="bg-[#111C17] text-[#E6ECE7] rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#F59E0B]">
            <Star className="w-4 h-4 fill-[#F59E0B]" aria-hidden="true" />
            <span className="font-mono tabular-nums">{BUSINESS_INFO.rating} / 5.0</span>
            <span className="text-[#9FB0A5]">·</span>
            <span>{BUSINESS_INFO.reviewCount} Verified Google Reviews</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white text-balance">
            Read every review directly on our Google Maps listing.
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#B4C1B8] max-w-[56ch]">
            Rather than cherry-picking quotes, we link directly to our public Google Business profile so you can read all {BUSINESS_INFO.reviewCount} five-star homeowner reviews and see directions to {BUSINESS_INFO.fullAddress}.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#D97706] hover:bg-[#B45309] text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <MapPin className="w-4 h-4" aria-hidden="true" />
              <span>Open Google Maps Reviews</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#31473C] text-white hover:bg-[#1A2B23] text-sm font-medium transition-colors whitespace-nowrap"
            >
              <span>Request Free On-Site Quote</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#192821] border border-[#293D33] rounded-xl p-6 space-y-4">
          <h3 className="font-display text-lg font-bold text-white">
            Texoma Communities Covered
          </h3>
          <p className="text-xs text-[#9FB0A5]">
            Dispatched daily from {BUSINESS_INFO.fullAddress} across Wichita County &amp; Archer County:
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-[#E6ECE7]">
            {BUSINESS_INFO.serviceAreas.map((town) => (
              <span key={town} className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#F59E0B]" aria-hidden="true" />
                <span>{town}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Common Questions */}
      <section className="space-y-6">
        <div className="space-y-1.5">
          <h2 className="font-display text-2xl font-bold text-[#111C17]">
            Common Wichita Falls Tree Care Questions
          </h2>
          <p className="text-sm text-[#526058]">
            Straight answers about estimates, cleanup, oak pruning timing, and stump depth.
          </p>
        </div>

        <div className="bg-white border border-[#DCE2DC] rounded-2xl divide-y divide-[#E6ECE7]">
          {TREE_CARE_FAQS.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-[#F7F8F6] transition-colors"
                >
                  <span className="font-display text-base font-semibold text-[#111C17]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#526058] shrink-0 transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm leading-relaxed text-[#44524B]">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
