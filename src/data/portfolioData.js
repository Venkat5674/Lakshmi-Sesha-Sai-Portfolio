export const portfolioData = {
  personal: {
    fullName: 'Maddineni Lakshmi Sesha Sai',
    shortName: 'Sesha Sai',
    monogram: 'LS',
    greeting: "Hello, I'm",
    role: 'Software Engineer & Full-Stack Developer',
    headline: 'Crafting resilient full-stack systems and AI-powered web experiences.',
    oneLineBio:
      'Building scalable MERN, Java Spring Boot, and AI-integrated web applications with clean architecture and thoughtful design.',
    heroSummary:
      'Computer Science graduate specializing in React, Node.js, Java Spring Boot, and PostgreSQL—combining secure backend architecture with responsive, thoughtful user interfaces.',
    profileImage: '/assets/aistudio/portfolio_image_9ace87b5.jpeg',
    profileImageDark: '/assets/aistudio/dark_theme_45646776.jpeg',
    availability: 'Open to Software Developer, Full-Stack, MERN & Java Backend roles',
    location: 'Hyderabad, Telangana, India',
    email: 'maddinenilakshmiseshasai@gmail.com',
    phone: '+91 9390970271',
    resumeUrl: '/assets/aistudio/Maddineni_Lakshmi_Sesha_Sai_Resume__4__e65db700.pdf',
    socials: {
      github: {
        label: 'GitHub',
        username: 'SeshaSai07',
        url: 'https://github.com/SeshaSai07',
      },
      linkedin: {
        label: 'LinkedIn',
        username: 'lakshmi-sesha-sai-maddineni',
        url: 'https://www.linkedin.com/in/lakshmi-sesha-sai-maddineni-688648257/',
      },
      leetcode: {
        label: 'LeetCode',
        username: 'maddinenisesha07',
        url: 'https://leetcode.com/u/maddinenisesha07/',
      },
    },
  },

  navLinks: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'contact', label: 'Contact' },
  ],

  heroMetrics: [
    { value: '200+', label: 'DSA Problems Solved on LeetCode' },
    { value: 'Top 100', label: 'ServiceNow Challenge (5,000+ Devs)' },
    { value: '8.12', label: 'B.Tech CSE CGPA (Out of 10.0)' },
    { value: '4', label: 'Verified Industry Certifications' },
  ],

  about: {
    kicker: '01. About',
    title: 'Engineering with structure, clarity, and real-world purpose.',
    lead:
      'From a Diploma in Computer Science to a B.Tech in CSE, I have built a strong foundation across OOP, Data Structures & Algorithms, DBMS, and scalable API engineering.',
    paragraphs: [
      'Working across the MERN stack and Java Spring Boot, I build applications from the data model upward—pairing clean MVC backends, JWT authentication, and RBAC with responsive React and Tailwind CSS interfaces.',
      'My recent projects combine software engineering with applied AI—such as Google Gemini Vision civic complaint triage and large-scale sentiment analytics—while I continue sharpening DSA and system design for an entry-level Software Developer role.',
    ],
    focusAreas: [
      {
        title: 'Secure Backend Architecture',
        description:
          'RESTful APIs, MVC layering, JWT auth, Spring Security, RBAC workflows, and PostgreSQL modeling.',
      },
      {
        title: 'Responsive Frontend Craft',
        description:
          'Modular React and Next.js interfaces styled with Tailwind CSS, clean state flow, and accessible UX.',
      },
      {
        title: 'Applied AI Integration',
        description:
          'Combining deterministic backend services with Google Gemini Vision AI, NLP pipelines, and analytics dashboards.',
      },
    ],
    askMeAbout: ['React', 'Java & Spring Boot', 'Node.js & Express', 'REST APIs & RBAC', 'PostgreSQL', 'AI-Powered Web Apps'],
  },

  education: [
    {
      id: 'btech',
      degree: 'B.Tech in Computer Science & Engineering',
      institution: 'KKR & KSR Institute of Technology & Sciences',
      location: 'Guntur, Andhra Pradesh',
      period: '2022 – May 2025',
      scoreLabel: 'CGPA',
      scoreValue: '8.12 / 10.0',
      highlights:
        'Focused on Data Structures & Algorithms, Database Management Systems, Operating Systems, Computer Networks, and Full-Stack Software Development.',
    },
    {
      id: 'diploma',
      degree: 'Diploma in Computer Science Engineering',
      institution: 'MBTS Government Polytechnic College',
      location: 'Andhra Pradesh',
      period: 'Graduated June 2022',
      scoreLabel: 'Percentage',
      scoreValue: '77.32%',
      highlights:
        'Built core foundations in programming logic, Object-Oriented Programming, relational databases, and web fundamentals.',
    },
  ],

  skills: [
    {
      category: 'Programming Languages',
      items: ['Java', 'JavaScript', 'Python', 'SQL'],
    },
    {
      category: 'Frontend Development',
      items: ['React.js', 'Next.js', 'HTML5', 'CSS3', 'Tailwind CSS'],
    },
    {
      category: 'Backend Development',
      items: ['Node.js', 'Express.js', 'Spring Boot', 'Spring Security', 'Flask', 'Socket.io'],
    },
    {
      category: 'Databases & ORM',
      items: ['PostgreSQL', 'Supabase PostgreSQL', 'Cloud Firestore', 'Prisma ORM'],
    },
    {
      category: 'Frameworks, AI & Security',
      items: ['Google Gemini AI', 'JWT Authentication', 'RBAC', 'Recharts', 'Scikit-learn', 'NLP', 'Nodemailer'],
    },
    {
      category: 'Tools & Platforms',
      items: ['Git', 'GitHub', 'Docker', 'Postman', 'Vercel', 'Firebase Hosting', 'Firebase Auth', 'Maven'],
    },
    {
      category: 'Core CS Foundations',
      items: ['REST APIs', 'Object-Oriented Programming', 'Data Structures & Algorithms', 'DBMS', 'Operating Systems', 'Computer Networks'],
    },
  ],

  featuredProjects: [
    {
      id: 'civic-pulse',
      index: '01',
      name: 'Civic-Pulse',
      subtitle: 'AI-Assisted Civic Issue Management Platform',
      period: 'Sep 2026 – Nov 2026',
      visualType: 'civic-pulse',
      summary:
        'A centralized full-stack civic governance platform enabling citizens to report, track, and resolve public infrastructure issues with automated AI triage and real-time status updates.',
      problem:
        'Municipal complaint systems suffer from manual categorization delays, duplicate reports across neighborhoods, and opaque status tracking between citizens and departments.',
      features: [
        'Google Gemini Vision AI analyzes uploaded issue images to classify complaints, assess severity, and recommend municipal departments.',
        'Multi-factor duplicate detection and priority scoring combining geographic distance, category matching, and text similarity.',
        'JWT authentication & RBAC governing citizen, department administrator, and super-administrator workflows.',
        'Socket.io live status updates, automated Nodemailer email notifications, and full audit logs via Prisma ORM and PostgreSQL.',
      ],
      stack: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'Prisma ORM', 'Google Gemini AI', 'Socket.io', 'JWT', 'Vercel'],
      githubUrl: 'https://github.com/SeshaSai07/Civic-Pulse',
      liveUrl: 'https://civicpulsegovernance.vercel.app/',
    },
    {
      id: 'volunteer-hub',
      index: '02',
      name: 'Volunteer Opportunities Hub',
      subtitle: 'Full-Stack Volunteer Management & REST Platform',
      period: 'Feb 2025 – Mar 2025',
      visualType: 'volunteer-hub',
      summary:
        'A full-stack volunteer coordination platform connecting community contributors with relevant opportunities through structured MVC backend APIs and cloud deployment.',
      problem:
        'Organizers and volunteers lack a secure, role-separated system to publish opportunities, review applications, and maintain structured participation records.',
      features: [
        'Modular RESTful APIs built with Node.js, Express.js, and PostgreSQL following a maintainable MVC architecture.',
        'Secure JWT-based authentication and Role-Based Access Control (RBAC) for users, organizers, and protected resources.',
        'Full CRUD workflows for opportunity discovery and application tracking, thoroughly validated using Postman.',
        'Configured frontend, backend, and cloud database services for live production hosting.',
      ],
      stack: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'Supabase', 'JWT', 'RBAC', 'Postman'],
      githubUrl: 'https://github.com/SeshaSai07/Volunteer-Opportunity-Frontend',
      liveUrl: 'https://69a32ab59403c08817198e10--thunderous-tiramisu-1b843d.netlify.app/',
    },
    {
      id: 'bus-reservation',
      index: '03',
      name: 'Bus Reservation System',
      subtitle: 'Java Spring Boot & Spring Security Backend',
      period: 'Dec 2025 – Feb 2026',
      visualType: 'bus-reservation',
      summary:
        'A secure, object-oriented transit reservation backend engineered with Java, Spring Boot, and PostgreSQL to power user onboarding, authentication, and route search.',
      problem:
        'Transit booking services require reliable relational integrity, role-separated access control, and graceful error handling across authentication and search endpoints.',
      features: [
        'RESTful endpoints for user registration, authenticated login, and structured bus route search.',
        'JWT-based authentication and role-based access control powered by Spring Security.',
        'Relational PostgreSQL schema design with structured SQL queries and entity relationships.',
        'Centralized exception handling to strengthen API reliability and security.',
      ],
      stack: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'PostgreSQL', 'SQL', 'REST APIs'],
      githubUrl: 'https://github.com/SeshaSai07/Bus-Reservation-System',
      liveUrl: 'https://bus-reservation-system-mxoi.onrender.com/',
    },
    {
      id: 'youtube-analyzer',
      index: '04',
      name: 'YouTube Comment Analyzer',
      subtitle: 'AI & Large-Scale Sentiment Analytics Dashboard',
      period: 'AI & Data Analytics',
      visualType: 'youtube-analyzer',
      summary:
        'An AI-powered analytics application that processes YouTube audience discussions at scale, delivering sentiment filtering and statistical insights through a clean dashboard.',
      problem:
        'Creators and teams struggle to extract structured audience sentiment from thousands of unstructured video comments manually.',
      features: [
        'Performed large-scale sentiment analysis across 10,000+ YouTube comments, achieving 90% classification accuracy.',
        'Integrated Google Gemini API alongside YouTube Data API for AI-assisted comment categorization.',
        'Built an interactive Flask analytics dashboard featuring sentiment filters and statistical visualizations.',
      ],
      stack: ['Python', 'Flask', 'Google Gemini API', 'YouTube Data API', 'Sentiment Analysis'],
      githubUrl: 'https://github.com/SeshaSai07',
      liveUrl: null,
    },
    {
      id: 'ai-time-analytics',
      index: '05',
      name: 'AI Time Analytics Dashboard',
      subtitle: 'Full-Stack Productivity Tracking Platform',
      period: 'Full-Stack Web Application',
      visualType: 'time-analytics',
      summary:
        'A responsive cloud-synced productivity platform enabling individuals to log daily activities, enforce allocation accuracy, and visualize work trends.',
      problem:
        'Manual time logs often allow inconsistent daily totals and lack visual feedback to reveal focus patterns over time.',
      features: [
        'Implemented Firebase Authentication and Cloud Firestore for persistent, user-scoped activity storage.',
        'Built client-side validation rules to guarantee accurate daily time allocation.',
        'Designed interactive Recharts data visualizations to highlight productivity trends and task completion.',
      ],
      stack: ['React.js', 'JavaScript', 'Firebase Auth', 'Cloud Firestore', 'Recharts'],
      githubUrl: 'https://github.com/SeshaSai07',
      liveUrl: null,
    },
  ],

  moreProjects: [
    {
      id: 'ai-guard',
      name: 'AI-Guard: Fake Job Posting Detector',
      category: 'Machine Learning & NLP',
      description:
        'Evaluated multiple machine-learning classification models with text preprocessing and feature extraction to detect fraudulent job postings from learned fraud indicators.',
      stack: ['Python', 'Scikit-learn', 'NLP'],
      githubUrl: 'https://github.com/SeshaSai07',
    },
    {
      id: 'online-chat',
      name: 'Online Chat Application',
      category: 'Java Backend Security',
      description:
        'Java-based messaging backend supporting authenticated user communication, Spring Security role-based authorization, and structured Maven project builds.',
      stack: ['Java', 'Spring Security', 'Maven', 'RBAC'],
      githubUrl: 'https://github.com/SeshaSai07',
    },
  ],

  achievements: [
    {
      id: 'hackathon-first',
      category: 'Hackathon Award',
      metric: '1st Prize',
      numericTarget: null,
      title: 'College IoT & AI Hackathon Winner',
      description:
        'Awarded 1st Prize for engineering the Smart Cap project combining IoT hardware concepts with applied AI.',
      source: 'College IoT & AI Hackathon',
    },
    {
      id: 'servicenow-top100',
      category: 'National Recognition',
      metric: 'Top 100',
      numericTarget: 100,
      metricPrefix: 'Top ',
      metricSuffix: '',
      title: 'ServiceNow Application Challenge',
      description:
        'Recognized among the Top 100 Developers out of 5,000+ participating developers nationwide.',
      source: 'ServiceNow Challenge · 5,000+ Participants',
    },
    {
      id: 'iqigai-fellowship',
      category: 'AI Competition',
      metric: 'Rank 379',
      numericTarget: 379,
      metricPrefix: 'Rank ',
      metricSuffix: '',
      title: 'iQIGAI GenAI Fellowship Challenge 2026',
      description:
        'Secured Rank 379 (Top ~17%) in the competitive Generative AI Fellowship Challenge.',
      source: 'iQIGAI · Top ~17%',
    },
    {
      id: 'leetcode-dsa',
      category: 'Competitive Coding',
      metric: '200+',
      numericTarget: 200,
      metricPrefix: '',
      metricSuffix: '+',
      title: 'LeetCode Algorithmic Problem Solving',
      description:
        'Solved 200+ Data Structures & Algorithms problems spanning arrays, trees, graphs, and dynamic programming, earning 5 LeetCode badges.',
      source: 'LeetCode · 5 Badges Earned',
    },
  ],

  codingProfiles: [
    {
      id: 'github',
      platform: 'GitHub',
      username: '@SeshaSai07',
      highlight: 'Full-Stack MERN, Java Spring Boot & Applied AI Repositories',
      url: 'https://github.com/SeshaSai07',
    },
    {
      id: 'leetcode',
      platform: 'LeetCode',
      username: '@maddinenisesha07',
      highlight: '200+ DSA Problems Solved · 5 Badges Earned',
      url: 'https://leetcode.com/u/maddinenisesha07/',
    },
    {
      id: 'linkedin',
      platform: 'LinkedIn',
      username: 'lakshmi-sesha-sai-maddineni',
      highlight: 'Software Engineering Credentials & Professional Network',
      url: 'https://www.linkedin.com/in/lakshmi-sesha-sai-maddineni-688648257/',
    },
  ],

  certifications: [
    {
      id: 'servicenow-cad',
      name: 'ServiceNow Certified Application Developer (CAD)',
      issuer: 'ServiceNow',
      date: 'June 2025',
      issuerCode: 'SN',
      credentialType: 'Professional Platform Certification',
      source: 'Verified on Resume & GitHub Profile',
      certificateImage: null,
      focus: 'Application design, scripting, security, and platform automation on ServiceNow.',
      competencies: [
        'Designing and building scoped enterprise applications on the Now Platform',
        'Server-side and client-side scripting, business rules, and workflow automation',
        'Access control rules (ACLs), application security, and structured data modeling',
      ],
    },
    {
      id: 'servicenow-csa',
      name: 'ServiceNow Certified System Administrator (CSA)',
      issuer: 'ServiceNow',
      date: 'April 2025',
      issuerCode: 'SN',
      credentialType: 'Platform Administration Certification',
      source: 'Verified on GitHub Profile',
      certificateImage: null,
      focus: 'Platform configuration, user administration, database management, and workflows.',
      competencies: [
        'Instance configuration, user/group administration, and role-based access governance',
        'CMDB administration, tables, forms, lists, and reporting dashboards',
        'Flow Designer automation, service catalog setup, and update set deployment',
      ],
    },
    {
      id: 'fcc-rwd',
      name: 'Responsive Web Design',
      issuer: 'freeCodeCamp',
      date: 'March 2025',
      issuerCode: 'fCC',
      credentialType: 'Frontend Developer Certification',
      source: 'Verified on GitHub Profile',
      certificateImage: null,
      focus: 'Semantic HTML5, modern CSS layout systems, accessibility, and responsive architecture.',
      competencies: [
        'Semantic HTML5 document structure and accessible web patterns',
        'Responsive layouts built with CSS Grid, Flexbox, and fluid typography',
        'Mobile-first styling and cross-device layout adaptation',
      ],
    },
    {
      id: 'wipro-java',
      name: 'Certified Java Full Stack Development',
      issuer: 'Wipro TalentNext',
      date: 'January 2024',
      issuerCode: 'WT',
      credentialType: 'Full-Stack Engineering Certification',
      source: 'Verified on Resume & GitHub Profile',
      certificateImage: null,
      focus: 'Core Java, Object-Oriented Design, relational databases, and full-stack web engineering.',
      competencies: [
        'Core Java programming, Object-Oriented Programming, and exception handling',
        'Relational database design, SQL queries, and backend integration',
        'End-to-end web application development across frontend and Java backend layers',
      ],
    },
  ],
};
