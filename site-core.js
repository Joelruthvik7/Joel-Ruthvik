/* ==========================================================================
   JOEL INTELLIGENCE SYSTEM — OS V3.0.1
   Shared Core Controller: Active Node Sync, Smart Q&A Assistant,
   Command Palette, Horizontal Nav, Mobile Drawer & Modals
   ========================================================================== */
(function () {
  const NODES = [
    { file: 'index.html', label: 'Home', dirLabel: '01. Home', icon: 'fa-house' },
    { file: 'about.html', label: 'About Me', dirLabel: '02. About Me', icon: 'fa-user-tie' },
    { file: 'experience.html', label: 'Experience', dirLabel: '03. Experience', icon: 'fa-briefcase' },
    { file: 'skills.html', label: 'Skills', dirLabel: '04. Tech Stack', icon: 'fa-microchip' },
    { file: 'clients.html', label: 'Clients & Domains', dirLabel: '05. Clients', icon: 'fa-globe' },
    { file: 'services.html', label: 'Services', dirLabel: '06. Services', icon: 'fa-handshake' },
    { file: 'portfolio.html', label: 'Web Portfolio', dirLabel: '07. Web Portfolio', icon: 'fa-laptop-code' },
    { file: 'certifications.html', label: 'Certifications', dirLabel: '08. Certs', icon: 'fa-certificate' },
    { file: 'education.html', label: 'Education', dirLabel: '09. Education', icon: 'fa-graduation-cap' },
    { file: 'achievements.html', label: 'Achievements', dirLabel: '10. Achievements', icon: 'fa-trophy' },
    { file: 'networking.html', label: 'Networking', dirLabel: '11. Networking', icon: 'fa-share-nodes' },
    { file: 'updates.html', label: 'Updates', nodeLabel: 'Updates (Live Hiring Feed)', dirLabel: '12. Updates', icon: 'fa-briefcase' },
    { file: 'contact.html', label: 'Contact', dirLabel: '13. Contact', icon: 'fa-paper-plane' }
  ];

  const SUGGESTIONS = [
    'Who is Joel Ruthvik?',
    '7+ Years TA Experience & Clients',
    'Web Portfolio (11 Live Sites)',
    'Education & Certifications',
    'Contact & WhatsApp'
  ];

  /* ========================================================================
     VERIFIED KNOWLEDGE BASE — ZERO EXTERNAL API DEPENDENCY
     ======================================================================== */
  const JOEL_KNOWLEDGE_BASE = {
    identity: {
      fullName: 'Thummala Joel Ruthvik',
      shortName: 'Joel Ruthvik',
      location: 'Chanda Nagar, Hyderabad, Telangana, India',
      roles: [
        'Talent Acquisition Specialist (US IT Staffing & Recruitment Operations)',
        'Web Designer & Developer',
        'Founder & Chairman of TJR TECH (tjrtech.in)'
      ],
      experienceYears: '7+ years',
      linkedin: 'https://www.linkedin.com/in/joelruthvik',
      website: 'https://joelruthvik.com/'
    },
    experience: [
      {
        company: 'INFRONEX DIGITAL SYSTEMS PRIVATE LIMITED (VentleyTech LLC, PA)',
        shortCompany: 'Infronex Digital Systems / VentleyTech LLC',
        location: 'Hyderabad',
        period: 'Aug 2024 – Present',
        role: 'Talent Acquisition Specialist',
        highlights: [
          'Managing full-cycle US IT staffing recruitment for major enterprise accounts including Tata Elxsi, IBM, Capgemini, Barclays, and Comcast.',
          'Handling C2C & W2 hiring models, Boolean/portal sourcing (Dice, Monster, LinkedIn, CareerBuilder), technical & visa screening, EST/CST interview coordination, pay-rate/offer negotiations, onboarding compliance, and mentoring junior recruiters.'
        ]
      },
      {
        company: 'TECKWIZCENTRIC (OPC) PRIVATE LIMITED',
        shortCompany: 'Teckwizcentric (OPC) Pvt. Ltd.',
        location: 'Vijayawada',
        period: 'June 2022 – Aug 2024',
        role: 'Talent Acquisition Specialist',
        highlights: [
          'Led recruitment & people operations, recruiter hiring/training/onboarding, background verifications (payslips, bank statements, employer checks), and OPT/CPT & internship offer letters.',
          'Managed RC & submission tracking, PF/ESI administration, and cross-functional HR, Legal, Immigration, and Payroll coordination.'
        ]
      },
      {
        company: 'SOFTWORLD TECHNOLOGIES',
        shortCompany: 'Softworld Technologies',
        location: 'Vijayawada',
        period: 'Aug 2019 – June 2022',
        role: 'Talent Acquisition Specialist',
        highlights: [
          'Executed IT consultant sourcing, talent pool database management, and prime vendor relationship building across US IT staffing channels.',
          'Handled C2C/W2 rate negotiations across Dice, Corp-to-Corp, Monster, CareerBuilder, and LinkedIn, plus basic systems administration support.'
        ]
      }
    ],
    clientsAndDomains: {
      enterpriseClients: ['Tata Elxsi', 'IBM', 'Capgemini', 'Barclays', 'Comcast', 'Broadridge', 'VISA'],
      engagementModels: ['C2C', 'W2', 'Contract', 'FTE'],
      domains: [
        'US IT Staffing (C2C, W2, Contract, FTE)',
        'Cloud & DevOps',
        'Data & AI (Looker, BigQuery, Snowflake, GenAI)',
        'Full Stack (Java, .NET, React)',
        'Enterprise ERP, Guidewire & Salesforce',
        'QA Automation, Banking/BFSI & Telecom'
      ]
    },
    portfolio: {
      count: 11,
      sites: [
        { name: 'Infronex Digital Systems', domain: 'infronexsoft.com', url: 'https://infronexsoft.com/', tag: 'Enterprise IT & Staffing' },
        { name: 'TJR TECH', domain: 'tjrtech.in', url: 'https://tjrtech.in/', tag: 'Founder & Chairman — Digital & Web Agency' },
        { name: 'MA Vijay Kumar', domain: 'mavijaykumar.com', url: 'https://mavijaykumar.com/', tag: 'Executive Leadership Portfolio' },
        { name: 'Anvesh Creations', domain: 'anveshcreations.com', url: 'https://anveshcreations.com/', tag: 'Creative Production Studio' },
        { name: 'Anil Arch', domain: 'anilarch.com', url: 'https://anilarch.com/', tag: 'Architecture & Design Practice' },
        { name: 'Joel Ruthvik OS Portfolio', domain: 'joelruthvik.com', url: 'https://joelruthvik.com/', tag: 'AI OS V3.0.1 Executive Portfolio' },
        { name: 'VentleyTech LLC', domain: 'ventleytech.com', url: 'https://ventleytech.com/', tag: 'US IT Staffing & Workforce Solutions' },
        { name: 'Savya Infotech', domain: 'savyainfotech.com', url: 'https://savyainfotech.com/', tag: 'IT Consulting & Digital Solutions' },
        { name: 'Deel Technologies', domain: 'deeltechnologies.in', url: 'https://deeltechnologies.in/', tag: 'Technology Solutions Corporate Site' },
        { name: 'AD Events', domain: 'adevents.in', url: 'https://adevents.in/', tag: 'Luxury Event Management Brand' },
        { name: 'Just Believe', domain: 'justbelive.in', url: 'https://justbelive.in/', tag: 'Community & Lifestyle Platform' }
      ],
      techStack: [
        'HTML5',
        'CSS3',
        'JavaScript',
        'React / Next.js',
        'Tailwind CSS',
        'Supabase (PostgreSQL)',
        'Cloudflare Workers',
        'GitHub',
        'AI-assisted UI/UX engineering'
      ]
    },
    education: {
      degrees: [
        { title: 'B.A. Psychology', institution: 'BRAOU, Vijayawada' },
        { title: 'B.Tech. (Computer Science & Engineering)', institution: 'Enikepadu' },
        { title: 'Intermediate (10+2)', institution: 'Chaitanya College, Gannavaram' },
        { title: 'SSC', institution: 'Care and Share English Medium School, Buddhavaram' }
      ],
      capstone: {
        title: 'Prediction of the Author of Twitter Data',
        details: 'Built using Recurrent Neural Networks (RNN / LSTM) for author prediction, sentiment analysis, and location detection.'
      }
    },
    certificationsAndHonors: [
      { title: 'Yuva AI for All — Skill Competency Certificate', issuer: 'NIELIT & Skill India (NSQF Level 2)' },
      { title: 'Google Android Developer Fundamentals', issuer: 'APSSDC Certified' },
      { title: 'Cisco Cybersecurity Essentials', issuer: 'Cisco Networking Academy' },
      { title: 'Typing Proficiency — Silver Badge', issuer: 'Rata-type Certified (ID: C5171509EN — 60 WPM, 96.2% accuracy)' },
      { title: 'Guest Pick Award', issuer: 'Leadership & Candidate Experience Excellence' }
    ],
    contact: {
      recruitmentEmail: 'Joel_ruthvik@ventleytech.com',
      personalEmail: 'joelruthvik@gmail.com',
      whatsappDisplay: '+91 9666889775',
      whatsappUrl: 'https://wa.me/919666889775',
      linkedin: 'https://www.linkedin.com/in/joelruthvik',
      website: 'https://joelruthvik.com/'
    }
  };

  window.JOEL_KNOWLEDGE_BASE = JOEL_KNOWLEDGE_BASE;

  /* ========================================================================
     SMART INTENT & KEYWORD SCORING ENGINE
     ======================================================================== */
  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeQuery(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/['’]/g, '')
      .replace(/[^a-z0-9+./\s-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function hasWord(normalized, term) {
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`(?:^|\\s)${escaped}(?:$|\\s)`).test(normalized);
  }

  function buildAnswerCatalog() {
    const kb = JOEL_KNOWLEDGE_BASE;

    return {
      overview: {
        topic: 'Executive Profile',
        nodeFile: 'about.html',
        nodeButtonLabel: 'View Full Node → About Me',
        headline: 'Thummala Joel Ruthvik — Talent Acquisition Specialist & Web Engineer',
        lead: 'Thummala Joel Ruthvik (Joel Ruthvik) is a Hyderabad-based Talent Acquisition Specialist with 7+ years of experience in US IT Staffing and Recruitment Operations, a Web Designer & Developer with 11 live production websites, and Founder & Chairman of TJR TECH.',
        badges: ['7+ Years Experience', 'US IT Staffing (C2C & W2)', 'Founder & Chairman — TJR TECH', '11 Live Websites'],
        bullets: [
          '<strong>Current Role:</strong> Talent Acquisition Specialist at <strong>Infronex Digital Systems Private Limited (VentleyTech LLC, PA)</strong> in Hyderabad (Aug 2024 – Present).',
          '<strong>Enterprise Delivery:</strong> Full-cycle US IT staffing across <strong>Tata Elxsi, IBM, Capgemini, Barclays, Comcast</strong>, Broadridge, and VISA.',
          '<strong>Web Engineering:</strong> Built & deployed <strong>11 live websites</strong> including <em>infronexsoft.com</em>, <em>tjrtech.in</em>, <em>ventleytech.com</em>, and <em>joelruthvik.com</em>.',
          '<strong>Location & Background:</strong> Based in Chanda Nagar, Hyderabad, Telangana — combining a <strong>B.Tech. (CSE)</strong> and <strong>B.A. Psychology</strong> with NIELIT AI, Google Android, and Cisco Cybersecurity certifications.'
        ],
        actions: [
          { type: 'node', file: 'about.html', label: 'View Full Node → About Me', style: 'primary', icon: 'fa-user-tie' },
          { type: 'node', file: 'experience.html', label: 'Explore Experience →', style: 'secondary', icon: 'fa-briefcase' },
          { type: 'node', file: 'portfolio.html', label: 'Open Web Portfolio →', style: 'secondary', icon: 'fa-laptop-code' }
        ],
        followups: ['7+ Years TA Experience & Clients', 'Web Portfolio (11 Live Sites)', 'Contact & WhatsApp']
      },

      experience_clients: {
        topic: '7+ Years Experience & Clients',
        nodeFile: 'experience.html',
        nodeButtonLabel: 'Explore Experience →',
        headline: '7+ Years Across US IT Staffing, Recruitment Operations & Enterprise Accounts',
        lead: 'Joel brings 7+ years of verified US IT staffing and recruitment operations leadership across three organizations—delivering C2C, W2, Contract, and FTE talent for Fortune 500 enterprise clients.',
        badges: ['Aug 2019 – Present', 'Infronex / VentleyTech LLC', 'Teckwizcentric (OPC)', 'Softworld Technologies'],
        bullets: [
          '<strong>Aug 2024 – Present | Infronex Digital Systems Pvt. Ltd. (VentleyTech LLC, PA) — Hyderabad:</strong> Talent Acquisition Specialist managing full-cycle US IT staffing (C2C & W2) for <strong>Tata Elxsi, IBM, Capgemini, Barclays, and Comcast</strong>, plus mentoring junior recruiters.',
          '<strong>June 2022 – Aug 2024 | Teckwizcentric (OPC) Pvt. Ltd. — Vijayawada:</strong> Led recruitment & people operations, recruiter hiring/training, background verifications (payslips, bank statements, employer checks), OPT/CPT offer letters, PF/ESI, and HR/Legal/Immigration/Payroll coordination.',
          '<strong>Aug 2019 – June 2022 | Softworld Technologies — Vijayawada:</strong> Executed IT consultant sourcing, talent pool database management, prime vendor partnerships, and C2C/W2 rate negotiations across Dice, Monster, CareerBuilder, Corp-to-Corp, and LinkedIn.',
          '<strong>Enterprise Clients & Domains:</strong> Tata Elxsi, IBM, Capgemini, Barclays, Comcast, Broadridge & VISA across Cloud & DevOps, Data & AI (Looker, BigQuery, Snowflake, GenAI), Full Stack (Java, .NET, React), ERP/Guidewire/Salesforce, QA Automation, BFSI & Telecom.'
        ],
        actions: [
          { type: 'node', file: 'experience.html', label: 'Explore Experience →', style: 'primary', icon: 'fa-briefcase' },
          { type: 'node', file: 'clients.html', label: 'View Clients & Domains →', style: 'secondary', icon: 'fa-globe' },
          { type: 'node', file: 'updates.html', label: 'View Live Hiring Updates →', style: 'secondary', icon: 'fa-bolt' }
        ],
        followups: ['Does he work on C2C and W2?', 'What is his current company?', 'Web Portfolio (11 Live Sites)']
      },

      current_role: {
        topic: 'Current Role & Company',
        nodeFile: 'experience.html',
        nodeButtonLabel: 'Explore Experience →',
        headline: 'Current Company: Infronex Digital Systems Pvt. Ltd. (VentleyTech LLC, PA)',
        lead: 'Since August 2024, Joel has served as a Talent Acquisition Specialist at Infronex Digital Systems Private Limited (VentleyTech LLC, PA) in Hyderabad, driving full-cycle US IT staffing for major enterprise client accounts.',
        badges: ['Aug 2024 – Present', 'Hyderabad (US EST/CST)', 'VentleyTech LLC, PA', 'C2C & W2 Full-Cycle'],
        bullets: [
          '<strong>Enterprise Accounts Supported:</strong> Delivering high-priority technical hiring for <strong>Tata Elxsi, IBM, Capgemini, Barclays, and Comcast</strong>.',
          '<strong>Full-Cycle Ownership:</strong> Requirement intake, Boolean & multi-portal sourcing (Dice, Monster, LinkedIn, CareerBuilder), technical & visa screening, EST/CST interview coordination, pay-rate/offer negotiations, and onboarding compliance.',
          '<strong>Leadership & Mentorship:</strong> Actively coaching and mentoring junior recruiters on sourcing strategy, submission quality, and vendor communication.',
          '<strong>Official Recruitment Desk:</strong> Reach Joel directly for submissions or enterprise staffing via <strong>Joel_ruthvik@ventleytech.com</strong> or WhatsApp <strong>+91 9666889775</strong>.'
        ],
        actions: [
          { type: 'node', file: 'experience.html', label: 'Explore Experience →', style: 'primary', icon: 'fa-briefcase' },
          { type: 'node', file: 'updates.html', label: 'View 15 Active Hiring Roles →', style: 'secondary', icon: 'fa-bolt' },
          { type: 'external', href: 'https://ventleytech.com/', label: 'Visit VentleyTech LLC ↗', style: 'secondary', icon: 'fa-arrow-up-right-from-square' }
        ],
        followups: ['Which clients has he worked with?', 'Does he work on C2C/W2?', 'Contact & WhatsApp']
      },

      experience: {
        topic: 'Career Timeline (7+ Years)',
        nodeFile: 'experience.html',
        nodeButtonLabel: 'Explore Experience →',
        headline: 'Verified 7+ Year Career Progression in US IT Staffing & Operations',
        lead: 'Joel’s career spans Softworld Technologies, Teckwizcentric (OPC) Pvt. Ltd., and Infronex Digital Systems (VentleyTech LLC, PA)—combining hands-on full-cycle US IT recruiting with recruitment operations and team mentorship.',
        badges: ['7+ Years Verified', 'Full-Cycle US IT TA', 'Recruitment & HR Ops', 'Team Mentorship'],
        bullets: [
          '<strong>Aug 2024 – Present — Infronex Digital Systems Pvt. Ltd. (VentleyTech LLC, PA) | Hyderabad:</strong> Talent Acquisition Specialist supporting Tata Elxsi, IBM, Capgemini, Barclays & Comcast across C2C/W2 sourcing, technical/visa screening, EST/CST scheduling, rate negotiations, onboarding compliance, and recruiter mentoring.',
          '<strong>June 2022 – Aug 2024 — Teckwizcentric (OPC) Pvt. Ltd. | Vijayawada:</strong> Talent Acquisition Specialist leading recruitment & people operations, recruiter onboarding/training, BGV (payslips, bank statements, employer checks), OPT/CPT & internship offer letters, RC & submission tracking, PF/ESI, and HR/Legal/Immigration/Payroll coordination.',
          '<strong>Aug 2019 – June 2022 — Softworld Technologies | Vijayawada:</strong> Talent Acquisition Specialist handling IT consultant sourcing, talent pool database management, prime vendor building, C2C/W2 rate negotiations (Dice, Corp-to-Corp, Monster, CareerBuilder, LinkedIn), and systems administration support.'
        ],
        actions: [
          { type: 'node', file: 'experience.html', label: 'Explore Experience →', style: 'primary', icon: 'fa-briefcase' },
          { type: 'node', file: 'clients.html', label: 'View Enterprise Clients →', style: 'secondary', icon: 'fa-globe' },
          { type: 'node', file: 'skills.html', label: 'View Core Skills →', style: 'secondary', icon: 'fa-microchip' }
        ],
        followups: ['Which clients has he worked with?', 'Does he handle BGV, PF/ESI, or OPT/CPT?', 'Contact & WhatsApp']
      },

      clients: {
        topic: 'Enterprise Clients & Domains',
        nodeFile: 'clients.html',
        nodeButtonLabel: 'View Clients & Domains →',
        headline: 'Enterprise Client Accounts & Multi-Domain US IT Hiring Expertise',
        lead: 'Joel has delivered verified US IT talent across premier global enterprises and prime vendor ecosystems—covering Banking/BFSI, Telecom, Cloud & DevOps, Data & AI, Full Stack, ERP, and QA Automation.',
        badges: ['Tata Elxsi & IBM', 'Capgemini & Barclays', 'Comcast, Broadridge & VISA', 'C2C • W2 • Contract • FTE'],
        bullets: [
          '<strong>Major Enterprise Accounts:</strong> <strong>Tata Elxsi, IBM, Capgemini, Barclays, and Comcast</strong>, plus experience supporting <strong>Broadridge, VISA</strong>, and Fortune 500 prime vendor networks.',
          '<strong>Data, AI & Cloud Domains:</strong> Looker, BigQuery, Snowflake, GenAI, AWS/Azure/GCP Cloud & DevOps engineering roles.',
          '<strong>Enterprise & Application Engineering:</strong> Full Stack (Java, .NET, React), Enterprise ERP, Guidewire, Salesforce, and QA Automation.',
          '<strong>Engagement Models:</strong> Proficient in US IT <strong>C2C, W2, Contract, and FTE</strong> hiring models aligned to EST/CST client schedules.'
        ],
        actions: [
          { type: 'node', file: 'clients.html', label: 'View Clients & Domains →', style: 'primary', icon: 'fa-globe' },
          { type: 'node', file: 'updates.html', label: 'View Live Hiring Updates →', style: 'secondary', icon: 'fa-briefcase' },
          { type: 'node', file: 'experience.html', label: 'Explore Experience →', style: 'secondary', icon: 'fa-timeline' }
        ],
        followups: ['Show me current hiring openings', 'Does he work on C2C/W2?', 'Who is Joel Ruthvik?']
      },

      skills_recruitment: {
        topic: 'US IT Staffing, C2C/W2 & Ops',
        nodeFile: 'skills.html',
        nodeButtonLabel: 'View Full Skills Node →',
        headline: 'Full-Cycle US IT Recruitment, C2C/W2 Negotiation & Operations Mastery',
        lead: 'Yes — Joel specializes in end-to-end US IT staffing across C2C, W2, Contract, and FTE models, combining high-precision technical sourcing with complete HR, BGV, immigration, and onboarding compliance.',
        badges: ['C2C & W2 Negotiations', 'Boolean & Portal Sourcing', 'Visa & Technical Screening', 'BGV & HR Compliance'],
        bullets: [
          '<strong>Sourcing & Portals:</strong> Advanced Boolean search and multi-portal sourcing across <strong>Dice, Monster, LinkedIn, CareerBuilder, and Corp-to-Corp</strong> networks.',
          '<strong>Screening & Rate Closure:</strong> Deep technical vetting, visa/work authorization screening (OPT/CPT, H1B, GC, USC), EST/CST interview coordination, and C2C/W2 pay-rate & offer negotiations.',
          '<strong>Recruitment & People Operations:</strong> Background verifications (payslips, bank statements, employer checks), OPT/CPT & internship offer letters, RC & submission tracking, and PF/ESI administration.',
          '<strong>Cross-Functional Alignment:</strong> Seamless coordination with HR, Legal, Immigration, and Payroll teams while training and mentoring junior recruiters.'
        ],
        actions: [
          { type: 'node', file: 'skills.html', label: 'View Full Node → Skills', style: 'primary', icon: 'fa-microchip' },
          { type: 'node', file: 'updates.html', label: 'View Live Hiring Feed →', style: 'secondary', icon: 'fa-briefcase' },
          { type: 'whatsapp', label: 'Message on WhatsApp →', style: 'whatsapp', icon: 'fa-brands fa-whatsapp' }
        ],
        followups: ['7+ Years TA Experience & Clients', 'What tech stack does he use for websites?', 'Contact & WhatsApp']
      },

      live_hiring: {
        topic: 'Live US IT Hiring Feed',
        nodeFile: 'updates.html',
        nodeButtonLabel: 'View Live Hiring Updates →',
        headline: '15 Active US IT Staffing Requisitions — Direct Submission Desk Open',
        lead: 'Joel maintains an active Live Hiring Feed featuring 15 current US IT staffing requisitions across Data & AI, Cloud & DevOps, Full Stack & Enterprise, Architecture & Strategy, and QA & Security.',
        badges: ['15 Active US IT Roles', 'C2C & W2 Submissions', 'Direct Recruiter Desk', 'Fast Turnaround'],
        bullets: [
          '<strong>Active Domains:</strong> Data & AI (Looker, BigQuery, Snowflake, GenAI), Cloud & DevOps, Full Stack (Java, .NET, React), Enterprise Architecture, and QA & Security.',
          '<strong>Submit via Email:</strong> Send profiles directly to <strong>Joel_ruthvik@ventleytech.com</strong> with role ID, visa status, and target rate.',
          '<strong>Submit via WhatsApp:</strong> Share candidate snapshots or vendor bench profiles instantly on WhatsApp at <strong>+91 9666889775</strong>.',
          '<strong>Live Interactive Board:</strong> Filter open requisitions by category, search by skill, copy formatted job specs, or launch pre-filled Email/WhatsApp submissions.'
        ],
        actions: [
          { type: 'node', file: 'updates.html', label: 'View Live Hiring Updates →', style: 'primary', icon: 'fa-briefcase' },
          { type: 'email', email: kb.contact.recruitmentEmail, label: 'Email Recruitment Desk →', style: 'secondary', icon: 'fa-envelope' },
          { type: 'whatsapp', label: 'Message on WhatsApp →', style: 'whatsapp', icon: 'fa-brands fa-whatsapp' }
        ],
        followups: ['Does he work on C2C/W2?', 'Which clients has he worked with?', 'Contact & WhatsApp']
      },

      portfolio: {
        topic: 'Web Portfolio (11 Live Sites)',
        nodeFile: 'portfolio.html',
        nodeButtonLabel: 'Open Web Portfolio →',
        headline: '11 Live Production Websites Engineered & Deployed by Joel Ruthvik',
        lead: 'Alongside Talent Acquisition, Joel designs, develops, and deploys high-converting dark-luxury and enterprise websites—with 11 live production projects viewable via interactive previews on his Web Portfolio page.',
        badges: ['11 Live Websites', 'React / Next.js & Tailwind', 'Supabase & Cloudflare Workers', 'Founder — TJR TECH'],
        bullets: [
          '<strong>Enterprise & Tech Sites:</strong> <strong>Infronex Digital Systems</strong> (infronexsoft.com), <strong>VentleyTech LLC</strong> (ventleytech.com), <strong>TJR TECH</strong> (tjrtech.in), <strong>Savya Infotech</strong> (savyainfotech.com), and <strong>Deel Technologies</strong> (deeltechnologies.in).',
          '<strong>Executive, Creative & Brand Sites:</strong> <strong>Joel Ruthvik OS Portfolio</strong> (joelruthvik.com), <strong>MA Vijay Kumar</strong> (mavijaykumar.com), <strong>Anvesh Creations</strong> (anveshcreations.com), <strong>Anil Arch</strong> (anilarch.com), <strong>AD Events</strong> (adevents.in), and <strong>Just Believe</strong> (justbelive.in).',
          '<strong>Modern Web Tech Stack:</strong> HTML5, CSS3, JavaScript, <strong>React / Next.js</strong>, <strong>Tailwind CSS</strong>, <strong>Supabase (PostgreSQL)</strong>, <strong>Cloudflare Workers</strong>, GitHub, and AI-assisted UI/UX engineering.',
          '<strong>Interactive Previews:</strong> Inspect every live website inside desktop/mobile frames or fullscreen theater mode directly on the Web Portfolio node.'
        ],
        actions: [
          { type: 'node', file: 'portfolio.html', label: 'Open Web Portfolio →', style: 'primary', icon: 'fa-laptop-code' },
          { type: 'external', href: 'https://tjrtech.in/', label: 'Visit TJR TECH ↗', style: 'secondary', icon: 'fa-arrow-up-right-from-square' },
          { type: 'whatsapp', label: 'Discuss a Web Project →', style: 'whatsapp', icon: 'fa-brands fa-whatsapp' }
        ],
        followups: ['Tell me about TJR TECH', 'What tech stack does he use?', 'Contact & WhatsApp']
      },

      tech_stack: {
        topic: 'Technical Stack & Tools',
        nodeFile: 'skills.html',
        nodeButtonLabel: 'View Tech Stack Node →',
        headline: 'Modern Web Engineering Stack & US IT Recruitment Platforms',
        lead: 'Joel bridges modern full-stack web engineering with enterprise recruitment technology—building production web apps while sourcing across top US IT staffing ecosystems.',
        badges: ['React / Next.js', 'Tailwind CSS', 'Supabase (PostgreSQL)', 'Cloudflare Workers'],
        bullets: [
          '<strong>Frontend & UI Engineering:</strong> HTML5, CSS3, JavaScript, <strong>React / Next.js</strong>, <strong>Tailwind CSS</strong>, and AI-assisted UI/UX design systems.',
          '<strong>Backend, Cloud & Deployment:</strong> <strong>Supabase (PostgreSQL)</strong>, <strong>Cloudflare Workers</strong>, GitHub workflows, and responsive edge-optimized deployment.',
          '<strong>Recruitment & Sourcing Platforms:</strong> Dice, Monster, LinkedIn Recruiter, CareerBuilder, Corp-to-Corp networks, Boolean search automation, and RC/ATS submission tracking.',
          '<strong>AI & Applied ML Foundation:</strong> NIELIT Yuva AI certified plus B.Tech CSE capstone using RNN (LSTM) for Twitter author prediction, sentiment analysis, and location detection.'
        ],
        actions: [
          { type: 'node', file: 'skills.html', label: 'View Full Node → Skills', style: 'primary', icon: 'fa-microchip' },
          { type: 'node', file: 'portfolio.html', label: 'Open Web Portfolio →', style: 'secondary', icon: 'fa-laptop-code' }
        ],
        followups: ['Web Portfolio (11 Live Sites)', 'Education & Certifications', '7+ Years TA Experience & Clients']
      },

      tjr_tech: {
        topic: 'TJR TECH & Leadership',
        nodeFile: 'portfolio.html',
        nodeButtonLabel: 'Explore TJR TECH & Portfolio →',
        headline: 'Founder & Chairman of TJR TECH (tjrtech.in) & Award-Winning Leader',
        lead: 'Thummala Joel Ruthvik is the Founder & Chairman of TJR TECH (tjrtech.in), leading bespoke web design, modern web development, and digital brand architecture alongside his executive Talent Acquisition career.',
        badges: ['Founder & Chairman', 'TJR TECH (tjrtech.in)', '11 Live Client Builds', 'Guest Pick Award'],
        bullets: [
          '<strong>TJR TECH Vision:</strong> Delivers high-craft corporate websites, executive portfolios, and scalable web apps built with React/Next.js, Tailwind CSS, Supabase, and Cloudflare Workers.',
          '<strong>Proven Portfolio Delivery:</strong> Architected 11 live sites spanning IT staffing firms (Infronex, VentleyTech, Savya Infotech, Deel Technologies) and creative/event brands (Anvesh Creations, Anil Arch, AD Events, MA Vijay Kumar, Just Believe).',
          '<strong>Leadership & Recognition:</strong> Recipient of the <strong>Guest Pick Award</strong> for Leadership & Candidate Experience Excellence, and experienced mentor to junior US IT recruiters.'
        ],
        actions: [
          { type: 'external', href: 'https://tjrtech.in/', label: 'Visit TJR TECH ↗', style: 'primary', icon: 'fa-arrow-up-right-from-square' },
          { type: 'node', file: 'portfolio.html', label: 'Open Web Portfolio →', style: 'secondary', icon: 'fa-laptop-code' },
          { type: 'node', file: 'services.html', label: 'Explore Services →', style: 'secondary', icon: 'fa-handshake' }
        ],
        followups: ['Web Portfolio (11 Live Sites)', 'What services does Joel offer?', 'Contact & WhatsApp']
      },

      education: {
        topic: 'Academic Foundation',
        nodeFile: 'education.html',
        nodeButtonLabel: 'View Education Node →',
        headline: 'Dual Academic Foundation: Computer Science & Psychology + AI Capstone',
        lead: 'Joel combines technical engineering depth with human-behavioral insight through a B.Tech. in Computer Science & Engineering and a B.A. in Psychology—an uncommon advantage in both technical recruiting and UX design.',
        badges: ['B.A. Psychology', 'B.Tech. (CSE)', 'RNN / LSTM AI Capstone', 'Human + Tech Fluency'],
        bullets: [
          '<strong>B.A. Psychology:</strong> BRAOU, Vijayawada — strengthening candidate evaluation, executive communication, and user-centered design.',
          '<strong>B.Tech. (Computer Science & Engineering):</strong> Enikepadu — core foundation in software engineering, algorithms, and deep technical screening.',
          '<strong>Intermediate (10+2) & SSC:</strong> Chaitanya College, Gannavaram (Intermediate) and Care and Share English Medium School, Buddhavaram (SSC).',
          '<strong>B.Tech Capstone Project:</strong> <em>Prediction of the Author of Twitter Data</em> — built using <strong>RNN (LSTM)</strong> for author prediction, sentiment analysis, and location detection.'
        ],
        actions: [
          { type: 'node', file: 'education.html', label: 'View Full Node → Education', style: 'primary', icon: 'fa-graduation-cap' },
          { type: 'node', file: 'certifications.html', label: 'View Certifications →', style: 'secondary', icon: 'fa-certificate' }
        ],
        followups: ['What certifications does he hold?', 'Who is Joel Ruthvik?', '7+ Years TA Experience & Clients']
      },

      certifications: {
        topic: 'Certifications & Honors',
        nodeFile: 'certifications.html',
        nodeButtonLabel: 'View Certifications →',
        headline: 'Verified Technical Certifications, AI Credentials & Leadership Honors',
        lead: 'Joel holds verified credentials across Artificial Intelligence, Android Development, Cybersecurity, and Typing Proficiency, alongside leadership recognition for candidate experience excellence.',
        badges: ['NIELIT & Skill India AI', 'Google Android (APSSDC)', 'Cisco Cybersecurity', 'Guest Pick Award'],
        bullets: [
          '<strong>Yuva AI for All — Skill Competency Certificate:</strong> Issued by <strong>NIELIT & Skill India</strong> (NSQF Level 2).',
          '<strong>Google Android Developer Fundamentals:</strong> Certified via <strong>APSSDC</strong>.',
          '<strong>Cisco Cybersecurity Essentials:</strong> Certified by <strong>Cisco Networking Academy</strong>.',
          '<strong>Typing Proficiency — Silver Badge:</strong> Rata-type Certified (<strong>ID: C5171509EN</strong> — 60 WPM, 96.2% accuracy).',
          '<strong>Guest Pick Award:</strong> Honored for <strong>Leadership & Candidate Experience Excellence</strong>.'
        ],
        actions: [
          { type: 'node', file: 'certifications.html', label: 'View Full Node → Certifications', style: 'primary', icon: 'fa-certificate' },
          { type: 'node', file: 'achievements.html', label: 'View Achievements →', style: 'secondary', icon: 'fa-trophy' },
          { type: 'node', file: 'education.html', label: 'View Education →', style: 'secondary', icon: 'fa-graduation-cap' }
        ],
        followups: ['What is his education?', '7+ Years TA Experience & Clients', 'Web Portfolio (11 Live Sites)']
      },

      education_certs: {
        topic: 'Education & Certifications',
        nodeFile: 'education.html',
        nodeButtonLabel: 'Explore Education →',
        headline: 'Verified Academic Degrees, AI Capstone & Industry Certifications',
        lead: 'Joel’s academic foundation unites Computer Science & Engineering with Psychology, backed by verified AI, Android, Cybersecurity, and Leadership credentials.',
        badges: ['B.Tech. (CSE) & B.A. Psychology', 'RNN / LSTM Capstone', 'NIELIT AI & Cisco Certified', 'Guest Pick Award'],
        bullets: [
          '<strong>Degrees & Schooling:</strong> <strong>B.A. Psychology</strong> (BRAOU, Vijayawada), <strong>B.Tech. (Computer Science & Engineering)</strong> (Enikepadu), Intermediate 10+2 (Chaitanya College, Gannavaram), and SSC (Care and Share English Medium School, Buddhavaram).',
          '<strong>B.Tech AI Capstone:</strong> <em>Prediction of the Author of Twitter Data</em> using <strong>RNN (LSTM)</strong> for author prediction, sentiment analysis, and location detection.',
          '<strong>Technical Certifications:</strong> <strong>Yuva AI for All</strong> (NIELIT & Skill India, NSQF Level 2), <strong>Google Android Developer Fundamentals</strong> (APSSDC), and <strong>Cisco Cybersecurity Essentials</strong> (Cisco Networking Academy).',
          '<strong>Honors & Speed Credential:</strong> <strong>Guest Pick Award</strong> (Leadership & Candidate Experience Excellence) & <strong>Typing Proficiency Silver Badge</strong> (Rata-type ID: C5171509EN — 60 WPM, 96.2% accuracy).'
        ],
        actions: [
          { type: 'node', file: 'education.html', label: 'View Education →', style: 'primary', icon: 'fa-graduation-cap' },
          { type: 'node', file: 'certifications.html', label: 'View Certifications →', style: 'secondary', icon: 'fa-certificate' },
          { type: 'node', file: 'achievements.html', label: 'View Achievements →', style: 'secondary', icon: 'fa-trophy' }
        ],
        followups: ['7+ Years TA Experience & Clients', 'Web Portfolio (11 Live Sites)', 'Contact & WhatsApp']
      },

      services: {
        topic: 'Services & Collaboration',
        nodeFile: 'services.html',
        nodeButtonLabel: 'Explore Services →',
        headline: 'Enterprise US IT Staffing, Recruitment Ops & Bespoke Web Design',
        lead: 'Partner with Joel Ruthvik for high-velocity US IT talent acquisition, recruitment operations advisory, or modern responsive websites built through TJR TECH.',
        badges: ['US IT Staffing (C2C / W2)', 'Recruitment Ops & BGV', 'Bespoke Web Design', 'Candidate Coaching'],
        bullets: [
          '<strong>Full-Cycle US IT Staffing:</strong> Rapid C2C, W2, Contract, and FTE sourcing, technical screening, and interview coordination for enterprise tech roles.',
          '<strong>Recruitment Operations & Compliance:</strong> Process setup for recruiter training, BGV verification, OPT/CPT documentation, and submission tracking.',
          '<strong>Modern Web Design & Development:</strong> High-impact dark-luxury websites, corporate platforms, and web apps built on React/Next.js, Tailwind CSS, Supabase, and Cloudflare Workers via <strong>TJR TECH</strong>.',
          '<strong>Direct Engagement:</strong> Connect instantly on WhatsApp (<strong>+91 9666889775</strong>) or email <strong>Joel_ruthvik@ventleytech.com</strong>.'
        ],
        actions: [
          { type: 'node', file: 'services.html', label: 'View Full Node → Services', style: 'primary', icon: 'fa-handshake' },
          { type: 'whatsapp', label: 'Message on WhatsApp →', style: 'whatsapp', icon: 'fa-brands fa-whatsapp' },
          { type: 'node', file: 'portfolio.html', label: 'Open Web Portfolio →', style: 'secondary', icon: 'fa-laptop-code' }
        ],
        followups: ['Web Portfolio (11 Live Sites)', '7+ Years TA Experience & Clients', 'Contact & WhatsApp']
      },

      contact: {
        topic: 'Official Contact & WhatsApp',
        nodeFile: 'contact.html',
        nodeButtonLabel: 'Open Contact Node →',
        headline: 'Direct Official Contact Channels for Thummala Joel Ruthvik',
        lead: 'Reach Joel directly for US IT staffing requirements, C2C/W2 consultant submissions, enterprise partnerships, or web design projects via Email, WhatsApp, or LinkedIn.',
        badges: ['WhatsApp: +91 9666889775', 'Hyderabad, Telangana', 'Fast Direct Response', 'LinkedIn Verified'],
        bullets: [
          '<strong>Official Recruitment Email:</strong> <strong>Joel_ruthvik@ventleytech.com</strong> (best for US IT staffing, vendor submissions & hiring requirements).',
          '<strong>Personal / Direct Email:</strong> <strong>joelruthvik@gmail.com</strong> (best for web design inquiries, collaborations & general outreach).',
          '<strong>WhatsApp Direct:</strong> <strong>+91 9666889775</strong> (instant messaging for urgent roles, bench profiles, or project inquiries).',
          '<strong>LinkedIn & Web Presence:</strong> <strong>linkedin.com/in/joelruthvik</strong> • <strong>joelruthvik.com</strong> • Based in Chanda Nagar, Hyderabad, Telangana, India.'
        ],
        actions: [
          { type: 'whatsapp', label: 'Message on WhatsApp →', style: 'whatsapp', icon: 'fa-brands fa-whatsapp' },
          { type: 'email', email: kb.contact.recruitmentEmail, label: 'Email Recruitment Desk →', style: 'primary', icon: 'fa-envelope' },
          { type: 'external', href: kb.contact.linkedin, label: 'LinkedIn Profile ↗', style: 'secondary', icon: 'fa-brands fa-linkedin' },
          { type: 'node', file: 'contact.html', label: 'View Full Node → Contact', style: 'secondary', icon: 'fa-paper-plane' }
        ],
        followups: ['View Live Hiring Updates', 'Who is Joel Ruthvik?', 'Web Portfolio (11 Live Sites)']
      },

      location: {
        topic: 'Location & Timezone',
        nodeFile: 'about.html',
        nodeButtonLabel: 'View About Me →',
        headline: 'Based in Hyderabad, India — Operating Across US EST & CST Timezones',
        lead: 'Thummala Joel Ruthvik is based in Chanda Nagar, Hyderabad, Telangana, India, with extensive experience working US EST/CST staffing schedules and prior career milestones in Vijayawada.',
        badges: ['Chanda Nagar, Hyderabad', 'Telangana, India', 'US EST / CST Operations', 'Remote & Global Ready'],
        bullets: [
          '<strong>Current Base:</strong> Chanda Nagar, Hyderabad, Telangana, India — supporting <strong>Infronex Digital Systems (VentleyTech LLC, PA)</strong>.',
          '<strong>US Timezone Alignment:</strong> Hands-on EST/CST interview coordination, vendor negotiations, and client stakeholder alignment.',
          '<strong>Prior Base:</strong> Built foundational recruitment operations and sourcing expertise in Vijayawada at Teckwizcentric (OPC) and Softworld Technologies.'
        ],
        actions: [
          { type: 'node', file: 'about.html', label: 'View Full Node → About Me', style: 'primary', icon: 'fa-user-tie' },
          { type: 'whatsapp', label: 'Message on WhatsApp →', style: 'whatsapp', icon: 'fa-brands fa-whatsapp' }
        ],
        followups: ['7+ Years TA Experience & Clients', 'Contact & WhatsApp', 'Who is Joel Ruthvik?']
      },

      greeting: {
        topic: 'Joel Intelligence OS',
        nodeFile: 'about.html',
        nodeButtonLabel: 'Explore About Me →',
        headline: 'Hello! Welcome to the Joel Intelligence System (OS V3.0.1)',
        lead: 'I can instantly answer anything about Thummala Joel Ruthvik — his 7+ years in US IT Staffing & Recruitment Operations, enterprise clients, 11 live websites, TJR TECH, education, certifications, active hiring roles, and direct contact channels.',
        badges: ['Instant Q&A Engine', 'Verified Resume Data', '13 System Nodes', 'Zero Latency'],
        bullets: [
          '<strong>Try asking about Career & Clients:</strong> <em>"What is his current company?"</em>, <em>"Which clients has he worked with?"</em>, or <em>"Does he work on C2C/W2?"</em>',
          '<strong>Try asking about Web Portfolio:</strong> <em>"What websites has he built?"</em> or <em>"Tell me about TJR TECH"</em>.',
          '<strong>Try asking about Credentials or Contact:</strong> <em>"What is his education or certifications?"</em> or <em>"How can I contact him?"</em>'
        ],
        actions: [
          { type: 'node', file: 'about.html', label: 'Explore About Me →', style: 'primary', icon: 'fa-user-tie' },
          { type: 'node', file: 'experience.html', label: 'Explore Experience →', style: 'secondary', icon: 'fa-briefcase' },
          { type: 'node', file: 'updates.html', label: 'View Live Hiring Feed →', style: 'secondary', icon: 'fa-bolt' }
        ],
        followups: ['Who is Joel Ruthvik?', '7+ Years TA Experience & Clients', 'Web Portfolio (11 Live Sites)']
      }
    };
  }

  function resolveOSAnswer(rawQuery) {
    const q = normalizeQuery(rawQuery);
    const catalog = buildAnswerCatalog();
    const kb = JOEL_KNOWLEDGE_BASE;

    // 1. Exact quick-ask chip fast paths
    if (q === 'who is joel ruthvik' || q === 'who is joel') return catalog.overview;
    if (q === '7+ years ta experience clients' || q === '7+ years ta experience & clients') return catalog.experience_clients;
    if (q === 'web portfolio 11 live sites' || q === 'web portfolio (11 live sites)') return catalog.portfolio;
    if (q === 'education certifications' || q === 'education & certifications') return catalog.education_certs;
    if (q === 'contact whatsapp' || q === 'contact & whatsapp') return catalog.contact;

    // 2. Spotlight check for any specific website among the 11 live builds
    const matchedSite = kb.portfolio.sites.find((site) => {
      const domainRoot = site.domain.split('.')[0].toLowerCase();
      const siteName = site.name.toLowerCase();
      // Let Infronex / VentleyTech / TJR Tech go to their richer company/founder handlers unless user explicitly asks about website/portfolio
      const isCompanySite = ['infronexsoft', 'ventleytech', 'tjrtech', 'joelruthvik'].includes(domainRoot);
      if (isCompanySite && !/(website|site|web|portfolio|built|design|url|link|domain)/.test(q)) {
        return false;
      }
      return q.includes(domainRoot) || q.includes(siteName) || q.includes(site.domain.toLowerCase());
    });

    if (matchedSite) {
      const base = catalog.portfolio;
      return {
        ...base,
        topic: `Featured Build — ${matchedSite.name}`,
        headline: `${matchedSite.name} (${matchedSite.domain}) — Live Website Built by Joel Ruthvik`,
        lead: `${matchedSite.name} (${matchedSite.domain}) is one of the 11 live production websites engineered and deployed by Joel Ruthvik — categorized under ${matchedSite.tag}.`,
        bullets: [
          `<strong>Spotlight Build:</strong> <strong>${matchedSite.name}</strong> — Live at <strong>${matchedSite.domain}</strong> (${matchedSite.tag}).`,
          ...base.bullets.slice(0, 3)
        ],
        actions: [
          { type: 'external', href: matchedSite.url, label: `Open ${matchedSite.name} ↗`, style: 'primary', icon: 'fa-arrow-up-right-from-square' },
          { type: 'node', file: 'portfolio.html', label: 'Inspect All 11 Live Previews →', style: 'secondary', icon: 'fa-laptop-code' }
        ]
      };
    }

    // 3. Spotlight check for specific past companies (Teckwizcentric or Softworld)
    if (q.includes('teckwiz')) {
      const role = kb.experience[1];
      return {
        ...catalog.experience,
        topic: 'Teckwizcentric Tenure',
        headline: `${role.shortCompany} — ${role.period} (${role.location})`,
        lead: `At ${role.company} in ${role.location} (${role.period}), Joel served as a ${role.role} leading end-to-end recruitment and people operations.`,
        badges: [role.period, role.location, 'Recruitment & People Ops', 'BGV • OPT/CPT • PF/ESI'],
        bullets: [
          `<strong>Operations & Hiring Leadership:</strong> ${role.highlights[0]}`,
          `<strong>Compliance & Cross-Team Execution:</strong> ${role.highlights[1]}`,
          '<strong>Next Career Step:</strong> Joined <strong>Infronex Digital Systems (VentleyTech LLC, PA)</strong> in Hyderabad (Aug 2024 – Present) leading enterprise US IT staffing.'
        ]
      };
    }

    if (q.includes('softworld')) {
      const role = kb.experience[2];
      return {
        ...catalog.experience,
        topic: 'Softworld Technologies Tenure',
        headline: `${role.shortCompany} — ${role.period} (${role.location})`,
        lead: `At ${role.company} in ${role.location} (${role.period}), Joel built his core US IT staffing foundation as a ${role.role}.`,
        badges: [role.period, role.location, 'US IT Sourcing', 'C2C & W2 Rate Negotiation'],
        bullets: [
          `<strong>Sourcing & Vendor Ecosystem:</strong> ${role.highlights[0]}`,
          `<strong>Multi-Portal & Systems Execution:</strong> ${role.highlights[1]}`,
          '<strong>Career Progression:</strong> Advanced to <strong>Teckwizcentric (OPC)</strong> (June 2022 – Aug 2024) and currently <strong>Infronex Digital Systems / VentleyTech LLC</strong> (Aug 2024 – Present).'
        ]
      };
    }

    // 4. Spotlight check for B.Tech AI Capstone (Twitter / LSTM / RNN)
    if (/(twitter|lstm|rnn|capstone|author prediction|sentiment)/.test(q)) {
      return {
        ...catalog.education,
        topic: 'B.Tech AI Capstone Project',
        headline: 'B.Tech Capstone: Prediction of the Author of Twitter Data (RNN / LSTM)',
        lead: 'During his B.Tech. in Computer Science & Engineering (Enikepadu), Joel built an applied deep-learning capstone project titled "Prediction of the Author of Twitter Data" using Recurrent Neural Networks (LSTM).',
        badges: ['B.Tech. CSE Capstone', 'RNN / LSTM', 'Sentiment Analysis', 'Location Detection'],
        bullets: [
          '<strong>Core Architecture:</strong> Leveraged <strong>RNN (LSTM)</strong> sequence modeling to identify tweet authorship patterns.',
          '<strong>Multi-Task Intelligence:</strong> Combined author attribution with <strong>sentiment analysis</strong> and <strong>location detection</strong>.',
          '<strong>Broader Education:</strong> Complemented by a <strong>B.A. in Psychology</strong> (BRAOU, Vijayawada) and NIELIT <strong>Yuva AI for All</strong> certification.'
        ]
      };
    }

    // 5. Weighted multi-intent keyword & synonym scoring
    const intentRules = [
      {
        id: 'greeting',
        exact: ['hi', 'hello', 'hey', 'hola', 'namaste', 'good morning', 'good afternoon', 'good evening', 'help', 'what can you do', 'menu'],
        keywords: ['hello', 'hey', 'greetings', 'assistant', 'start']
      },
      {
        id: 'overview',
        exact: ['tell me about joel', 'who is joel', 'about joel', 'about him', 'introduce joel', 'profile summary', 'executive overview', 'bio', 'summary', 'who is he', 'who is thummala joel ruthvik'],
        keywords: ['about', 'bio', 'overview', 'summary', 'profile', 'background', 'introduce', 'yourself', 'identity', 'thummala', 'ruthvik']
      },
      {
        id: 'current_role',
        exact: ['current company', 'current role', 'where does he work', 'where is he working', 'working now', 'present company', 'tell me about ventleytech', 'tell me about infronex', 'what does he do now'],
        keywords: ['current', 'present', 'now', 'infronex', 'ventleytech', 'ventley', 'pa', 'currently', 'today']
      },
      {
        id: 'experience',
        exact: ['how many years of experience', 'years of experience', 'work experience', 'career history', 'employment history', 'resume', 'cv', 'work history', 'past companies', 'companies worked'],
        keywords: ['experience', 'years', 'career', 'resume', 'cv', 'timeline', 'history', 'tenure', 'worked', 'company', 'companies', 'roles', 'journey', '7+']
      },
      {
        id: 'clients',
        exact: ['which clients', 'enterprise clients', 'who are his clients', 'clients worked with', 'hiring domains', 'industries'],
        keywords: ['client', 'clients', 'tata', 'elxsi', 'ibm', 'capgemini', 'barclays', 'comcast', 'broadridge', 'visa', 'fortune', 'domain', 'domains', 'bfsi', 'banking', 'telecom', 'guidewire', 'salesforce', 'erp']
      },
      {
        id: 'skills_recruitment',
        exact: ['does he work on c2c', 'c2c w2', 'c2c/w2', 'recruitment skills', 'staffing skills', 'sourcing portals', 'visa screening', 'recruitment operations', 'hr ops', 'background verification'],
        keywords: ['c2c', 'w2', 'fte', 'contract', 'staffing', 'recruitment', 'recruiter', 'sourcing', 'boolean', 'dice', 'monster', 'careerbuilder', 'visa', 'opt', 'cpt', 'h1b', 'bgv', 'payslip', 'pf', 'esi', 'payroll', 'immigration', 'onboarding', 'negotiation', 'rate', 'compliance', 'mentor', 'screening', 'talent acquisition']
      },
      {
        id: 'live_hiring',
        exact: ['live hiring', 'open roles', 'current openings', 'job openings', 'is he hiring', 'latest updates', 'active requisitions', 'hiring updates', 'jobs available'],
        keywords: ['hiring', 'jobs', 'job', 'openings', 'opening', 'reqs', 'requisitions', 'vacancy', 'vacancies', 'updates', 'feed', 'apply', 'submit', 'submission', 'looker', 'bigquery', 'snowflake', 'genai']
      },
      {
        id: 'portfolio',
        exact: ['what websites has he built', 'web portfolio', 'show me websites', 'live websites', 'projects built', 'web design portfolio', '11 websites'],
        keywords: ['website', 'websites', 'portfolio', 'sites', 'site', 'web design', 'web development', 'built', 'projects', 'project', 'live', 'previews', 'domains', 'frontend', 'ui', 'ux', 'design', '11']
      },
      {
        id: 'tech_stack',
        exact: ['tech stack', 'technical stack', 'technologies used', 'programming languages', 'frameworks', 'tools used'],
        keywords: ['stack', 'tech', 'react', 'next', 'nextjs', 'tailwind', 'supabase', 'postgresql', 'postgres', 'cloudflare', 'workers', 'github', 'html', 'css', 'javascript', 'js', 'tools', 'skills', 'code', 'coding', 'developer']
      },
      {
        id: 'tjr_tech',
        exact: ['tell me about tjr tech', 'what is tjr tech', 'founder', 'chairman', 'entrepreneur'],
        keywords: ['tjr', 'tjrtech', 'founder', 'chairman', 'agency', 'startup', 'leadership', 'own company']
      },
      {
        id: 'education',
        exact: ['what is his education', 'academic background', 'degrees', 'qualification', 'college', 'university', 'where did he study'],
        keywords: ['education', 'degree', 'degrees', 'b.tech', 'btech', 'b.a', 'ba', 'psychology', 'braou', 'enikepadu', 'chaitanya', 'gannavaram', 'buddhavaram', 'ssc', 'intermediate', 'study', 'studied', 'academic', 'school', 'college', 'university', 'cse']
      },
      {
        id: 'certifications',
        exact: ['what certifications', 'honors and credentials', 'awards', 'achievements', 'certificates'],
        keywords: ['certification', 'certifications', 'cert', 'certs', 'certificate', 'certified', 'credentials', 'credential', 'nielit', 'yuva', 'nsqf', 'android', 'apssdc', 'google', 'cisco', 'cybersecurity', 'typing', 'ratatype', 'rata-type', 'wpm', 'silver', 'badge', 'award', 'awards', 'guest pick', 'honor', 'honors', 'achievement', 'achievements']
      },
      {
        id: 'services',
        exact: ['what services', 'hire joel', 'work with joel', 'can he build a website', 'consulting services'],
        keywords: ['service', 'services', 'hire', 'consulting', 'freelance', 'coaching', 'collaborate', 'partnership', 'offer']
      },
      {
        id: 'contact',
        exact: ['how can i contact him', 'contact information', 'contact details', 'reach joel', 'email address', 'whatsapp number', 'phone number', 'linkedin profile'],
        keywords: ['contact', 'email', 'mail', 'whatsapp', 'number', 'phone', 'reach', 'connect', 'linkedin', 'social', 'message', 'dm', 'chat', 'schedule', 'talk', '9666889775', 'gmail', 'networking']
      },
      {
        id: 'location',
        exact: ['where is he located', 'where does he live', 'location', 'timezone', 'which city'],
        keywords: ['location', 'city', 'hyderabad', 'chanda', 'nagar', 'telangana', 'vijayawada', 'india', 'timezone', 'est', 'cst', 'live', 'based']
      }
    ];

    const scores = {};
    for (const rule of intentRules) {
      let score = 0;
      for (const phrase of rule.exact) {
        if (q === phrase) score += 26;
        else if (phrase.length <= 4 ? hasWord(q, phrase) : q.includes(phrase)) score += 14;
      }
      for (const kw of rule.keywords) {
        if (hasWord(q, kw)) score += 6;
        else if (kw.length >= 5 && q.includes(kw)) score += 4;
      }
      scores[rule.id] = score;
    }

    // Compound query intelligence: Education + Certifications together
    if (scores.education >= 6 && scores.certifications >= 6) {
      return catalog.education_certs;
    }

    // Compound query intelligence: Experience + Clients together (when user explicitly asks about both)
    if (scores.clients >= 6 && (scores.experience >= 10 || scores.current_role >= 10)) {
      return catalog.experience_clients;
    }

    // Pick highest scoring intent
    let bestId = null;
    let bestScore = 0;
    for (const [id, score] of Object.entries(scores)) {
      if (score > bestScore) {
        bestScore = score;
        bestId = id;
      }
    }

    if (bestId && bestScore >= 4) {
      return catalog[bestId];
    }

    // Smart Fallback: NEVER return "no results found" — deliver a rich, tailored executive summary!
    return {
      topic: 'Executive Summary',
      nodeFile: 'about.html',
      nodeButtonLabel: 'View Full Node → About Me',
      headline: 'Here’s a Complete Verified Snapshot of Thummala Joel Ruthvik',
      lead: `Based on your query ("${rawQuery.trim()}"), here is a comprehensive verified overview of Thummala Joel Ruthvik — Talent Acquisition Specialist, Web Designer & Developer, and Founder & Chairman of TJR TECH.`,
      badges: ['7+ Years US IT Staffing', 'Infronex / VentleyTech LLC', '11 Live Websites', 'WhatsApp: +91 9666889775'],
      bullets: [
        '<strong>Experience & Clients:</strong> 7+ years across <strong>Infronex Digital Systems (VentleyTech LLC, PA)</strong>, <strong>Teckwizcentric (OPC)</strong>, and <strong>Softworld Technologies</strong> supporting <strong>Tata Elxsi, IBM, Capgemini, Barclays, and Comcast</strong> (C2C & W2).',
        '<strong>Web Engineering & TJR TECH:</strong> Built <strong>11 live production websites</strong> (infronexsoft.com, tjrtech.in, ventleytech.com, joelruthvik.com & more) using React/Next.js, Tailwind CSS, Supabase, and Cloudflare Workers.',
        '<strong>Education & Credentials:</strong> <strong>B.Tech. (CSE)</strong> + <strong>B.A. Psychology</strong>, RNN (LSTM) Twitter Author Prediction capstone, NIELIT Yuva AI, Google Android (APSSDC), Cisco Cybersecurity, and Guest Pick Award.',
        '<strong>Direct Channels:</strong> Recruitment Email <strong>Joel_ruthvik@ventleytech.com</strong> • Direct Email <strong>joelruthvik@gmail.com</strong> • WhatsApp <strong>+91 9666889775</strong> • <strong>linkedin.com/in/joelruthvik</strong>.'
      ],
      actions: [
        { type: 'node', file: 'about.html', label: 'View Full Node → About Me', style: 'primary', icon: 'fa-user-tie' },
        { type: 'node', file: 'experience.html', label: 'Explore Experience →', style: 'secondary', icon: 'fa-briefcase' },
        { type: 'node', file: 'portfolio.html', label: 'Open Web Portfolio →', style: 'secondary', icon: 'fa-laptop-code' },
        { type: 'whatsapp', label: 'Message on WhatsApp →', style: 'whatsapp', icon: 'fa-brands fa-whatsapp' }
      ],
      followups: ['7+ Years TA Experience & Clients', 'Web Portfolio (11 Live Sites)', 'Education & Certifications', 'Contact & WhatsApp']
    };
  }

  window.resolveOSAnswer = resolveOSAnswer;

  /* ========================================================================
     ACTIVE NODE, NAV, DRAWER & MODAL CONTROLLER
     ======================================================================== */
  let typingTimer = null;
  let thinkingTimer = null;

  function stopOSTimers() {
    if (thinkingTimer) {
      clearTimeout(thinkingTimer);
      thinkingTimer = null;
    }
    if (typingTimer) {
      clearInterval(typingTimer);
      typingTimer = null;
    }
  }

  function getCurrentFile() {
    const raw = (window.location.pathname || '/').split('/').pop() || 'index.html';
    if (!raw || raw === '/') return 'index.html';
    return raw.includes('.') ? raw : `${raw}.html`;
  }

  function getCurrentNode() {
    const file = getCurrentFile().toLowerCase();
    return NODES.find((n) => n.file.toLowerCase() === file) || NODES[0];
  }

  // Shared modal scroll lock helper
  function syncBodyScrollLock() {
    const osEl = document.getElementById('joel-ai-os');
    const drawerEl = document.getElementById('mobile-nav-drawer');
    const isOsOpen = osEl && window.getComputedStyle(osEl).display !== 'none';
    const isDrawerOpen = drawerEl && drawerEl.classList.contains('open');
    const otherModals = ['testimonialModal', 'certificateModal', 'resumeModal', 'articleModal', 'livePreviewModal', 'hiringApplyModal', 'postUpdateModal'];
    const isOtherOpen = otherModals.some((id) => {
      const el = document.getElementById(id);
      return el && !el.classList.contains('hidden') && window.getComputedStyle(el).display !== 'none';
    });

    if (isOsOpen || isDrawerOpen || isOtherOpen) {
      document.body.classList.add('os-modal-open');
    } else {
      document.body.classList.remove('os-modal-open');
    }
  }

  window.syncBodyScrollLock = syncBodyScrollLock;

  // Shared Toast helper (replaces native window.alert)
  window.showSiteToast = function (message, type = 'info') {
    let toast = document.getElementById('site-inline-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'site-inline-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.className = `show ${type === 'error' ? 'toast-error' : type === 'success' ? 'toast-success' : ''}`;
    const icon = type === 'error' ? 'fa-circle-exclamation text-red-400' : type === 'success' ? 'fa-circle-check text-green-400' : 'fa-circle-info text-blue-400';
    toast.innerHTML = `<i class="fa-solid ${icon} text-lg flex-shrink-0"></i><span>${escapeHtml(message)}</span>`;
    clearTimeout(window.__siteToastTimer);
    window.__siteToastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 4500);
  };

  function ensureOSAssistantStructure() {
    // Inject inline Ask button into .os-input-wrapper (once)
    const inputWrap = document.querySelector('#joel-ai-os .os-input-wrapper');
    if (inputWrap && !inputWrap.querySelector('.os-ask-submit-btn')) {
      const askBtn = document.createElement('button');
      askBtn.type = 'button';
      askBtn.className = 'os-ask-submit-btn';
      askBtn.setAttribute('aria-label', 'Ask Joel Intelligence System');
      askBtn.innerHTML = '<span>Ask</span><i class="fa-solid fa-arrow-turn-down fa-rotate-90" aria-hidden="true"></i>';
      askBtn.addEventListener('click', () => {
        const inp = document.getElementById('os-main-input');
        const val = inp ? inp.value.trim() : '';
        window.handleOSQuery(val || 'Who is Joel Ruthvik?');
      });
      inputWrap.appendChild(askBtn);
    }

    // Upgrade #os-response-block with structured header, query echo, streaming body, details & actions
    const respB = document.getElementById('os-response-block');
    if (respB && !respB.dataset.qaUpgraded) {
      respB.dataset.qaUpgraded = 'true';
      respB.innerHTML = `
        <div class="os-ai-card-header">
          <div class="os-ai-brand-row">
            <span class="os-ai-dot" aria-hidden="true"></span>
            <span class="os-ai-label">JOEL AI RESPONSE</span>
            <span id="os-ai-topic-badge" class="os-ai-topic-badge">VERIFIED PROFILE</span>
          </div>
          <button type="button" class="os-clear-answer-btn" onclick="clearOSAnswer()" aria-label="Clear Answer">
            <i class="fa-solid fa-xmark" aria-hidden="true"></i>
            <span>Clear Answer</span>
          </button>
        </div>
        <div id="os-ai-query-echo" class="os-ai-query-echo"></div>
        <div class="thinking-loader" id="os-loader">
          <div class="thinking-dot"></div>
          <div class="thinking-dot"></div>
          <div class="thinking-dot"></div>
        </div>
        <div id="os-ai-headline" class="os-ai-headline"></div>
        <div id="os-text-target" class="response-text"></div>
        <div id="os-ai-details" class="os-ai-details">
          <div id="os-ai-badges" class="os-ai-badges"></div>
          <ul id="os-ai-bullets" class="os-ai-bullets"></ul>
          <div id="os-action-links"></div>
          <div id="os-ai-followups" class="os-ai-followups"></div>
        </div>
      `;
    }

    // Update System Directory label so it clearly shows 13 Nodes
    const dirLabel = document.querySelector('#os-init-view > p');
    if (dirLabel) {
      dirLabel.textContent = 'System Directory (13 Nodes)';
    }
  }

  function highlightRecommendedNode(nodeFile) {
    document.querySelectorAll('#os-init-view .os-card').forEach((card) => {
      if (nodeFile && card.dataset.osFile === nodeFile) {
        card.classList.add('os-recommended');
      } else {
        card.classList.remove('os-recommended');
      }
    });
  }

  function initActiveNodeAndNav() {
    const current = getCurrentNode();

    // 1. Update OS V3.0.1 Active Node status bar
    const statusText = document.querySelector('#joel-ai-os .os-status-tag p');
    if (statusText) {
      statusText.textContent = `OS V3.0.1 // Active Node: ${current.nodeLabel || current.label}`;
    }

    // 2. Sync desktop & mobile horizontal nav bar + active link auto-scroll
    let activeNavLink = null;
    document.querySelectorAll('nav a.nav-link').forEach((link) => {
      const href = (link.getAttribute('href') || '').toLowerCase();
      if (href === current.file.toLowerCase()) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
        activeNavLink = link;
      } else {
        link.classList.remove('active');
        link.removeAttribute('aria-current');
      }
    });

    // Enhance horizontal nav scroller with minimal edge chevrons, mouse-wheel scrolling & active auto-center
    const navEl = document.querySelector('nav');
    const rawScroller = navEl ? (navEl.querySelector('.os-nav-scroller') || navEl.querySelector(':scope > .overflow-x-auto')) : null;
    if (rawScroller && !rawScroller.dataset.scrollEnhanced) {
      rawScroller.dataset.scrollEnhanced = 'true';
      rawScroller.classList.add('os-nav-scroller', 'no-scrollbar');
      rawScroller.setAttribute('aria-label', 'Primary navigation');

      const innerTrack = rawScroller.querySelector(':scope > div');
      if (innerTrack) {
        innerTrack.classList.add('os-nav-track');
      }

      const shell = document.createElement('div');
      shell.className = 'os-nav-scroll-shell';
      rawScroller.parentNode.insertBefore(shell, rawScroller);

      const leftBtn = document.createElement('button');
      leftBtn.type = 'button';
      leftBtn.className = 'os-nav-arrow os-nav-arrow-left';
      leftBtn.setAttribute('aria-label', 'Scroll navigation left');
      leftBtn.innerHTML = '<i class="fa-solid fa-chevron-left" aria-hidden="true"></i>';

      const rightBtn = document.createElement('button');
      rightBtn.type = 'button';
      rightBtn.className = 'os-nav-arrow os-nav-arrow-right';
      rightBtn.setAttribute('aria-label', 'Scroll navigation right');
      rightBtn.innerHTML = '<i class="fa-solid fa-chevron-right" aria-hidden="true"></i>';

      shell.appendChild(leftBtn);
      shell.appendChild(rawScroller);
      shell.appendChild(rightBtn);

      const updateNavArrows = () => {
        const maxScroll = Math.max(0, rawScroller.scrollWidth - rawScroller.clientWidth);
        const canScrollLeft = rawScroller.scrollLeft > 4;
        const canScrollRight = maxScroll > 4 && rawScroller.scrollLeft < maxScroll - 4;
        leftBtn.classList.toggle('is-visible', canScrollLeft);
        rightBtn.classList.toggle('is-visible', canScrollRight);
      };

      const scrollByStep = (dir) => {
        const step = Math.max(220, Math.round(rawScroller.clientWidth * 0.55));
        rawScroller.scrollBy({ left: dir * step, behavior: 'smooth' });
      };

      leftBtn.addEventListener('click', () => scrollByStep(-1));
      rightBtn.addEventListener('click', () => scrollByStep(1));

      rawScroller.addEventListener('wheel', (e) => {
        const maxScroll = rawScroller.scrollWidth - rawScroller.clientWidth;
        if (maxScroll <= 2) return;
        if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
          e.preventDefault();
          rawScroller.scrollLeft += e.deltaY;
        }
      }, { passive: false });

      rawScroller.addEventListener('scroll', updateNavArrows, { passive: true });
      window.addEventListener('resize', updateNavArrows, { passive: true });
      if (typeof ResizeObserver !== 'undefined') {
        const navRO = new ResizeObserver(updateNavArrows);
        navRO.observe(rawScroller);
        if (innerTrack) navRO.observe(innerTrack);
      }

      const centerActiveLink = () => {
        if (activeNavLink && typeof activeNavLink.scrollIntoView === 'function') {
          activeNavLink.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        }
        updateNavArrows();
      };

      requestAnimationFrame(() => {
        centerActiveLink();
        setTimeout(updateNavArrows, 350);
      });
      window.addEventListener('load', () => {
        centerActiveLink();
        setTimeout(updateNavArrows, 350);
      }, { once: true });
    }

    // 3. Upgrade System Directory grid & Q&A structure inside #joel-ai-os
    ensureOSAssistantStructure();
    const osGrid = document.querySelector('#os-init-view .os-grid');
    if (osGrid) {
      osGrid.innerHTML = NODES.map((node) => {
        const isCurrent = node.file === current.file;
        return `<button type="button" class="os-card text-left ${isCurrent ? 'os-active' : ''}" data-os-file="${node.file}" onclick="handleOSCardSelect('${node.file}')"><i class="fa-solid ${node.icon}"></i><h4>${node.dirLabel}</h4></button>`;
      }).join('');
    }

    // Fix FA Pro sparkle icon in OS search input if present
    const osSparkle = document.querySelector('#joel-ai-os .fa-sparkles');
    if (osSparkle) {
      osSparkle.classList.remove('fa-sparkles');
      osSparkle.classList.add('fa-bolt');
    }

    // 4. Inject Mobile Menu Toggle & Drawer into <nav>
    const nav = document.querySelector('nav');
    if (nav && !document.getElementById('mobile-nav-drawer')) {
      const topRow = nav.querySelector(':scope > div:first-child');
      const osBtn = topRow ? topRow.querySelector('button[onclick*="openJoelOS"]') : null;

      if (topRow && osBtn) {
        const actionsWrap = document.createElement('div');
        actionsWrap.className = 'os-nav-actions';
        osBtn.parentNode.insertBefore(actionsWrap, osBtn);
        actionsWrap.appendChild(osBtn);

        const toggleBtn = document.createElement('button');
        toggleBtn.id = 'mobile-nav-toggle';
        toggleBtn.type = 'button';
        toggleBtn.setAttribute('aria-label', 'Toggle navigation menu');
        toggleBtn.setAttribute('aria-expanded', 'false');
        toggleBtn.setAttribute('aria-controls', 'mobile-nav-drawer');
        toggleBtn.innerHTML = '<i class="fa-solid fa-bars text-base"></i>';
        toggleBtn.addEventListener('click', window.toggleMobileMenu);
        actionsWrap.appendChild(toggleBtn);
      }

      const drawer = document.createElement('div');
      drawer.id = 'mobile-nav-drawer';
      drawer.setAttribute('role', 'navigation');
      drawer.setAttribute('aria-label', 'Mobile navigation');
      drawer.innerHTML = `<div class="mobile-drawer-grid">${NODES.map((node) => {
        const isCurrent = node.file === current.file;
        return `<a href="${node.file}" class="mobile-drawer-link ${isCurrent ? 'active' : ''}" ${isCurrent ? 'aria-current="page"' : ''}>
          <span class="flex items-center gap-3"><i class="fa-solid ${node.icon} text-blue-500 w-4 text-center"></i><span>${node.label}</span></span>
          ${isCurrent ? '<span class="mobile-drawer-badge">ACTIVE</span>' : '<i class="fa-solid fa-chevron-right text-[10px] opacity-40"></i>'}
        </a>`;
      }).join('')}</div>`;
      nav.appendChild(drawer);
    }

    // 5. Backdrop click-to-close on #joel-ai-os
    const osOverlay = document.getElementById('joel-ai-os');
    if (osOverlay && !osOverlay.dataset.coreBound) {
      osOverlay.dataset.coreBound = 'true';
      osOverlay.addEventListener('click', (e) => {
        if (e.target === osOverlay) {
          window.closeJoelOS();
        }
      });
    }
  }

  // Unified Mobile Menu Toggle
  window.toggleMobileMenu = function () {
    const drawer = document.getElementById('mobile-nav-drawer') || document.getElementById('mobile-menu');
    const toggleBtn = document.getElementById('mobile-nav-toggle');
    if (!drawer) return;
    const willOpen = !drawer.classList.contains('open');
    drawer.classList.toggle('open', willOpen);
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-expanded', String(willOpen));
      toggleBtn.innerHTML = willOpen
        ? '<i class="fa-solid fa-xmark text-lg"></i>'
        : '<i class="fa-solid fa-bars text-base"></i>';
    }
    syncBodyScrollLock();
  };

  window.closeMobileMenu = function () {
    const drawer = document.getElementById('mobile-nav-drawer');
    const toggleBtn = document.getElementById('mobile-nav-toggle');
    if (!drawer || !drawer.classList.contains('open')) return;
    drawer.classList.remove('open');
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-expanded', 'false');
      toggleBtn.innerHTML = '<i class="fa-solid fa-bars text-base"></i>';
    }
    syncBodyScrollLock();
  };

  // Unified Joel Intelligence OS Functions
  window.openJoelOS = function () {
    window.closeMobileMenu();
    ensureOSAssistantStructure();
    const os = document.getElementById('joel-ai-os');
    if (!os) return;
    os.style.display = 'flex';
    syncBodyScrollLock();
    if (typeof gsap !== 'undefined') {
      gsap.to(os, { opacity: 1, duration: 0.28 });
      gsap.fromTo('#os-modal', { scale: 0.95, y: 18, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.4, ease: 'expo.out' });
    } else {
      os.style.opacity = '1';
    }
    window.renderSuggestions();
    setTimeout(() => {
      const inp = document.getElementById('os-main-input');
      if (inp && window.innerWidth >= 768) inp.focus();
    }, 220);
  };

  window.closeJoelOS = function () {
    const os = document.getElementById('joel-ai-os');
    if (!os || window.getComputedStyle(os).display === 'none') return;
    stopOSTimers();
    if (typeof gsap !== 'undefined') {
      gsap.to('#os-modal', { scale: 0.96, y: 14, opacity: 0, duration: 0.2 });
      gsap.to(os, {
        opacity: 0,
        duration: 0.2,
        delay: 0.04,
        onComplete: () => {
          os.style.display = 'none';
          window.resetOS();
          syncBodyScrollLock();
        }
      });
    } else {
      os.style.display = 'none';
      window.resetOS();
      syncBodyScrollLock();
    }
  };

  window.renderSuggestions = function (activeQuery) {
    const el = document.getElementById('os-suggestions');
    if (!el) return;
    const normActive = normalizeQuery(activeQuery || '');
    el.innerHTML = SUGGESTIONS.map((s) => {
      const isSelected = normActive && normalizeQuery(s) === normActive;
      const safeArg = s.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
      return `<button type="button" class="suggestion-pill ${isSelected ? 'is-selected' : ''}" onclick="handleOSQuery('${safeArg}')">${escapeHtml(s)}</button>`;
    }).join('');
  };

  window.handleOSCardSelect = function (file) {
    const current = getCurrentNode();
    if (file === current.file) {
      window.closeJoelOS();
      return;
    }
    window.location.href = file;
  };

  function buildActionElement(action, currentNode) {
    const styleClass =
      action.style === 'primary'
        ? 'os-action-btn os-action-btn-primary'
        : action.style === 'whatsapp'
          ? 'os-action-btn os-action-btn-whatsapp'
          : 'os-action-btn os-action-btn-secondary';

    const iconClass = action.icon
      ? (action.icon.includes('fa-brands') || action.icon.includes('fa-regular') ? action.icon : `fa-solid ${action.icon}`)
      : 'fa-solid fa-arrow-right';

    if (action.type === 'whatsapp') {
      const a = document.createElement('a');
      a.className = styleClass;
      a.href = `${JOEL_KNOWLEDGE_BASE.contact.whatsappUrl}?text=${encodeURIComponent('Hi Joel, I connected via your Joel Intelligence System portfolio and would like to get in touch.')}`;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.innerHTML = `<i class="${iconClass}" aria-hidden="true"></i><span>${escapeHtml(action.label)}</span>`;
      return a;
    }

    if (action.type === 'email') {
      const a = document.createElement('a');
      a.className = styleClass;
      const recipient = action.email || JOEL_KNOWLEDGE_BASE.contact.recruitmentEmail;
      a.href = `mailto:${recipient}?subject=${encodeURIComponent('Inquiry via Joel Intelligence System Portfolio')}`;
      a.innerHTML = `<i class="${iconClass}" aria-hidden="true"></i><span>${escapeHtml(action.label)}</span>`;
      return a;
    }

    if (action.type === 'external') {
      const a = document.createElement('a');
      a.className = styleClass;
      a.href = action.href;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.innerHTML = `<i class="${iconClass}" aria-hidden="true"></i><span>${escapeHtml(action.label)}</span>`;
      return a;
    }

    // Internal node link
    const isHere = action.file && currentNode && action.file.toLowerCase() === currentNode.file.toLowerCase();
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = styleClass;
    if (isHere) {
      btn.innerHTML = `<i class="fa-solid fa-check" aria-hidden="true"></i><span>Viewing ${escapeHtml(currentNode.label)} Node</span>`;
      btn.onclick = () => window.closeJoelOS();
    } else {
      btn.innerHTML = `<i class="${iconClass}" aria-hidden="true"></i><span>${escapeHtml(action.label)}</span>`;
      btn.onclick = () => {
        window.location.href = action.file;
      };
    }
    return btn;
  }

  window.handleOSQuery = function (query) {
    const trimmed = String(query || '').trim();
    if (!trimmed) return;

    ensureOSAssistantStructure();
    stopOSTimers();

    const inputEl = document.getElementById('os-main-input');
    if (inputEl) inputEl.value = trimmed;
    window.renderSuggestions(trimmed);

    const respB = document.getElementById('os-response-block');
    const loader = document.getElementById('os-loader');
    const topicBadge = document.getElementById('os-ai-topic-badge');
    const queryEcho = document.getElementById('os-ai-query-echo');
    const headlineEl = document.getElementById('os-ai-headline');
    const textT = document.getElementById('os-text-target');
    const detailsEl = document.getElementById('os-ai-details');
    const badgesEl = document.getElementById('os-ai-badges');
    const bulletsEl = document.getElementById('os-ai-bullets');
    const linksT = document.getElementById('os-action-links');
    const followupsEl = document.getElementById('os-ai-followups');
    const initV = document.getElementById('os-init-view');
    const scrollBox = document.querySelector('#joel-ai-os .os-content-scroll');

    if (!respB || !loader || !textT || !linksT) return;

    // Keep the 13-node System Directory visible right below the answer card!
    if (initV) initV.style.display = 'block';
    respB.style.display = 'block';
    loader.style.display = 'flex';
    if (topicBadge) topicBadge.textContent = 'ANALYZING QUERY';
    if (queryEcho) queryEcho.innerHTML = `<i class="fa-solid fa-terminal text-blue-400 text-[10px]" aria-hidden="true"></i><span>Asked:</span> &ldquo;${escapeHtml(trimmed)}&rdquo;`;
    if (headlineEl) headlineEl.textContent = '';
    textT.innerHTML = '';
    if (detailsEl) detailsEl.classList.remove('is-visible');
    if (badgesEl) badgesEl.innerHTML = '';
    if (bulletsEl) bulletsEl.innerHTML = '';
    linksT.innerHTML = '';
    if (followupsEl) followupsEl.innerHTML = '';

    if (scrollBox) {
      scrollBox.scrollTo({ top: 0, behavior: 'smooth' });
    }

    const answer = resolveOSAnswer(trimmed);
    const current = getCurrentNode();
    highlightRecommendedNode(answer.nodeFile);

    thinkingTimer = setTimeout(() => {
      loader.style.display = 'none';
      if (topicBadge) topicBadge.textContent = answer.topic || 'JOEL AI';
      if (headlineEl) headlineEl.textContent = answer.headline || '';

      // Populate badges, structured bullets, action buttons & followups before smooth reveal
      if (badgesEl) {
        badgesEl.innerHTML = (answer.badges || [])
          .map((b) => `<span class="os-ai-badge"><i class="fa-solid fa-bolt text-blue-400 text-[9px]" aria-hidden="true"></i>${escapeHtml(b)}</span>`)
          .join('');
      }

      if (bulletsEl) {
        bulletsEl.innerHTML = (answer.bullets || []).map((item) => `<li>${item}</li>`).join('');
      }

      const actions = Array.isArray(answer.actions) && answer.actions.length
        ? answer.actions
        : [{ type: 'node', file: answer.nodeFile || 'about.html', label: answer.nodeButtonLabel || 'View Full Node →', style: 'primary', icon: 'fa-arrow-right' }];

      // Guarantee every answer includes a View Full Node button if not already present
      const hasNodeBtn = actions.some((a) => a.type === 'node');
      const finalActions = hasNodeBtn
        ? actions
        : [{ type: 'node', file: answer.nodeFile || 'about.html', label: answer.nodeButtonLabel || 'View Full Node →', style: 'primary', icon: 'fa-arrow-right' }, ...actions];

      finalActions.forEach((act) => {
        linksT.appendChild(buildActionElement(act, current));
      });

      if (followupsEl && Array.isArray(answer.followups) && answer.followups.length) {
        followupsEl.innerHTML =
          '<span class="os-followup-label">Ask next:</span>' +
          answer.followups
            .map((fp) => {
              const safeFp = fp.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
              return `<button type="button" class="os-followup-chip" onclick="handleOSQuery('${safeFp}')">${escapeHtml(fp)}</button>`;
            })
            .join('');
      }

      // Smooth streaming / typing animation for the lead answer
      const fullText = String(answer.lead || '');
      let cursorIndex = 0;
      const stepSize = Math.max(3, Math.ceil(fullText.length / 42));

      const textSpan = document.createElement('span');
      const cursorSpan = document.createElement('span');
      cursorSpan.className = 'os-typing-cursor';
      cursorSpan.setAttribute('aria-hidden', 'true');
      textT.innerHTML = '';
      textT.appendChild(textSpan);
      textT.appendChild(cursorSpan);

      typingTimer = setInterval(() => {
        cursorIndex = Math.min(fullText.length, cursorIndex + stepSize);
        textSpan.textContent = fullText.slice(0, cursorIndex);
        if (cursorIndex >= fullText.length) {
          clearInterval(typingTimer);
          typingTimer = null;
          cursorSpan.remove();
          if (detailsEl) {
            detailsEl.classList.add('is-visible');
          }
        }
      }, 15);
    }, 220);
  };

  window.clearOSAnswer = function () {
    window.resetOS();
    const inp = document.getElementById('os-main-input');
    if (inp) inp.focus();
  };

  window.resetOS = function () {
    stopOSTimers();
    const inp = document.getElementById('os-main-input');
    const resp = document.getElementById('os-response-block');
    const init = document.getElementById('os-init-view');
    const details = document.getElementById('os-ai-details');
    if (inp) inp.value = '';
    if (resp) resp.style.display = 'none';
    if (details) details.classList.remove('is-visible');
    if (init) init.style.display = 'block';
    highlightRecommendedNode(null);
    window.renderSuggestions('');
  };

  // Unified Keyboard Shortcuts (avoid duplicate listeners)
  if (!window.__siteCoreKeyBound) {
    window.__siteCoreKeyBound = true;
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        const os = document.getElementById('joel-ai-os');
        if (os && window.getComputedStyle(os).display !== 'none') {
          window.closeJoelOS();
        } else {
          window.openJoelOS();
        }
      } else if (e.key === 'Escape') {
        window.closeJoelOS();
        window.closeMobileMenu();
        if (typeof window.closeTestimonial === 'function') window.closeTestimonial();
        if (typeof window.closeCertificate === 'function') window.closeCertificate();
        if (typeof window.closeResumeModal === 'function') window.closeResumeModal();
        if (typeof window.closeArticleModal === 'function') window.closeArticleModal();
        if (typeof window.closeLivePreviewModal === 'function') window.closeLivePreviewModal();
        if (typeof window.closeHiringApplyModal === 'function') window.closeHiringApplyModal();
        if (typeof window.closePostUpdateModal === 'function') window.closePostUpdateModal();
      } else if (e.key === 'Enter' && document.activeElement && document.activeElement.id === 'os-main-input') {
        e.preventDefault();
        window.handleOSQuery(document.activeElement.value);
      }
    });
  }

  // Close mobile drawer when resizing up to desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768) {
      window.closeMobileMenu();
    }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initActiveNodeAndNav);
  } else {
    initActiveNodeAndNav();
  }
})();
