import { motion } from 'motion/react';
import type {
  CredentialEntry,
  EducationEntry,
  ExperienceRole,
} from '../data/portfolioData';

interface ExperienceSectionProps {
  experience: ExperienceRole[];
  education: EducationEntry[];
  credentials: CredentialEntry[];
}

export function ExperienceSection({
  experience,
  education,
  credentials,
}: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="max-w-[1220px] mx-auto px-6 sm:px-10 py-20 sm:py-28 scroll-mt-20"
    >
      {/* Career Experience */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <h2
              id="experience-heading"
              className="font-display text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-[#11151C] dark:text-[#F3F5F8] [text-wrap:balance]"
            >
              Experience
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#525B6B] dark:text-[#9AA5B8] max-w-xs">
              Four-plus years building analytical data systems across consulting, consumer platforms, and cloud infrastructure in Mumbai.
            </p>
          </div>
        </div>

        <div className="lg:col-span-8 divide-y divide-[#11151C]/[0.10] dark:divide-[#F3F5F8]/[0.11] border-t border-b border-[#11151C]/[0.10] dark:border-[#F3F5F8]/[0.11]">
          {experience.map((role, idx) => (
            <motion.article
              key={role.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="py-8 sm:py-10 first:pt-8"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <div>
                  <h3 className="font-display text-2xl font-normal tracking-[-0.015em] text-[#11151C] dark:text-[#F3F5F8]">
                    {role.company}
                  </h3>
                  <p className="mt-1 text-[15px] font-medium text-[#1E40AF] dark:text-[#7DA8E8]">
                    {role.progression}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-[13px] text-[#6E7787] dark:text-[#8E99AD] sm:text-right shrink-0">
                  <span className="font-mono-tabular">{role.period}</span>
                  <span aria-hidden="true">·</span>
                  <span>{role.location}</span>
                </div>
              </div>

              <ul className="mt-6 space-y-3.5 text-[15px] leading-[1.7] text-[#353D4B] dark:text-[#C8D1DF]">
                {role.highlights.map((point, pointIdx) => (
                  <li key={`${role.id}-h-${pointIdx}`} className="max-w-[68ch]">
                    {point}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Education & Recognition */}
      <div className="mt-24 sm:mt-32 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-4">
          <h3 className="font-display text-2xl sm:text-3xl font-normal tracking-[-0.02em] text-[#11151C] dark:text-[#F3F5F8]">
            Education &amp; Recognition
          </h3>
        </div>

        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-16">
          <div>
            <h4 className="text-[13px] font-medium text-[#6E7787] dark:text-[#8E99AD] pb-4 border-b border-[#11151C]/[0.10] dark:border-[#F3F5F8]/[0.11]">
              Education
            </h4>
            <div className="divide-y divide-[#11151C]/[0.08] dark:divide-[#F3F5F8]/[0.08]">
              {education.map((edu) => (
                <div key={edu.id} className="py-5">
                  <p className="text-[16px] font-medium text-[#11151C] dark:text-[#F3F5F8]">
                    {edu.credential}
                  </p>
                  <p className="mt-1 text-[14px] text-[#525B6B] dark:text-[#9AA5B8]">
                    {edu.institution}
                  </p>
                  <p className="mt-1.5 font-mono-tabular text-[12px] text-[#6E7787] dark:text-[#8E99AD]">
                    {edu.period} · {edu.location}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-[13px] font-medium text-[#6E7787] dark:text-[#8E99AD] pb-4 border-b border-[#11151C]/[0.10] dark:border-[#F3F5F8]/[0.11]">
              Certifications &amp; Awards
            </h4>
            <div className="divide-y divide-[#11151C]/[0.08] dark:divide-[#F3F5F8]/[0.08]">
              {credentials.map((cred) => (
                <div key={cred.id} className="py-5">
                  <p className="text-[16px] font-medium text-[#11151C] dark:text-[#F3F5F8]">
                    {cred.title}
                  </p>
                  <p className="mt-1 text-[13px] text-[#6E7787] dark:text-[#8E99AD]">
                    {cred.issuer} · {cred.type}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
