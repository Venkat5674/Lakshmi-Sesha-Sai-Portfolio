import { Award } from 'lucide-react';
import { portfolioData } from '../data/portfolioData.js';

export default function CertificatePreview({ certification, large = false }) {
  if (certification.certificateImage) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-soft)]">
        <img
          src={certification.certificateImage}
          alt={`${certification.name} certificate`}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] ${
        large ? 'p-5 sm:p-7' : 'p-3.5 sm:p-4'
      } flex flex-col justify-between transition-transform duration-500 ease-out group-hover:scale-[1.02]`}
      aria-label={`${certification.name} certificate visual`}
    >
      {/* Subtle radial parchment sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 82% 20%, rgba(var(--accent-rgb), 0.16), transparent 58%), radial-gradient(circle at 14% 85%, rgba(var(--accent-deep-rgb), 0.09), transparent 55%)',
        }}
      />

      {/* Fine double-lined inner certificate frame */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute ${
          large ? 'inset-3 sm:inset-4' : 'inset-2'
        } rounded-lg border border-[var(--border-strong)]`}
      />

      {/* Top Issuer Mark & Date */}
      <div className="relative z-10 flex items-center justify-between px-2 pt-1">
        <div className="flex items-center gap-2">
          <span
            className={`flex items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] font-display font-semibold text-[var(--accent-focal)] ${
              large ? 'h-9 w-9 text-base' : 'h-7 w-7 text-xs'
            }`}
          >
            {certification.issuerCode}
          </span>
          <span
            className={`font-mono tracking-wide text-[var(--text-secondary)] ${
              large ? 'text-xs' : 'text-[10px]'
            }`}
          >
            {certification.issuer}
          </span>
        </div>

        <span
          className={`font-mono text-[var(--text-muted)] ${
            large ? 'text-xs' : 'text-[10px]'
          }`}
        >
          {certification.date}
        </span>
      </div>

      {/* Center Certificate Typography */}
      <div className="relative z-10 my-auto px-3 text-center">
        <p
          className={`font-mono tracking-[0.16em] text-[var(--accent-focal)] ${
            large ? 'text-[11px] mb-2' : 'text-[9px] mb-1'
          }`}
        >
          CERTIFICATE OF COMPLETION
        </p>
        <p
          className={`font-display font-semibold leading-tight text-[var(--text-primary)] ${
            large ? 'text-2xl sm:text-3xl' : 'text-base sm:text-lg line-clamp-2'
          }`}
        >
          {certification.name}
        </p>
        <p
          className={`mt-1.5 font-display italic text-[var(--text-secondary)] ${
            large ? 'text-base sm:text-lg' : 'text-xs'
          }`}
        >
          Awarded to {portfolioData.personal.fullName}
        </p>
      </div>

      {/* Bottom Seal & Accent Line */}
      <div className="relative z-10 flex items-center justify-between px-2 pb-1">
        <div className="h-px w-16 sm:w-24 bg-[var(--border-strong)]" />
        <div
          className={`flex items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-soft)] text-[var(--accent-focal)] ${
            large ? 'h-9 w-9' : 'h-7 w-7'
          }`}
        >
          <Award className={large ? 'h-4 w-4' : 'h-3.5 w-3.5'} strokeWidth={1.6} />
        </div>
        <div className="h-px w-16 sm:w-24 bg-[var(--border-strong)]" />
      </div>
    </div>
  );
}
