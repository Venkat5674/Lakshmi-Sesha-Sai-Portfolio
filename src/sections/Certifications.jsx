import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Building2, Calendar, FileText, ShieldCheck, User, X } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import CertificationCard from '../components/CertificationCard.jsx';
import CertificatePreview from '../components/CertificatePreview.jsx';
import { portfolioData } from '../data/portfolioData.js';
import { EASE_EDITORIAL } from '../data/motionPresets.js';

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    if (!selectedCert) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedCert(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedCert]);

  return (
    <section
      id="certifications"
      className="py-20 sm:py-24 lg:py-28 border-t border-[var(--border-hairline)] bg-[var(--bg-section-alt)]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          kicker="06. Credentials"
          title="Certifications & platform credentials."
          subtitle="Select any certificate card to view its complete credential details and competencies."
          compact
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {portfolioData.certifications.map((cert, index) => (
            <CertificationCard
              key={cert.id}
              certification={cert}
              index={index}
              onSelect={setSelectedCert}
            />
          ))}
        </div>
      </div>

      {/* Certification Detail Pop-Up Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedCert.name} certificate details`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
              onClick={(e) => e.stopPropagation()}
              className="relative my-auto w-full max-w-2xl rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate details"
                className="absolute right-5 top-5 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Certificate Header */}
              <p className="font-mono text-xs text-[var(--accent-deep)] dark:text-[var(--accent)] pr-12">
                {selectedCert.credentialType}
              </p>
              <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-[var(--text-primary)] pr-10">
                {selectedCert.name}
              </h3>

              {/* Enlarged Certificate Artwork / Image */}
              <div className="mt-5">
                <CertificatePreview certification={selectedCert} large />
              </div>

              {/* Metadata Grid */}
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3 border-y border-[var(--border-hairline)] py-4 text-sm">
                <div>
                  <p className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-muted)]">
                    <Building2 className="h-3.5 w-3.5 text-[var(--accent)]" />
                    Issuing Organization
                  </p>
                  <p className="mt-1 font-medium text-[var(--text-primary)]">
                    {selectedCert.issuer}
                  </p>
                </div>

                <div>
                  <p className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-muted)]">
                    <Calendar className="h-3.5 w-3.5 text-[var(--accent)]" />
                    Issue Date
                  </p>
                  <p className="mt-1 font-medium text-[var(--text-primary)]">
                    {selectedCert.date}
                  </p>
                </div>

                <div>
                  <p className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-muted)]">
                    <User className="h-3.5 w-3.5 text-[var(--accent)]" />
                    Recipient
                  </p>
                  <p className="mt-1 font-medium text-[var(--text-primary)]">
                    {portfolioData.personal.shortName}
                  </p>
                </div>
              </div>

              {/* Summary & Key Competencies */}
              <div className="mt-5 space-y-4">
                <div>
                  <p className="font-mono text-[11px] text-[var(--text-muted)] mb-1.5">
                    Credential Overview
                  </p>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {selectedCert.focus}
                  </p>
                </div>

                {selectedCert.competencies?.length > 0 && (
                  <div>
                    <p className="font-mono text-[11px] text-[var(--text-muted)] mb-2">
                      Core Competencies Covered
                    </p>
                    <ul className="space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {selectedCert.competencies.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 rounded-full bg-[var(--accent)] shrink-0"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Verification Source & Resume Link */}
              <div className="mt-6 pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-4">
                <div className="inline-flex items-center gap-2 text-xs text-[var(--text-muted)]">
                  <ShieldCheck className="h-4 w-4 text-[var(--accent)] shrink-0" strokeWidth={1.65} />
                  <span>{selectedCert.source}</span>
                </div>

                <a
                  href={portfolioData.personal.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-deep)] dark:text-[var(--accent)] hover:underline underline-offset-4 whitespace-nowrap"
                >
                  <FileText className="h-3.5 w-3.5" strokeWidth={1.65} />
                  View Resume PDF
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
