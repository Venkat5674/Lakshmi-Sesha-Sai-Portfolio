import { useState } from 'react';
import { motion } from 'motion/react';
import SectionHeading from '../components/SectionHeading.jsx';
import SkillCard from '../components/SkillCard.jsx';
import { portfolioData } from '../data/portfolioData.js';
import { EASE_EDITORIAL } from '../data/motionPresets.js';

const FILTER_GROUPS = [
  { id: 'all', label: 'All Disciplines' },
  {
    id: 'fullstack',
    label: 'Full-Stack Web',
    categories: [
      'Programming Languages',
      'Frontend Development',
      'Backend Development',
      'Databases & ORM',
    ],
  },
  {
    id: 'ai-tools',
    label: 'AI, Security & Tooling',
    categories: ['Frameworks, AI & Security', 'Tools & Platforms'],
  },
  {
    id: 'foundations',
    label: 'CS Foundations',
    categories: ['Core CS Foundations'],
  },
];

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState('all');

  const activeGroup = FILTER_GROUPS.find((g) => g.id === activeFilter);
  const visibleCategories =
    activeFilter === 'all' || !activeGroup?.categories
      ? portfolioData.skills
      : portfolioData.skills.filter((group) =>
          activeGroup.categories.includes(group.category)
        );

  return (
    <section
      id="skills"
      className="py-20 sm:py-24 lg:py-28 border-t border-[var(--border-hairline)]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-12">
          <div className="max-w-2xl">
            <SectionHeading
              kicker="03. Technical Capabilities"
              title="Tools, languages, and foundations I ship with."
              subtitle="Organized by discipline across full-stack MERN development, Java Spring Boot backends, relational databases, and applied AI."
              compact
            />
          </div>

          {/* Functional Segmented Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter skill disciplines"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1.5 w-full sm:w-auto self-start lg:mb-10"
          >
            {FILTER_GROUPS.map((group) => {
              const isSelected = activeFilter === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(group.id)}
                  className={`flex-1 sm:flex-initial rounded-lg px-3 sm:px-3.5 py-2 min-h-[38px] text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-[var(--accent-focal)] text-[var(--accent-contrast)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {group.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Each Skill Type with Heading + Grid of Icon Cards */}
        <div className="space-y-12">
          {visibleCategories.map((group, groupIndex) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
            >
              <div className="flex items-baseline justify-between gap-4 pb-3.5 mb-5 border-b border-[var(--border-hairline)]">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs text-[var(--accent-deep)] dark:text-[var(--accent)] tabular-nums">
                    0{groupIndex + 1}
                  </span>
                  <h3 className="font-display text-2xl sm:text-[1.7rem] font-semibold text-[var(--text-primary)]">
                    {group.category}
                  </h3>
                </div>
                <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums whitespace-nowrap shrink-0">
                  {group.items.length} {group.items.length === 1 ? 'skill' : 'skills'}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                {group.items.map((skill, idx) => (
                  <SkillCard key={skill} name={skill} index={idx} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
