import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Minus, Plus } from 'lucide-react';
import {
  CATEGORIES,
  type Engagement,
  type EngagementCategory,
} from '../data/portfolioData';
import {
  filterEngagements,
  getCategoryCounts,
  reconcileExpandedIds,
  toggleExpandedId,
} from '../utils/portfolioLogic';

interface SelectedWorkProps {
  engagements: Engagement[];
}

export function SelectedWork({ engagements }: SelectedWorkProps) {
  const [activeCategory, setActiveCategory] = useState<EngagementCategory>('All');
  const [expandedIds, setExpandedIds] = useState<string[]>(
    engagements[0] ? [engagements[0].id] : []
  );

  const counts = useMemo(
    () => getCategoryCounts(engagements, CATEGORIES),
    [engagements]
  );

  const visibleEngagements = useMemo(
    () => filterEngagements(engagements, activeCategory),
    [engagements, activeCategory]
  );

  const activeExpandedIds = useMemo(
    () => reconcileExpandedIds(expandedIds, visibleEngagements),
    [expandedIds, visibleEngagements]
  );

  const allExpanded =
    visibleEngagements.length > 0 &&
    activeExpandedIds.length === visibleEngagements.length;

  function handleCategoryChange(category: EngagementCategory) {
    setActiveCategory(category);
    const nextVisible = filterEngagements(engagements, category);
    setExpandedIds((prev) => {
      const preserved = reconcileExpandedIds(prev, nextVisible);
      if (preserved.length === 0 && nextVisible.length > 0) {
        return [nextVisible[0].id];
      }
      return preserved;
    });
  }

  function handleToggleRow(id: string) {
    setExpandedIds((prev) => toggleExpandedId(prev, id));
  }

  function handleToggleAll() {
    if (allExpanded) {
      setExpandedIds([]);
    } else {
      setExpandedIds(visibleEngagements.map((item) => item.id));
    }
  }

  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="max-w-[1220px] mx-auto px-6 sm:px-10 py-20 sm:py-28 scroll-mt-20"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12">
        <div className="max-w-xl">
          <h2
            id="selected-work-heading"
            className="font-display text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-[#11151C] dark:text-[#F3F5F8] [text-wrap:balance]"
          >
            Selected Work
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#525B6B] dark:text-[#9AA5B8]">
            Production pipelines, ERP audit analytics, and applied GenAI engagements delivered across enterprise environments.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div
            role="tablist"
            aria-label="Filter work by discipline"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-[#EEF1F6] dark:bg-[#141922]"
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleCategoryChange(category)}
                  className={`px-3.5 py-2 text-[13px] font-medium rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] dark:focus-visible:ring-[#7DA8E8] ${
                    isSelected
                      ? 'bg-[#FFFFFF] text-[#11151C] shadow-xs dark:bg-[#F3F5F8] dark:text-[#0B0D10]'
                      : 'text-[#525B6B] hover:text-[#11151C] dark:text-[#9AA5B8] dark:hover:text-[#F3F5F8]'
                  }`}
                >
                  {category}
                  <span className="ml-1.5 font-mono-tabular text-[11px] opacity-65">
                    {counts[category]}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleToggleAll}
            className="px-2 py-2 text-[13px] font-medium text-[#525B6B] hover:text-[#1E40AF] dark:text-[#9AA5B8] dark:hover:text-[#7DA8E8] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] dark:focus-visible:ring-[#7DA8E8] rounded-sm"
          >
            {allExpanded ? 'Collapse all' : 'Expand all'}
          </button>
        </div>
      </div>

      <div
        data-testid="engagements-list"
        className="border-t border-[#11151C]/[0.10] dark:border-[#F3F5F8]/[0.11]"
      >
        {visibleEngagements.map((item) => {
          const isExpanded = activeExpandedIds.includes(item.id);
          const panelId = `engagement-panel-${item.id}`;

          return (
            <article
              key={item.id}
              className="border-b border-[#11151C]/[0.10] dark:border-[#F3F5F8]/[0.11]"
            >
              <button
                type="button"
                aria-expanded={isExpanded}
                aria-controls={panelId}
                onClick={() => handleToggleRow(item.id)}
                className="group w-full text-left py-7 sm:py-9 flex items-start gap-6 sm:gap-10 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1E40AF] dark:focus-visible:ring-[#7DA8E8]"
              >
                <span className="font-mono-tabular text-[13px] pt-1 text-[#6E7787] dark:text-[#788396] group-hover:text-[#1E40AF] dark:group-hover:text-[#7DA8E8] transition-colors shrink-0">
                  {item.index}
                </span>

                <div className="flex-1 min-w-0 grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-8 items-baseline">
                  <div className="lg:col-span-7">
                    <h3 className="font-display text-xl sm:text-[23px] font-normal tracking-[-0.015em] text-[#11151C] dark:text-[#F3F5F8] group-hover:text-[#1E40AF] dark:group-hover:text-[#7DA8E8] transition-colors">
                      {item.title}
                    </h3>
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[13px] text-[#6E7787] dark:text-[#8E99AD]">
                      <span>{item.organization}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.domain}</span>
                    </div>
                    {!isExpanded && (
                      <p className="mt-2.5 max-w-[64ch] text-[14px] leading-relaxed text-[#525B6B] dark:text-[#9AA5B8]">
                        {item.summary}
                      </p>
                    )}
                  </div>

                  <p className="lg:col-span-5 text-[14px] leading-relaxed text-[#525B6B] dark:text-[#9AA5B8] lg:text-right">
                    {item.category}
                    <span className="mx-2 opacity-40" aria-hidden="true">
                      /
                    </span>
                    <span className="font-mono-tabular text-[13px]">
                      {item.period}
                    </span>
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="mt-1 inline-flex items-center justify-center w-8 h-8 rounded-full text-[#525B6B] dark:text-[#9AA5B8] group-hover:text-[#1E40AF] dark:group-hover:text-[#7DA8E8] transition-colors shrink-0"
                >
                  {isExpanded ? (
                    <Minus className="w-4 h-4" />
                  ) : (
                    <Plus className="w-4 h-4" />
                  )}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    id={panelId}
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="pl-11 sm:pl-[62px] pr-4 sm:pr-12 pb-9 sm:pb-11"
                  >
                    <p className="max-w-[68ch] text-[15px] sm:text-[16px] leading-[1.72] text-[#242B37] dark:text-[#D9E0EC]">
                      {item.description}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-[#6E7787] dark:text-[#8E99AD]">
                      <span className="font-medium text-[#11151C] dark:text-[#F3F5F8] mr-1">
                        Stack:
                      </span>
                      {item.technologies.map((tech, idx) => (
                        <span key={tech} className="inline-flex items-center gap-2">
                          <span>{tech}</span>
                          {idx < item.technologies.length - 1 && (
                            <span aria-hidden="true">·</span>
                          )}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </article>
          );
        })}
      </div>
    </section>
  );
}
