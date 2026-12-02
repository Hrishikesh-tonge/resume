import { motion } from 'motion/react';
import type { CapabilityGroup } from '../data/portfolioData';

interface CapabilitiesSectionProps {
  capabilities: CapabilityGroup[];
}

export function CapabilitiesSection({ capabilities }: CapabilitiesSectionProps) {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="max-w-[1220px] mx-auto px-6 sm:px-10 py-20 sm:py-28 scroll-mt-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-4">
          <h2
            id="capabilities-heading"
            className="font-display text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-[#11151C] dark:text-[#F3F5F8] [text-wrap:balance]"
          >
            Capabilities
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#525B6B] dark:text-[#9AA5B8] max-w-xs">
            Core languages, cloud data platforms, ERP audit domains, and retrieval-augmented AI tooling used in production.
          </p>
        </div>

        <div className="lg:col-span-8 border-t border-[#11151C]/[0.10] dark:border-[#F3F5F8]/[0.11]">
          {capabilities.map((group, idx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.38,
                delay: idx * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group py-6 sm:py-7 border-b border-[#11151C]/[0.10] dark:border-[#F3F5F8]/[0.11] grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
            >
              <h3 className="sm:col-span-4 text-[14px] font-medium text-[#6E7787] dark:text-[#8E99AD] group-hover:text-[#1E40AF] dark:group-hover:text-[#7DA8E8] transition-colors">
                {group.label}
              </h3>

              <p className="sm:col-span-8 text-[15px] sm:text-[16px] leading-relaxed text-[#11151C] dark:text-[#EEF2F8]">
                {group.items.map((item, itemIdx) => (
                  <span key={`${group.id}-${item}-${itemIdx}`}>
                    <span>{item}</span>
                    {itemIdx < group.items.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="mx-2.5 text-[#11151C]/28 dark:text-[#F3F5F8]/28"
                      >
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
