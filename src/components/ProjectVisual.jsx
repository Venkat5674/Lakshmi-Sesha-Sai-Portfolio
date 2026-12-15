export default function ProjectVisual({ type, title }) {
  const baseClasses =
    'relative h-full min-h-[200px] sm:min-h-[220px] lg:min-h-[245px] w-full overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-soft)]/70 p-4 sm:p-5 flex flex-col justify-between transition-transform duration-500 ease-out group-hover:scale-[1.02]';

  if (type === 'civic-pulse') {
    return (
      <div className={baseClasses} aria-label={`${title} system architecture preview`}>
        <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
          <span>Gemini Vision Triage</span>
          <span>PostgreSQL · Socket.io</span>
        </div>

        <div className="my-3 space-y-2">
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-[var(--text-primary)]">
                Image &amp; Severity Classification
              </span>
              <span className="font-mono text-[10px] text-[var(--accent-deep)] dark:text-[var(--accent)]">
                Vision AI
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2">
              <p className="font-mono text-[10px] text-[var(--text-muted)]">
                Duplicate Check
              </p>
              <p className="mt-0.5 text-xs font-medium text-[var(--text-primary)]">
                Geo + Text Score
              </p>
            </div>
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2">
              <p className="font-mono text-[10px] text-[var(--text-muted)]">
                Access Control
              </p>
              <p className="mt-0.5 text-xs font-medium text-[var(--text-primary)]">
                3-Tier JWT RBAC
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-2.5 text-[11px] font-mono text-[var(--text-muted)]">
          <span>Prisma Audit Logs</span>
          <span>Vercel</span>
        </div>
      </div>
    );
  }

  if (type === 'volunteer-hub') {
    return (
      <div className={baseClasses} aria-label={`${title} system architecture preview`}>
        <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
          <span>MVC REST Architecture</span>
          <span>JWT · RBAC</span>
        </div>

        <div className="my-3 space-y-2">
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5 space-y-1.5 font-mono text-[11px] text-[var(--text-primary)]">
            <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-1">
              <span>GET /api/opportunities</span>
              <span className="text-[var(--text-muted)]">Public</span>
            </div>
            <div className="flex items-center justify-between">
              <span>POST /api/applications</span>
              <span className="text-[var(--text-muted)]">Auth</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center">
            {['React UI', 'Express MVC', 'PostgreSQL'].map((node) => (
              <div
                key={node}
                className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] py-2 px-1.5 text-[11px] font-medium text-[var(--text-primary)]"
              >
                {node}
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-2.5 text-[11px] font-mono text-[var(--text-muted)]">
          <span>Postman Validated</span>
          <span>Cloud Deployed</span>
        </div>
      </div>
    );
  }

  if (type === 'bus-reservation') {
    return (
      <div className={baseClasses} aria-label={`${title} backend architecture preview`}>
        <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
          <span>Java Spring Boot</span>
          <span>Spring Security</span>
        </div>

        <div className="my-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-3 space-y-2 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-medium text-[var(--text-primary)]">
              JWT Filter Chain
            </span>
            <span className="font-mono text-[10px] text-[var(--accent-deep)] dark:text-[var(--accent)]">
              RBAC
            </span>
          </div>
          <div className="h-px bg-[var(--border-hairline)]" />
          <div className="flex items-center justify-between">
            <span className="font-medium text-[var(--text-primary)]">
              Route Search &amp; Auth APIs
            </span>
            <span className="font-mono text-[10px] text-[var(--text-muted)]">
              OOP Domain
            </span>
          </div>
          <div className="h-px bg-[var(--border-hairline)]" />
          <div className="flex items-center justify-between">
            <span className="font-medium text-[var(--text-primary)]">
              PostgreSQL Relations
            </span>
            <span className="font-mono text-[10px] text-[var(--text-muted)]">
              SQL Schema
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-2.5 text-[11px] font-mono text-[var(--text-muted)]">
          <span>Exception Handling</span>
          <span>Render</span>
        </div>
      </div>
    );
  }

  if (type === 'youtube-analyzer') {
    return (
      <div className={baseClasses} aria-label={`${title} sentiment analytics preview`}>
        <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
          <span>Python · Flask</span>
          <span>Gemini + YouTube API</span>
        </div>

        <div className="my-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 space-y-3">
          <div className="grid grid-cols-2 gap-3 border-b border-[var(--border-hairline)] pb-2.5">
            <div>
              <p className="font-mono text-[10px] text-[var(--text-muted)]">
                Comments
              </p>
              <p className="font-display text-2xl font-semibold tabular-nums text-[var(--text-primary)]">
                10,000+
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] text-[var(--text-muted)]">
                Accuracy
              </p>
              <p className="font-display text-2xl font-semibold tabular-nums text-[var(--accent-deep)] dark:text-[var(--accent)]">
                90%
              </p>
            </div>
          </div>

          <div className="space-y-1.5">
            {[
              { label: 'Positive', width: '74%' },
              { label: 'Neutral', width: '48%' },
            ].map((bar) => (
              <div key={bar.label} className="flex items-center gap-2.5 text-[11px] text-[var(--text-secondary)]">
                <span className="w-12 shrink-0">{bar.label}</span>
                <div className="h-1.5 flex-1 rounded-full bg-[var(--bg-soft)] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[var(--accent-deep)] dark:bg-[var(--accent)]"
                    style={{ width: bar.width }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-2.5 text-[11px] font-mono text-[var(--text-muted)]">
          <span>Sentiment Filters</span>
          <span>Analytics Dashboard</span>
        </div>
      </div>
    );
  }

  return (
    <div className={baseClasses} aria-label={`${title} analytics dashboard preview`}>
      <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
        <span>React · Recharts</span>
        <span>Firebase · Firestore</span>
      </div>

      <div className="my-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 space-y-2.5">
        <div className="flex items-baseline justify-between">
          <p className="text-xs font-medium text-[var(--text-primary)]">
            Daily Allocation &amp; Focus Rhythm
          </p>
          <span className="font-mono text-[10px] text-[var(--accent-deep)] dark:text-[var(--accent)]">
            24h Guard
          </span>
        </div>

        <svg
          viewBox="0 0 260 74"
          className="w-full h-16"
          fill="none"
          aria-hidden="true"
        >
          {[18, 44, 68].map((y) => (
            <line
              key={y}
              x1="0"
              y1={y}
              x2="260"
              y2={y}
              stroke="var(--border-hairline)"
              strokeDasharray="3 4"
            />
          ))}
          {[
            { x: 16, h: 36 },
            { x: 52, h: 52 },
            { x: 88, h: 44 },
            { x: 124, h: 64 },
            { x: 160, h: 48 },
            { x: 196, h: 58 },
            { x: 232, h: 40 },
          ].map((col, idx) => (
            <rect
              key={idx}
              x={col.x}
              y={70 - col.h}
              width="18"
              height={col.h}
              rx="4"
              fill={idx === 3 ? 'var(--accent-focal)' : 'var(--accent)'}
              fillOpacity={idx === 3 ? '0.95' : '0.42'}
            />
          ))}
        </svg>
      </div>

      <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-2.5 text-[11px] font-mono text-[var(--text-muted)]">
        <span>Productivity Trends</span>
        <span>Cloud Synced</span>
      </div>
    </div>
  );
}
