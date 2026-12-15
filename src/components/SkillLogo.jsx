import {
  Activity,
  BarChart3,
  Binary,
  BookOpen,
  Boxes,
  Braces,
  Cpu,
  Database,
  FileCode2,
  Flame,
  GitBranch,
  Globe,
  KeyRound,
  Lock,
  Mail,
  Network,
  Package,
  Radio,
  Send,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

export default function SkillLogo({ name }) {
  const iconClass = 'h-6 w-6';

  switch (name) {
    case 'Java':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={iconClass} aria-hidden="true">
          <path
            d="M8.5 16.5c3.5.7 7 .3 8.8-.8M7.8 19.2c4.2 1 8.5.6 10.7-.8M6 12.2h9.5a3 3 0 0 1 0 6H9.2a3.2 3.2 0 0 1-3.2-3.2v-2.8Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15.5 13.5h1.8a2 2 0 1 1 0 4h-1.8M10 9.5c-.8-1.1.8-2.2 0-3.5M13.2 9.2c-.8-1.1.8-2.2 0-3.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'JavaScript':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={iconClass} aria-hidden="true">
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="3.5"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M10.5 10.5v5.1a1.7 1.7 0 0 1-1.7 1.7 1.6 1.6 0 0 1-1.4-.8M16.8 11.4c-.3-.6-.9-.9-1.6-.9-1 0-1.6.5-1.6 1.3 0 .8.6 1.1 1.6 1.4 1.1.3 1.8.8 1.8 1.9 0 1.2-.9 2-2.2 2-1 0-1.9-.4-2.3-1.2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'Python':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={iconClass} aria-hidden="true">
          <path
            d="M12 3.5c-3.1 0-3.3 1.4-3.3 2.8v2h5.8v.8H7.2C5.2 9.1 4 10.3 4 12.6c0 2.3 1.1 3.4 2.7 3.4h1.6v-2.1c0-1.6 1.3-2.9 3-2.9h4c1.3 0 2.2-1 2.2-2.3V6.3C17.5 4.7 16.1 3.5 12 3.5Z"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinejoin="round"
          />
          <path
            d="M12 20.5c3.1 0 3.3-1.4 3.3-2.8v-2H9.5v-.8h7.3c2 0 3.2-1.2 3.2-3.5 0-2.3-1.1-3.4-2.7-3.4h-1.6v2.1c0 1.6-1.3 2.9-3 2.9h-4c-1.3 0-2.2 1-2.2 2.3v2.4c0 1.6 1.4 2.8 5.5 2.8Z"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinejoin="round"
          />
          <circle cx="10.2" cy="6.2" r="0.8" fill="currentColor" />
          <circle cx="13.8" cy="17.8" r="0.8" fill="currentColor" />
        </svg>
      );

    case 'React.js':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={iconClass} aria-hidden="true">
          <circle cx="12" cy="12" r="1.9" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="currentColor" strokeWidth="1.45" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(60 12 12)"
            stroke="currentColor"
            strokeWidth="1.45"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(120 12 12)"
            stroke="currentColor"
            strokeWidth="1.45"
          />
        </svg>
      );

    case 'Next.js':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={iconClass} aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M8.8 15.6V8.4l7.6 9.8M15.2 8.4v4.4"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'HTML5':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={iconClass} aria-hidden="true">
          <path
            d="M4.5 3.5h15l-1.4 15.2L12 20.5l-6.1-1.8L4.5 3.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M15.6 7.8H8.7l.3 3.6h6.2l-.4 4.2-2.8.8-2.8-.8-.2-1.8"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'CSS3':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={iconClass} aria-hidden="true">
          <path
            d="M4.5 3.5h15l-1.4 15.2L12 20.5l-6.1-1.8L4.5 3.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 7.8h7.1l-.4 3.6H9.6m5.4 0-.4 4.1-2.6.8-2.6-.8-.2-1.6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'Tailwind CSS':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={iconClass} aria-hidden="true">
          <path
            d="M6.8 10.6c.7-2.7 2.4-4.1 5.2-4.1 3.6 0 4.1 2.7 5.9 3.1 1.2.3 2.3-.1 3.1-1.3-.7 2.7-2.4 4.1-5.2 4.1-3.6 0-4.1-2.7-5.9-3.1-1.2-.3-2.3.1-3.1 1.3ZM3 15.8c.7-2.7 2.4-4.1 5.2-4.1 3.6 0 4.1 2.7 5.9 3.1 1.2.3 2.3-.1 3.1-1.3-.7 2.7-2.4 4.1-5.2 4.1-3.6 0-4.1-2.7-5.9-3.1-1.2-.3-2.3.1-3.1 1.3Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'Node.js':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={iconClass} aria-hidden="true">
          <path
            d="M12 2.8 20 7.4v9.2l-8 4.6-8-4.6V7.4L12 2.8Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 14.8V9.2l5 5.6V9.2"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'Express.js':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={iconClass} aria-hidden="true">
          <path
            d="M4 12.2h6.8c0-2.1-1.4-3.6-3.4-3.6-2 0-3.4 1.6-3.4 3.8 0 2.3 1.4 3.8 3.6 3.8 1.3 0 2.4-.5 3-1.4M13.5 9l6 7M19.5 9l-6 7"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'Spring Boot':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={iconClass} aria-hidden="true">
          <path
            d="M19.2 5.2C14.2 5.2 9.2 7.5 7 12c-1.4 2.8-.6 6.2 1.9 7.3 3.4 1.5 8.1-.1 10-4.3 1.2-2.7 1-6.7.3-9.8Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M5.2 19.2c3-2.9 6.6-5.2 10.6-7.2"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'Spring Security':
      return <ShieldCheck className={iconClass} strokeWidth={1.6} />;

    case 'Flask':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={iconClass} aria-hidden="true">
          <path
            d="M9.5 3.5h5M10.5 3.5v5.2L5.6 17.5a2 2 0 0 0 1.7 3h9.4a2 2 0 0 0 1.7-3l-4.9-8.8V3.5M7.5 15.2h9"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'Socket.io':
      return <Radio className={iconClass} strokeWidth={1.6} />;

    case 'PostgreSQL':
    case 'SQL':
    case 'DBMS':
      return <Database className={iconClass} strokeWidth={1.6} />;

    case 'Supabase PostgreSQL':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={iconClass} aria-hidden="true">
          <path
            d="M13.2 3.5 5.4 13.4h6.3l-.9 7.1 7.8-9.9h-6.3l.9-7.1Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'Cloud Firestore':
    case 'Firebase Hosting':
    case 'Firebase Auth':
      return <Flame className={iconClass} strokeWidth={1.6} />;

    case 'Prisma ORM':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={iconClass} aria-hidden="true">
          <path
            d="M11.6 3.5 5 15.8l4.5 4.7 9.5-3.2L11.6 3.5ZM11.6 3.5l-2.1 17"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'Google Gemini AI':
      return <Sparkles className={iconClass} strokeWidth={1.6} />;

    case 'JWT Authentication':
      return <KeyRound className={iconClass} strokeWidth={1.6} />;

    case 'RBAC':
      return <Lock className={iconClass} strokeWidth={1.6} />;

    case 'Recharts':
      return <BarChart3 className={iconClass} strokeWidth={1.6} />;

    case 'Scikit-learn':
      return <Activity className={iconClass} strokeWidth={1.6} />;

    case 'NLP':
      return <BookOpen className={iconClass} strokeWidth={1.6} />;

    case 'Nodemailer':
      return <Mail className={iconClass} strokeWidth={1.6} />;

    case 'Git':
      return <GitBranch className={iconClass} strokeWidth={1.6} />;

    case 'GitHub':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={iconClass} aria-hidden="true">
          <path
            d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'Docker':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={iconClass} aria-hidden="true">
          <path
            d="M4 13.5h15.5c-.5 3.6-3.2 6-7.8 6-4.5 0-7.4-2.2-7.7-6Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M7 13.5v-2.6h2.6v2.6m.4 0v-2.6h2.6v2.6m.4 0v-2.6h2.6v2.6M10 10.9V8.3h2.6v2.6M19.5 12.4c.9-.1 1.6-.6 1.9-1.3-.6-.4-1.4-.5-2.1-.2-.2-.7-.7-1.2-1.4-1.4-.3.8-.2 1.7.3 2.3"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'Postman':
      return <Send className={iconClass} strokeWidth={1.6} />;

    case 'Vercel':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={iconClass} aria-hidden="true">
          <path
            d="M12 4.5 20.5 19H3.5L12 4.5Z"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'Maven':
      return <Package className={iconClass} strokeWidth={1.6} />;

    case 'REST APIs':
      return <Globe className={iconClass} strokeWidth={1.6} />;

    case 'Object-Oriented Programming':
      return <Boxes className={iconClass} strokeWidth={1.6} />;

    case 'Data Structures & Algorithms':
      return <Binary className={iconClass} strokeWidth={1.6} />;

    case 'Operating Systems':
      return <Cpu className={iconClass} strokeWidth={1.6} />;

    case 'Computer Networks':
      return <Network className={iconClass} strokeWidth={1.6} />;

    default:
      return name.length % 2 === 0 ? (
        <FileCode2 className={iconClass} strokeWidth={1.6} />
      ) : (
        <Braces className={iconClass} strokeWidth={1.6} />
      );
  }
}
