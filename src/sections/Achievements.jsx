import { motion } from 'motion/react';
import { ArrowUpRight, Code2, Github, Linkedin } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import AchievementCard from '../components/AchievementCard.jsx';
import { portfolioData } from '../data/portfolioData.js';
import { EASE_EDITORIAL } from '../data/motionPresets.js';

const PLATFORM_ICONS = {
  github: Github,
  leetcode: Code2,
  linkedin: Linkedin,
};

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="py-24 sm:py-28 lg:py-32 border-t border-[var(--border-hairline)]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          kicker="05. Recognition & Coding Milestones"
          title="Verified honors and algorithmic consistency."
          subtitle="Hackathon awards, national developer rankings, and sustained Data Structures & Algorithms problem solving."
        />

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {portfolioData.achievements.map((item, idx) => (
            <AchievementCard key={item.id} achievement={item} index={idx} />
          ))}
        </div>

        {/* Verified Coding Profiles */}
        <div className="mt-16 pt-14 border-t border-[var(--border-hairline)]">
          <div className="mb-8">
            <p className="font-mono text-xs text-[var(--accent-deep)] dark:text-[var(--accent)] mb-2">
              Coding &amp; Engineering Profiles
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
              Where my code and problem solving live.
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {portfolioData.codingProfiles.map((profile, idx) => {
              const Icon = PLATFORM_ICONS[profile.id] || Code2;
              return (
                <motion.a
                  key={profile.id}
                  href={profile.url}
                  target="_blank"
                  rel="noreferrer"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE_EDITORIAL }}
                  className="neon-card group flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 hover:-translate-y-0.5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-soft)]/70 text-[var(--accent-deep)] dark:text-[var(--accent)]">
                        <Icon className="h-[18px] w-[18px]" strokeWidth={1.65} />
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-[var(--text-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--text-primary)]"
                        strokeWidth={1.6}
                      />
                    </div>

                    <h4 className="mt-5 font-display text-2xl font-semibold text-[var(--text-primary)]">
                      {profile.platform}
                    </h4>
                    <p className="mt-0.5 font-mono text-xs text-[var(--accent-deep)] dark:text-[var(--accent)]">
                      {profile.username}
                    </p>
                  </div>

                  <p className="mt-4 pt-4 border-t border-[var(--border-hairline)] text-sm text-[var(--text-secondary)]">
                    {profile.highlight}
                  </p>
                </motion.a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
