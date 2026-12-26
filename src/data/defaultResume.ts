import type { ResumeColors, ResumeData, TemplateId } from '../types'

export const classicColors: ResumeColors = {
  name: '#2a2a2a',
  text: '#444444',
  accent: '#8a8a8a',
  sidebar: '#ffffff',
  sections: {
    contact: '#3a3a3a',
    education: '#3a3a3a',
    skills: '#3a3a3a',
    languages: '#3a3a3a',
    summary: '#3a3a3a',
    experience: '#3a3a3a',
    certifications: '#3a3a3a',
    projects: '#3a3a3a',
  },
}

export const modernColors: ResumeColors = {
  name: '#ffffff',
  text: '#444444',
  accent: '#1d5a1a',
  sidebar: '#0a5a08',
  sections: {
    contact: '#ffffff',
    education: '#1d5a1a',
    skills: '#ffffff',
    languages: '#ffffff',
    summary: '#1d5a1a',
    experience: '#1d5a1a',
    certifications: '#1d5a1a',
    projects: '#1d5a1a',
  },
}

export const creativeColors: ResumeColors = {
  name: '#ffffff',
  text: '#3d3d3d',
  accent: '#d1e1eb',
  sidebar: '#1a2f3d',
  sections: {
    contact: '#8e5298',
    education: '#8e5298',
    skills: '#8e5298',
    languages: '#8e5298',
    summary: '#d7e3ea',
    experience: '#8e5298',
    certifications: '#8e5298',
    projects: '#8e5298',
  },
}

export const defaultResume: ResumeData = {
  name: 'Olivia Wilson',
  title: 'Marketing Manager',
  photo: '',
  phone: '+123-456-7890',
  email: 'hello@reallygreatsite.com',
  location: '123 Anywhere St., Any City',
  website: 'www.reallygreatsite.com',
  social: '',
  summary:
    'Experienced and results-driven Marketing Manager with a proven track record in developing and executing successful marketing strategies. I am seeking a challenging role where I can contribute my skills in strategic planning, team leadership, and creative problem-solving to achieve business objectives.',
  education: [
    {
      id: 'edu-1',
      years: '2029 - 2030',
      school: 'Borcelle University',
      location: '',
      details: ['Master of Business Management'],
    },
    {
      id: 'edu-2',
      years: '2025 - 2029',
      school: 'Borcelle University',
      location: '',
      details: ['Bachelor of Business Management', 'GPA: 3.8 / 4.0'],
    },
  ],
  skills: [
    'Project Management',
    'Public Relations',
    'Teamwork',
    'Time Management',
    'Leadership',
    'Effective Communication',
    'Critical Thinking',
  ],
  languages: [
    'English: Fluent',
    'French: Fluent',
    'German: Basics',
    'Spanish: Intermediate',
  ],
  certifications: [
    'Certified Marketing Professional',
    'Google Analytics Certified',
  ],
  projects: [],
  experience: [
    {
      id: 'exp-1',
      company: 'Borcelle Studio',
      location: 'Any City',
      dates: '2030 - PRESENT',
      role: 'Marketing Manager & Specialist',
      bullets: [
        'Led the development and implementation of comprehensive marketing strategies that resulted in a 20% increase in brand visibility and a 15% growth in sales within the first year.',
        'Successfully launched and managed multiple cross-channel campaigns, including digital marketing, social media, and traditional advertising, resulting in improved customer acquisition and retention rates.',
      ],
    },
    {
      id: 'exp-2',
      company: 'Fauget Studio',
      location: 'Any City',
      dates: '2025 - 2029',
      role: 'Marketing Manager & Specialist',
      bullets: [
        'Conducted market research to identify emerging trends and consumer preferences, providing valuable insights for product development and positioning.',
        'Oversaw the creation of engaging content for various platforms, collaborating with internal teams and external agencies to ensure brand consistency and relevance.',
      ],
    },
    {
      id: 'exp-3',
      company: 'Studio Shodwe',
      location: 'Any City',
      dates: '2024 - 2025',
      role: 'Marketing Manager & Specialist',
      bullets: [
        'Developed and executed targeted marketing campaigns, resulting in a 25% increase in lead generation.',
        'Implemented SEO strategies that improved website traffic by 30%, enhancing online visibility and positioning the company.',
        'Collaborated with sales teams to create effective sales collateral, presentations, and promotional materials.',
      ],
    },
  ],
  colors: classicColors,
}

export const modernResume: ResumeData = {
  name: 'Michael Johnson',
  title: 'Sales Associate',
  photo: '/avatar3.png',
  phone: '(555)555-5555',
  email: 'michael@example.com',
  location: 'Lakeside, CA 92051',
  website: '',
  social: '',
  summary:
    'Dynamic Sales Associate with a proven track record of boosting sales by 15%, enhancing customer satisfaction, and leading teams using strategic CRM solutions.',
  education: [
    {
      id: 'edu-m1',
      years: '2016-05',
      school: 'University of Southern California',
      location: 'Sunnyvale, CA',
      details: ['Master of Business Administration: Management'],
    },
    {
      id: 'edu-m2',
      years: '2014-05',
      school: 'California State University',
      location: 'Sunnyvale, CA',
      details: ['Bachelor of Arts: Marketing'],
    },
  ],
  skills: [
    'Negotiation Techniques',
    'Customer Relationship Management',
    'Team Leadership',
    'Sales Strategy',
    'Market Analysis',
  ],
  languages: ['Spanish', 'French', 'German'],
  certifications: [
    'Certified Sales Professional - National Association of Sales Professionals',
    'CRM Specialist - Salesforce Academy',
  ],
  projects: [],
  experience: [
    {
      id: 'exp-m1',
      company: 'Retail Solutions Co.',
      location: 'Lakeside, CA',
      dates: '2023-12 - 2025-12',
      role: 'Sales Associate',
      bullets: [
        'Increased sales by 15% in two quarters',
        'Managed and trained a team of 5 associates',
        'Implemented CRM software, boosting efficiency',
      ],
    },
    {
      id: 'exp-m2',
      company: 'GoodsPlus Enterprises',
      location: 'Lakeside, CA',
      dates: '2018-06 - 2023-11',
      role: 'Customer Relations Specialist',
      bullets: [
        'Fostered client links, improving retention by 20%',
        'Handled customer inquiries, resolving them swiftly',
        'Created reports to analyze sale trends monthly',
      ],
    },
    {
      id: 'exp-m3',
      company: 'Global Merchandisers Inc.',
      location: 'Riverside, CA',
      dates: '2016-12 - 2018-05',
      role: 'Sales Account Manager',
      bullets: [
        'Expanded accounts by 30% through strategic sales',
        'Developed marketing strategies that increased ROI',
        'Led negotiation talks, enhancing partner deals',
      ],
    },
  ],
  colors: modernColors,
}

export const creativeResume: ResumeData = {
  name: 'Petra Svobodová',
  title: 'Motion Designer',
  photo: '/avatar3.png',
  phone: '+420 731 248 736',
  email: 'petra@novoresume.com',
  location: 'Prague, Czechia',
  website: 'petrasvobodova.tv',
  social: '@petrasvobodova',
  summary:
    '6 years of experience creating animation for brands, streaming platforms, and game studios across Europe. Work spans broadcast idents, explainer campaigns with 50M+ combined views, and a title sequence shortlisted at a European motion festival. Fluent across 2D and 3D pipelines (After Effects, Cinema 4D, Blender), and known for boards that survive contact with the client almost unchanged.',
  education: [
    {
      id: 'edu-c1',
      years: '09 / 2016 - 06 / 2018',
      school: 'UMPRUM - Academy of Arts, Architecture and Design',
      location: 'Prague, Czechia',
      details: ['MgA in Film and TV Graphics'],
    },
    {
      id: 'edu-c2',
      years: '09 / 2013 - 06 / 2016',
      school: 'Tomas Bata University',
      location: 'Zlín, Czechia',
      details: ['BcA in Multimedia Design'],
    },
  ],
  skills: [
    '2D and 3D motion design',
    'After Effects (expert)',
    'Cinema 4D',
    'Blender',
    'Illustrator and Photoshop',
    'Redshift',
    'Storyboarding and animatics',
    'Typography in motion',
    'Broadcast packages and idents',
    'Template and toolkit systems',
    'Sound-design collaboration',
    'Team direction and client presentation',
  ],
  languages: [
    'Czech: Native',
    'English: Fluent',
    'German: Fluent',
    'Italian: Fluent',
  ],
  certifications: [
    'Maxon Certified Cinema 4D Professional | 01 / 2022',
    'School of Motion - Advanced Motion Methods | 01 / 2021',
  ],
  experience: [
    {
      id: 'exp-c1',
      company: 'Oktagon MMA / freelance roster via Studio Najbrt',
      location: 'Prague, Czechia',
      dates: '03 / 2023 - Present',
      role: 'Senior Motion Designer',
      bullets: [
        'Design and animate broadcast packages, event openers, and social motion content for one of Europe\'s fastest-growing sports promotions (broadcasts reaching 1M+ viewers per event)',
        'Created the 2025 event-opener package: 14 deliverables adapted across TV, arena screens, and social, delivered 2 weeks early',
        'Built a modular template system in After Effects that lets the in-house team produce fight-card graphics 4x faster',
        'Direct 2-3 freelance animators per project cycle; run reviews and maintain the motion style guide',
      ],
    },
    {
      id: 'exp-c2',
      company: 'STV (streaming/entertainment clients via Boogiefilms)',
      location: 'Prague, Czechia',
      dates: '06 / 2020 - 03 / 2023',
      role: 'Motion Designer',
      bullets: [
        'Animated explainer and campaign videos for fintech and e-commerce clients in CZ, DE, and UK markets; combined campaign views exceeded 50M',
        'Designed and animated a channel rebrand package (idents, lower thirds, promo toolkit) rolled out across a national broadcaster\'s digital channels',
        'Created a game trailer for an indie studio that passed 3M views and was featured on a major gaming news channel',
      ],
    },
    {
      id: 'exp-c3',
      company: 'McCANN Prague',
      location: 'Prague, Czechia',
      dates: '07 / 2018 - 05 / 2020',
      role: 'Junior Motion Designer',
      bullets: [
        'Produced social and digital animation for FMCG and telecom accounts; 300+ deliverables across formats and languages',
      ],
    },
  ],
  projects: [
    {
      id: 'proj-c1',
      name: 'Waterlines title sequence',
      details: [
        'Self-initiated title sequence for a fictional series; shortlisted in the title-design category at a European motion design festival and featured on a leading motion-design showcase site.',
      ],
    },
  ],
  colors: creativeColors,
}

export const minimalColors: ResumeColors = {
  name: '#111827',
  text: '#374151',
  accent: '#2563eb',
  sidebar: '#ffffff',
  sections: {
    contact: '#4b5563',
    education: '#2563eb',
    skills: '#2563eb',
    languages: '#2563eb',
    summary: '#2563eb',
    experience: '#2563eb',
    certifications: '#2563eb',
    projects: '#2563eb',
  },
}

export const executiveColors: ResumeColors = {
  name: '#1b2a4a',
  text: '#3f3f46',
  accent: '#b8956a',
  sidebar: '#fbfaf7',
  sections: {
    contact: '#52525b',
    education: '#1b2a4a',
    skills: '#1b2a4a',
    languages: '#1b2a4a',
    summary: '#1b2a4a',
    experience: '#1b2a4a',
    certifications: '#1b2a4a',
    projects: '#1b2a4a',
  },
}

export const techColors: ResumeColors = {
  name: '#0f172a',
  text: '#334155',
  accent: '#0284c7',
  sidebar: '#0f172a',
  sections: {
    contact: '#38bdf8',
    education: '#0369a1',
    skills: '#38bdf8',
    languages: '#38bdf8',
    summary: '#0369a1',
    experience: '#0369a1',
    certifications: '#0369a1',
    projects: '#0369a1',
  },
}

export const timelineColors: ResumeColors = {
  name: '#ffffff',
  text: '#374151',
  accent: '#14b8a6',
  sidebar: '#0f766e',
  sections: {
    contact: '#ffffff',
    education: '#0f766e',
    skills: '#0f766e',
    languages: '#0f766e',
    summary: '#0f766e',
    experience: '#0f766e',
    certifications: '#0f766e',
    projects: '#0f766e',
  },
}

export const boldColors: ResumeColors = {
  name: '#18181b',
  text: '#3f3f46',
  accent: '#4f46e5',
  sidebar: '#eef2ff',
  sections: {
    contact: '#52525b',
    education: '#4f46e5',
    skills: '#4f46e5',
    languages: '#4f46e5',
    summary: '#4f46e5',
    experience: '#4f46e5',
    certifications: '#4f46e5',
    projects: '#4f46e5',
  },
}

export const minimalResume: ResumeData = {
  name: 'Priya Shah',
  title: 'Product Manager',
  photo: '',
  phone: '+1 415 555 0148',
  email: 'priya.shah@email.com',
  location: 'San Francisco, CA',
  website: 'priyashah.dev',
  social: '',
  summary:
    'Product manager with 7 years of experience shipping B2B SaaS products. I turn customer research into clear roadmaps, partner closely with engineering and design, and measure success by adoption, retention, and revenue.',
  education: [
    {
      id: 'edu-min-1',
      years: '2016 - 2018',
      school: 'UC Berkeley Haas',
      location: 'Berkeley, CA',
      details: ['MBA, Strategy'],
    },
    {
      id: 'edu-min-2',
      years: '2012 - 2016',
      school: 'University of Illinois',
      location: 'Urbana, IL',
      details: ['B.S. Computer Science'],
    },
  ],
  skills: [
    'Product strategy',
    'Roadmapping',
    'User research',
    'SQL',
    'A/B testing',
    'Stakeholder management',
    'Agile delivery',
  ],
  languages: ['English: Fluent', 'Hindi: Native', 'Spanish: Intermediate'],
  certifications: ['Pragmatic Institute Certified', 'CSPO'],
  projects: [],
  experience: [
    {
      id: 'exp-min-1',
      company: 'Northstar Analytics',
      location: 'San Francisco, CA',
      dates: '2022 - Present',
      role: 'Senior Product Manager',
      bullets: [
        'Led a 9-person squad that launched usage-based pricing, lifting expansion revenue by 18% in two quarters.',
        'Rebuilt onboarding from research insights and raised activation from 41% to 63%.',
      ],
    },
    {
      id: 'exp-min-2',
      company: 'Harbor Cloud',
      location: 'San Jose, CA',
      dates: '2019 - 2022',
      role: 'Product Manager',
      bullets: [
        'Owned the admin console used by 12,000 customers and cut support tickets by 27%.',
        'Shipped role-based permissions with design and security, unblocking enterprise deals.',
      ],
    },
    {
      id: 'exp-min-3',
      company: 'Lumen Apps',
      location: 'Chicago, IL',
      dates: '2018 - 2019',
      role: 'Associate Product Manager',
      bullets: [
        'Ran discovery interviews and wrote specs for a mobile reporting feature adopted by 8,000 users.',
      ],
    },
  ],
  colors: minimalColors,
}

export const executiveResume: ResumeData = {
  name: 'James Whitaker',
  title: 'Finance Director',
  photo: '',
  phone: '+1 212 555 0194',
  email: 'james.whitaker@email.com',
  location: 'New York, NY',
  website: '',
  social: 'linkedin.com/in/jameswhitaker',
  summary:
    'Finance director with 14 years of experience leading FP&A, treasury, and board reporting for growth-stage and public companies. Known for tightening forecasts, funding expansion, and giving leadership a clear view of cash and risk.',
  education: [
    {
      id: 'edu-ex-1',
      years: '2010',
      school: 'Columbia Business School',
      location: 'New York, NY',
      details: ['MBA, Finance'],
    },
    {
      id: 'edu-ex-2',
      years: '2006',
      school: 'University of Virginia',
      location: 'Charlottesville, VA',
      details: ['B.S. Economics'],
    },
  ],
  skills: [
    'FP&A leadership',
    'Board reporting',
    'Capital planning',
    'M&A integration',
    'Treasury',
    'Team leadership',
  ],
  languages: ['English: Native', 'French: Professional'],
  certifications: ['CFA Charterholder', 'CPA'],
  projects: [],
  experience: [
    {
      id: 'exp-ex-1',
      company: 'Meridian Health Group',
      location: 'New York, NY',
      dates: '2020 - Present',
      role: 'Finance Director',
      bullets: [
        'Direct a 16-person finance team and a $420M operating budget across four business units.',
        'Improved forecast accuracy to within 3% and shortened the monthly close from 12 days to 7.',
        'Partnered with the CEO on a $60M credit facility that funded two clinic acquisitions.',
      ],
    },
    {
      id: 'exp-ex-2',
      company: 'Atlantic Retail Co.',
      location: 'Boston, MA',
      dates: '2015 - 2020',
      role: 'Head of FP&A',
      bullets: [
        'Built the annual planning process used by 40 department leaders.',
        'Identified $8.4M in cost savings without reducing store coverage.',
      ],
    },
    {
      id: 'exp-ex-3',
      company: 'Pinnacle Advisory',
      location: 'New York, NY',
      dates: '2011 - 2015',
      role: 'Senior Financial Analyst',
      bullets: [
        'Supported diligence and integration models for mid-market transactions.',
      ],
    },
  ],
  colors: executiveColors,
}

export const techResume: ResumeData = {
  name: 'Aisha Rahman',
  title: 'Software Engineer',
  photo: '/avatar3.png',
  phone: '+1 206 555 0172',
  email: 'aisha.rahman@email.com',
  location: 'Seattle, WA',
  website: 'aisharahman.dev',
  social: 'github.com/aisharahman',
  summary:
    'Full-stack engineer who builds reliable product features end to end. I care about clean APIs, accessible interfaces, and shipping work that holds up in production.',
  education: [
    {
      id: 'edu-tech-1',
      years: '2015 - 2019',
      school: 'University of Washington',
      location: 'Seattle, WA',
      details: ['B.S. Computer Science'],
    },
  ],
  skills: [
    'TypeScript',
    'React',
    'Node.js',
    'PostgreSQL',
    'AWS',
    'GraphQL',
    'CI/CD',
    'System design',
  ],
  languages: ['English: Fluent', 'Urdu: Native', 'Arabic: Conversational'],
  certifications: ['AWS Certified Developer'],
  projects: [
    {
      id: 'proj-tech-1',
      name: 'OpenQueue',
      details: [
        'Open-source job runner used by 1,200 GitHub stars; added retries, metrics, and a dashboard.',
      ],
    },
    {
      id: 'proj-tech-2',
      name: 'Clinic Notes',
      details: [
        'Side project that helps small clinics search visit notes; built with React and Postgres.',
      ],
    },
  ],
  experience: [
    {
      id: 'exp-tech-1',
      company: 'Cascade Payments',
      location: 'Seattle, WA',
      dates: '2022 - Present',
      role: 'Senior Software Engineer',
      bullets: [
        'Led the rewrite of the payouts service, cutting failed transfers by 34%.',
        'Mentored three engineers and introduced contract tests across four services.',
      ],
    },
    {
      id: 'exp-tech-2',
      company: 'Brightline Health',
      location: 'Remote',
      dates: '2019 - 2022',
      role: 'Software Engineer',
      bullets: [
        'Built patient scheduling in React and Node, supporting 90k monthly bookings.',
        'Reduced page load time by 40% through query tuning and code splitting.',
      ],
    },
  ],
  colors: techColors,
}

export const timelineResume: ResumeData = {
  name: 'Daniel Cho',
  title: 'Operations Manager',
  photo: '',
  phone: '+1 312 555 0166',
  email: 'daniel.cho@email.com',
  location: 'Chicago, IL',
  website: '',
  social: '',
  summary:
    'Operations manager who builds calm, measurable processes for growing teams. I improve fulfillment speed, vendor performance, and frontline training without adding overhead.',
  education: [
    {
      id: 'edu-tl-1',
      years: '2014 - 2016',
      school: 'Northwestern University',
      location: 'Evanston, IL',
      details: ['M.S. Operations Management'],
    },
    {
      id: 'edu-tl-2',
      years: '2010 - 2014',
      school: 'University of Michigan',
      location: 'Ann Arbor, MI',
      details: ['B.A. Economics'],
    },
  ],
  skills: [
    'Process design',
    'Vendor management',
    'KPI reporting',
    'Team coaching',
    'Inventory planning',
    'Cross-functional delivery',
  ],
  languages: ['English: Native', 'Korean: Fluent'],
  certifications: ['Lean Six Sigma Green Belt', 'PMP'],
  projects: [],
  experience: [
    {
      id: 'exp-tl-1',
      company: 'Lakeshore Logistics',
      location: 'Chicago, IL',
      dates: '2021 - Present',
      role: 'Operations Manager',
      bullets: [
        'Raised on-time fulfillment from 91% to 97% across three warehouses.',
        'Renegotiated carrier contracts and saved $640k in annual freight spend.',
      ],
    },
    {
      id: 'exp-tl-2',
      company: 'Field & Grain',
      location: 'Chicago, IL',
      dates: '2017 - 2021',
      role: 'Operations Supervisor',
      bullets: [
        'Led a 22-person shift and cut order errors by 31% with a new pick checklist.',
        'Launched a weekly KPI review that made bottlenecks visible to leadership.',
      ],
    },
    {
      id: 'exp-tl-3',
      company: 'Metro Supply',
      location: 'Detroit, MI',
      dates: '2014 - 2017',
      role: 'Operations Analyst',
      bullets: [
        'Built inventory dashboards that reduced stockouts during peak season.',
      ],
    },
  ],
  colors: timelineColors,
}

export const boldResume: ResumeData = {
  name: 'Sofia Alvarez',
  title: 'UX Designer',
  photo: '/avatar3.png',
  phone: '+1 503 555 0133',
  email: 'sofia.alvarez@email.com',
  location: 'Portland, OR',
  website: 'sofiaalvarez.design',
  social: '@sofiaalvarez',
  summary:
    'UX designer who turns messy product problems into simple flows. I run research, prototype quickly, and work with engineers until the shipped experience matches the intent.',
  education: [
    {
      id: 'edu-bold-1',
      years: '2014 - 2018',
      school: 'Rhode Island School of Design',
      location: 'Providence, RI',
      details: ['BFA, Graphic Design'],
    },
  ],
  skills: [
    'User research',
    'Interaction design',
    'Figma',
    'Prototyping',
    'Design systems',
    'Usability testing',
    'Workshop facilitation',
  ],
  languages: ['English: Fluent', 'Spanish: Native'],
  certifications: ['NN/g UX Certification'],
  projects: [
    {
      id: 'proj-bold-1',
      name: 'CarePath redesign',
      details: [
        'Redesigned appointment booking for a regional clinic network and lifted completion by 22%.',
      ],
    },
  ],
  experience: [
    {
      id: 'exp-bold-1',
      company: 'Willow Studio',
      location: 'Portland, OR',
      dates: '2021 - Present',
      role: 'Senior UX Designer',
      bullets: [
        'Own research and design for a SaaS billing product used by 40,000 customers.',
        'Built a shared component library that cut design-to-dev handoff time in half.',
      ],
    },
    {
      id: 'exp-bold-2',
      company: 'North & Co.',
      location: 'Seattle, WA',
      dates: '2018 - 2021',
      role: 'Product Designer',
      bullets: [
        'Designed onboarding for a marketplace app and improved week-one retention by 15%.',
        'Facilitated monthly usability tests and turned findings into prioritized fixes.',
      ],
    },
  ],
  colors: boldColors,
}

export const academicColors: ResumeColors = {
  name: '#1e3a5f',
  text: '#334155',
  accent: '#9f1239',
  sidebar: '#f8fafc',
  sections: {
    contact: '#475569',
    education: '#9f1239',
    skills: '#9f1239',
    languages: '#9f1239',
    summary: '#9f1239',
    experience: '#9f1239',
    certifications: '#9f1239',
    projects: '#9f1239',
  },
}

export const clinicalColors: ResumeColors = {
  name: '#ffffff',
  text: '#334155',
  accent: '#0d9488',
  sidebar: '#0f766e',
  sections: {
    contact: '#ffffff',
    education: '#0f766e',
    skills: '#0f766e',
    languages: '#0f766e',
    summary: '#0f766e',
    experience: '#0f766e',
    certifications: '#0f766e',
    projects: '#0f766e',
  },
}

export const compactColors: ResumeColors = {
  name: '#111827',
  text: '#374151',
  accent: '#b45309',
  sidebar: '#fffbeb',
  sections: {
    contact: '#4b5563',
    education: '#b45309',
    skills: '#b45309',
    languages: '#b45309',
    summary: '#b45309',
    experience: '#b45309',
    certifications: '#b45309',
    projects: '#b45309',
  },
}

export const splitColors: ResumeColors = {
  name: '#ffffff',
  text: '#1f2937',
  accent: '#be185d',
  sidebar: '#831843',
  sections: {
    contact: '#fbcfe8',
    education: '#9d174d',
    skills: '#fbcfe8',
    languages: '#fbcfe8',
    summary: '#9d174d',
    experience: '#9d174d',
    certifications: '#9d174d',
    projects: '#9d174d',
  },
}

export const monogramColors: ResumeColors = {
  name: '#1c1917',
  text: '#44403c',
  accent: '#a16207',
  sidebar: '#1c1917',
  sections: {
    contact: '#57534e',
    education: '#a16207',
    skills: '#a16207',
    languages: '#a16207',
    summary: '#a16207',
    experience: '#a16207',
    certifications: '#a16207',
    projects: '#a16207',
  },
}

export const editorialColors: ResumeColors = {
  name: '#111827',
  text: '#374151',
  accent: '#dc2626',
  sidebar: '#fef2f2',
  sections: {
    contact: '#4b5563',
    education: '#dc2626',
    skills: '#dc2626',
    languages: '#dc2626',
    summary: '#dc2626',
    experience: '#dc2626',
    certifications: '#dc2626',
    projects: '#dc2626',
  },
}

export const metroColors: ResumeColors = {
  name: '#0c4a6e',
  text: '#334155',
  accent: '#0284c7',
  sidebar: '#e0f2fe',
  sections: {
    contact: '#334155',
    education: '#0369a1',
    skills: '#0369a1',
    languages: '#0369a1',
    summary: '#0369a1',
    experience: '#0369a1',
    certifications: '#0369a1',
    projects: '#0369a1',
  },
}

export const pastelColors: ResumeColors = {
  name: '#4c1d95',
  text: '#4b5563',
  accent: '#7c3aed',
  sidebar: '#ede9fe',
  sections: {
    contact: '#6b7280',
    education: '#7c3aed',
    skills: '#7c3aed',
    languages: '#7c3aed',
    summary: '#7c3aed',
    experience: '#7c3aed',
    certifications: '#7c3aed',
    projects: '#7c3aed',
  },
}

export const midnightColors: ResumeColors = {
  name: '#f8fafc',
  text: '#334155',
  accent: '#d4af37',
  sidebar: '#0b1220',
  sections: {
    contact: '#cbd5e1',
    education: '#a16207',
    skills: '#a16207',
    languages: '#a16207',
    summary: '#a16207',
    experience: '#a16207',
    certifications: '#a16207',
    projects: '#a16207',
  },
}

export const bannerColors: ResumeColors = {
  name: '#ffffff',
  text: '#3f3f46',
  accent: '#c2410c',
  sidebar: '#9a3412',
  sections: {
    contact: '#ffedd5',
    education: '#9a3412',
    skills: '#9a3412',
    languages: '#9a3412',
    summary: '#9a3412',
    experience: '#9a3412',
    certifications: '#9a3412',
    projects: '#9a3412',
  },
}

export const ledgerColors: ResumeColors = {
  name: '#0f172a',
  text: '#334155',
  accent: '#1e3a8a',
  sidebar: '#f8f5ef',
  sections: {
    contact: '#475569',
    education: '#1e3a8a',
    skills: '#1e3a8a',
    languages: '#1e3a8a',
    summary: '#1e3a8a',
    experience: '#1e3a8a',
    certifications: '#1e3a8a',
    projects: '#1e3a8a',
  },
}

export const railColors: ResumeColors = {
  name: '#14532d',
  text: '#365314',
  accent: '#16a34a',
  sidebar: '#14532d',
  sections: {
    contact: '#3f6212',
    education: '#166534',
    skills: '#166534',
    languages: '#166534',
    summary: '#166534',
    experience: '#166534',
    certifications: '#166534',
    projects: '#166534',
  },
}

export const academicResume: ResumeData = {
  name: 'Elena Voss',
  title: 'Research Scientist',
  photo: '',
  phone: '+1 617 555 0142',
  email: 'elena.voss@email.com',
  location: 'Cambridge, MA',
  website: 'elenavoss.lab',
  social: '',
  summary:
    'Research scientist studying climate adaptation in coastal cities. I publish peer-reviewed work, lead field teams, and turn findings into guidance city planners can use.',
  education: [
    {
      id: 'edu-ac-1',
      years: '2016',
      school: 'MIT',
      location: 'Cambridge, MA',
      details: ['Ph.D. Environmental Science'],
    },
    {
      id: 'edu-ac-2',
      years: '2011',
      school: 'University of Edinburgh',
      location: 'Edinburgh, UK',
      details: ['M.Sc. Earth Science'],
    },
  ],
  skills: ['Field research', 'Statistical modeling', 'Grant writing', 'GIS', 'Science communication'],
  languages: ['English: Fluent', 'German: Native'],
  certifications: ['IRB Certified Researcher'],
  projects: [
    {
      id: 'proj-ac-1',
      name: 'Coastal Risk Atlas',
      details: ['Open dataset of flood exposure for 40 coastal towns, cited in three municipal plans.'],
    },
  ],
  experience: [
    {
      id: 'exp-ac-1',
      company: 'Harbor Institute',
      location: 'Cambridge, MA',
      dates: '2019 - Present',
      role: 'Senior Research Scientist',
      bullets: [
        'Lead a 6-person lab studying sea-level risk for municipal partners.',
        'Published 9 papers and raised $1.8M in competitive grants.',
      ],
    },
    {
      id: 'exp-ac-2',
      company: 'Woods Hole',
      location: 'Woods Hole, MA',
      dates: '2016 - 2019',
      role: 'Postdoctoral Fellow',
      bullets: [
        'Built a shoreline model adopted by two state agencies.',
      ],
    },
  ],
  colors: academicColors,
}

export const clinicalResume: ResumeData = {
  name: 'Maya Chen',
  title: 'Registered Nurse',
  photo: '/avatar3.png',
  phone: '+1 713 555 0188',
  email: 'maya.chen@email.com',
  location: 'Houston, TX',
  website: '',
  social: '',
  summary:
    'Registered nurse with 8 years in medical-surgical and step-down units. I keep handoffs clear, coach new nurses, and focus on safe discharges patients can follow at home.',
  education: [
    {
      id: 'edu-cl-1',
      years: '2014 - 2016',
      school: 'UTHealth Houston',
      location: 'Houston, TX',
      details: ['B.S.N.'],
    },
  ],
  skills: ['Patient assessment', 'Care coordination', 'EHR documentation', 'Precepting', 'Wound care'],
  languages: ['English: Fluent', 'Mandarin: Native'],
  certifications: ['RN License, Texas', 'BLS', 'ACLS'],
  projects: [],
  experience: [
    {
      id: 'exp-cl-1',
      company: 'Memorial Hermann',
      location: 'Houston, TX',
      dates: '2020 - Present',
      role: 'Charge Nurse, Med-Surg',
      bullets: [
        'Coordinate a 28-bed unit and keep shift staffing matched to acuity.',
        'Cut missed medication scans by 22% with a bedside checklist.',
      ],
    },
    {
      id: 'exp-cl-2',
      company: 'St. Luke’s Health',
      location: 'Houston, TX',
      dates: '2016 - 2020',
      role: 'Staff Nurse',
      bullets: [
        'Precepted 12 new graduates and built a week-one orientation guide.',
      ],
    },
  ],
  colors: clinicalColors,
}

export const compactResume: ResumeData = {
  name: 'Noah Patel',
  title: 'Staff Accountant',
  photo: '',
  phone: '+1 404 555 0119',
  email: 'noah.patel@email.com',
  location: 'Atlanta, GA',
  website: '',
  social: '',
  summary:
    'Staff accountant who closes the books on time and explains the numbers in plain language. Comfortable with reconciliations, audit support, and month-end reporting.',
  education: [
    {
      id: 'edu-cp-1',
      years: '2015 - 2019',
      school: 'Georgia State University',
      location: 'Atlanta, GA',
      details: ['B.B.A. Accounting'],
    },
  ],
  skills: ['Month-end close', 'Reconciliations', 'Excel', 'NetSuite', 'Audit support'],
  languages: ['English: Fluent', 'Gujarati: Native'],
  certifications: ['CPA Candidate'],
  projects: [],
  experience: [
    {
      id: 'exp-cp-1',
      company: 'Peachtree Foods',
      location: 'Atlanta, GA',
      dates: '2022 - Present',
      role: 'Staff Accountant',
      bullets: [
        'Own the monthly close for two entities and deliver the package by business day 6.',
        'Reconciled 40 balance-sheet accounts and cleared a three-year backlog.',
      ],
    },
    {
      id: 'exp-cp-2',
      company: 'Lane & Co.',
      location: 'Atlanta, GA',
      dates: '2019 - 2022',
      role: 'Accounting Associate',
      bullets: [
        'Prepared audit schedules that cut PBC requests by a third.',
      ],
    },
  ],
  colors: compactColors,
}

export const splitResume: ResumeData = {
  name: 'Hannah Brooks',
  title: 'HR Business Partner',
  photo: '/avatar3.png',
  phone: '+1 303 555 0164',
  email: 'hannah.brooks@email.com',
  location: 'Denver, CO',
  website: '',
  social: 'linkedin.com/in/hannahbrooks',
  summary:
    'HR business partner for growing teams. I help managers hire well, handle hard conversations, and keep policies simple enough that people actually use them.',
  education: [
    {
      id: 'edu-sp-1',
      years: '2013 - 2017',
      school: 'University of Colorado',
      location: 'Boulder, CO',
      details: ['B.A. Psychology'],
    },
  ],
  skills: ['Hiring', 'Employee relations', 'Coaching', 'Policy design', 'HRIS'],
  languages: ['English: Native'],
  certifications: ['SHRM-CP'],
  projects: [],
  experience: [
    {
      id: 'exp-sp-1',
      company: 'Summit Outdoor',
      location: 'Denver, CO',
      dates: '2021 - Present',
      role: 'HR Business Partner',
      bullets: [
        'Partner with four department heads covering 180 employees.',
        'Redesigned the interview loop and cut time-to-offer from 41 days to 24.',
      ],
    },
    {
      id: 'exp-sp-2',
      company: 'Front Range Labs',
      location: 'Boulder, CO',
      dates: '2018 - 2021',
      role: 'HR Generalist',
      bullets: [
        'Launched a manager toolkit that lowered repeat employee-relations cases.',
      ],
    },
  ],
  colors: splitColors,
}

export const monogramResume: ResumeData = {
  name: 'Lucas Moreau',
  title: 'Architect',
  photo: '',
  phone: '+1 512 555 0190',
  email: 'lucas.moreau@email.com',
  location: 'Austin, TX',
  website: 'moreaustudio.com',
  social: '',
  summary:
    'Architect focused on public buildings that are calm, durable, and easy to maintain. I lead design from the first sketch through construction administration.',
  education: [
    {
      id: 'edu-mo-1',
      years: '2012',
      school: 'Rice University',
      location: 'Houston, TX',
      details: ['M.Arch'],
    },
    {
      id: 'edu-mo-2',
      years: '2010',
      school: 'Tulane University',
      location: 'New Orleans, LA',
      details: ['B.A. Architecture'],
    },
  ],
  skills: ['Concept design', 'Construction documents', 'Client presentations', 'Revit', 'Site planning'],
  languages: ['English: Fluent', 'French: Native'],
  certifications: ['Registered Architect, Texas'],
  projects: [
    {
      id: 'proj-mo-1',
      name: 'Riverside Library',
      details: ['Lead designer for a 28,000 sq ft branch that opened on schedule in 2024.'],
    },
  ],
  experience: [
    {
      id: 'exp-mo-1',
      company: 'Moreau Studio',
      location: 'Austin, TX',
      dates: '2018 - Present',
      role: 'Principal Architect',
      bullets: [
        'Direct civic and education projects from programming through closeout.',
        'Won two regional design awards for public libraries.',
      ],
    },
    {
      id: 'exp-mo-2',
      company: 'Hill & Gray',
      location: 'Houston, TX',
      dates: '2012 - 2018',
      role: 'Project Architect',
      bullets: [
        'Produced construction documents for three K-12 campuses.',
      ],
    },
  ],
  colors: monogramColors,
}

export const editorialResume: ResumeData = {
  name: 'Amara Okonkwo',
  title: 'Journalist',
  photo: '',
  phone: '+1 202 555 0137',
  email: 'amara.okonkwo@email.com',
  location: 'Washington, DC',
  website: 'amaraokonkwo.com',
  social: '@amaraokonkwo',
  summary:
    'Journalist covering housing, transit, and local government. I report from records and interviews, then write stories that readers can act on.',
  education: [
    {
      id: 'edu-ed-1',
      years: '2011 - 2015',
      school: 'Howard University',
      location: 'Washington, DC',
      details: ['B.A. Journalism'],
    },
  ],
  skills: ['Investigative reporting', 'Public records', 'Interviewing', 'Editing', 'Newsletter writing'],
  languages: ['English: Fluent', 'Igbo: Conversational'],
  certifications: [],
  projects: [
    {
      id: 'proj-ed-1',
      name: 'The Vacant Block',
      details: ['Series on unused city land that prompted a council hearing and a new tracking dashboard.'],
    },
  ],
  experience: [
    {
      id: 'exp-ed-1',
      company: 'Capital Ledger',
      location: 'Washington, DC',
      dates: '2019 - Present',
      role: 'City Reporter',
      bullets: [
        'Cover housing and transit for a daily read by 90,000 subscribers.',
        'Broke a story on delayed bus contracts that led to a public audit.',
      ],
    },
    {
      id: 'exp-ed-2',
      company: 'Metro Desk',
      location: 'Baltimore, MD',
      dates: '2015 - 2019',
      role: 'Reporter',
      bullets: [
        'Wrote daily local news and a weekly neighborhood newsletter.',
      ],
    },
  ],
  colors: editorialColors,
}

export const metroResume: ResumeData = {
  name: 'Ryan Cole',
  title: 'Data Analyst',
  photo: '',
  phone: '+1 612 555 0155',
  email: 'ryan.cole@email.com',
  location: 'Minneapolis, MN',
  website: '',
  social: '',
  summary:
    'Data analyst who turns messy operational data into reports leaders use every week. I work in SQL, build clear dashboards, and check the numbers before they go out.',
  education: [
    {
      id: 'edu-mt-1',
      years: '2014 - 2018',
      school: 'University of Minnesota',
      location: 'Minneapolis, MN',
      details: ['B.S. Statistics'],
    },
  ],
  skills: ['SQL', 'Python', 'Tableau', 'Excel', 'Experiment analysis'],
  languages: ['English: Native'],
  certifications: ['Tableau Desktop Specialist'],
  projects: [
    {
      id: 'proj-mt-1',
      name: 'Retention dashboard',
      details: ['Weekly view of churn by plan that product and finance now share.'],
    },
  ],
  experience: [
    {
      id: 'exp-mt-1',
      company: 'Northwind Retail',
      location: 'Minneapolis, MN',
      dates: '2021 - Present',
      role: 'Data Analyst',
      bullets: [
        'Own the weekly sales pack used by the executive team.',
        'Rebuilt the customer table and cut report refresh time from 40 minutes to 6.',
      ],
    },
    {
      id: 'exp-mt-2',
      company: 'Lakes Analytics',
      location: 'St. Paul, MN',
      dates: '2018 - 2021',
      role: 'Analyst',
      bullets: [
        'Supported A/B tests for a subscription app with 200k users.',
      ],
    },
  ],
  colors: metroColors,
}

export const pastelResume: ResumeData = {
  name: 'Leah Kim',
  title: 'People Operations',
  photo: '/avatar3.png',
  phone: '+1 646 555 0128',
  email: 'leah.kim@email.com',
  location: 'New York, NY',
  website: '',
  social: '',
  summary:
    'People operations lead for startups. I set up hiring, onboarding, and benefits so a growing team can stay organized without a heavy process.',
  education: [
    {
      id: 'edu-pa-1',
      years: '2012 - 2016',
      school: 'NYU',
      location: 'New York, NY',
      details: ['B.A. Sociology'],
    },
  ],
  skills: ['Onboarding', 'Benefits', 'HR systems', 'Hiring ops', 'Internal comms'],
  languages: ['English: Fluent', 'Korean: Fluent'],
  certifications: ['SHRM-CP'],
  projects: [],
  experience: [
    {
      id: 'exp-pa-1',
      company: 'Kindred Apps',
      location: 'New York, NY',
      dates: '2020 - Present',
      role: 'People Operations Lead',
      bullets: [
        'Built hiring and onboarding for a team that grew from 25 to 90 people.',
        'Moved benefits and payroll into one system and cut monthly errors to near zero.',
      ],
    },
    {
      id: 'exp-pa-2',
      company: 'Studio North',
      location: 'Brooklyn, NY',
      dates: '2016 - 2020',
      role: 'People Coordinator',
      bullets: [
        'Ran recruiting coordination and a monthly all-hands.',
      ],
    },
  ],
  colors: pastelColors,
}

export const midnightResume: ResumeData = {
  name: 'Omar Haddad',
  title: 'Strategy Consultant',
  photo: '',
  phone: '+1 312 555 0177',
  email: 'omar.haddad@email.com',
  location: 'Chicago, IL',
  website: '',
  social: 'linkedin.com/in/omarhaddad',
  summary:
    'Strategy consultant who helps leadership teams choose where to grow and where to stop. I turn interviews and numbers into a plan the operating team can run.',
  education: [
    {
      id: 'edu-mi-1',
      years: '2014',
      school: 'University of Chicago Booth',
      location: 'Chicago, IL',
      details: ['MBA'],
    },
    {
      id: 'edu-mi-2',
      years: '2009',
      school: 'University of Michigan',
      location: 'Ann Arbor, MI',
      details: ['B.B.A. Finance'],
    },
  ],
  skills: ['Market strategy', 'Due diligence', 'Executive facilitation', 'Financial modeling'],
  languages: ['English: Fluent', 'Arabic: Native'],
  certifications: [],
  projects: [],
  experience: [
    {
      id: 'exp-mi-1',
      company: 'Halcyon Partners',
      location: 'Chicago, IL',
      dates: '2018 - Present',
      role: 'Engagement Manager',
      bullets: [
        'Lead growth and cost studies for mid-market industrial clients.',
        'Advised a $90M acquisition that closed on the recommended terms.',
      ],
    },
    {
      id: 'exp-mi-2',
      company: 'Northbridge',
      location: 'Chicago, IL',
      dates: '2014 - 2018',
      role: 'Consultant',
      bullets: [
        'Built pricing models that lifted margin by 4 points for a logistics client.',
      ],
    },
  ],
  colors: midnightColors,
}

export const railResume: ResumeData = {
  name: 'Nina Berg',
  title: 'Legal Counsel',
  photo: '',
  phone: '+1 617 555 0199',
  email: 'nina.berg@email.com',
  location: 'Boston, MA',
  website: '',
  social: '',
  summary:
    'In-house counsel for a software company. I draft commercial contracts, advise product on privacy, and keep the sales team moving without adding surprise risk.',
  education: [
    {
      id: 'edu-rl-1',
      years: '2013',
      school: 'Boston University School of Law',
      location: 'Boston, MA',
      details: ['J.D.'],
    },
    {
      id: 'edu-rl-2',
      years: '2010',
      school: 'Tufts University',
      location: 'Medford, MA',
      details: ['B.A. Political Science'],
    },
  ],
  skills: ['Commercial contracts', 'Privacy', 'Vendor negotiation', 'Employment advice'],
  languages: ['English: Native', 'Swedish: Conversational'],
  certifications: ['Admitted, Massachusetts'],
  projects: [],
  experience: [
    {
      id: 'exp-rl-1',
      company: 'Harbor Software',
      location: 'Boston, MA',
      dates: '2019 - Present',
      role: 'Legal Counsel',
      bullets: [
        'Own the customer contract playbook used by a 20-person sales team.',
        'Closed 140 agreements last year with a median turnaround of 5 days.',
      ],
    },
    {
      id: 'exp-rl-2',
      company: 'Keene & Walsh',
      location: 'Boston, MA',
      dates: '2013 - 2019',
      role: 'Associate',
      bullets: [
        'Negotiated SaaS and services agreements for technology clients.',
      ],
    },
  ],
  colors: railColors,
}

export const bannerResume: ResumeData = {
  name: 'Grace Adeyemi',
  title: 'Product Marketing Manager',
  photo: '',
  phone: '+1 415 555 0164',
  email: 'grace.adeyemi@email.com',
  location: 'San Francisco, CA',
  website: 'graceadeyemi.com',
  social: '',
  summary:
    'Product marketer who turns launches into pipeline. I write positioning, brief campaigns, and measure what actually moves revenue.',
  education: [
    {
      id: 'edu-bn-1',
      years: '2014 - 2018',
      school: 'Howard University',
      location: 'Washington, DC',
      details: ['B.A. Communications'],
    },
  ],
  skills: [
    'Positioning',
    'Launch planning',
    'Sales enablement',
    'Messaging',
    'Competitive research',
  ],
  languages: ['English: Fluent', 'Yoruba: Native'],
  certifications: ['Pragmatic Marketing Certified'],
  projects: [
    {
      id: 'proj-bn-1',
      name: 'Launch kit',
      details: [
        'Reusable messaging templates adopted by product, sales, and support.',
      ],
    },
  ],
  experience: [
    {
      id: 'exp-bn-1',
      company: 'Northline',
      location: 'San Francisco, CA',
      dates: '2021 - Present',
      role: 'Senior Product Marketing Manager',
      bullets: [
        'Launched a pricing page that lifted trial-to-paid conversion by 18%.',
        'Built the sales narrative used in 40 enterprise deals.',
      ],
    },
    {
      id: 'exp-bn-2',
      company: 'Fieldnote',
      location: 'Oakland, CA',
      dates: '2018 - 2021',
      role: 'Product Marketing Manager',
      bullets: ['Ran three product launches and grew organic signups 2.4x.'],
    },
  ],
  colors: bannerColors,
}

export const ledgerResume: ResumeData = {
  name: 'Thomas Nguyen',
  title: 'Financial Analyst',
  photo: '',
  phone: '+1 212 555 0144',
  email: 'thomas.nguyen@email.com',
  location: 'New York, NY',
  website: '',
  social: '',
  summary:
    'Financial analyst supporting planning and monthly close. I build models leaders can question, and I keep forecasts tied to how the business actually runs.',
  education: [
    {
      id: 'edu-ld-1',
      years: '2013 - 2017',
      school: 'NYU Stern',
      location: 'New York, NY',
      details: ['B.S. Finance'],
    },
  ],
  skills: [
    'Forecasting',
    'Financial modeling',
    'Variance analysis',
    'Excel',
    'Board reporting',
  ],
  languages: ['English: Fluent', 'Vietnamese: Native'],
  certifications: ['CFA Level II'],
  projects: [],
  experience: [
    {
      id: 'exp-ld-1',
      company: 'Meridian Retail',
      location: 'New York, NY',
      dates: '2020 - Present',
      role: 'Senior Financial Analyst',
      bullets: [
        'Own the monthly forecast for a $240M retail division.',
        'Cut close time by 3 days with a shared reporting pack.',
      ],
    },
    {
      id: 'exp-ld-2',
      company: 'Harbor Bank',
      location: 'New York, NY',
      dates: '2017 - 2020',
      role: 'Financial Analyst',
      bullets: [
        'Built credit memos and variance reports for commercial lending.',
      ],
    },
  ],
  colors: ledgerColors,
}

const resumesByTemplate: Record<TemplateId, ResumeData> = {
  classic: defaultResume,
  modern: modernResume,
  creative: creativeResume,
  minimal: minimalResume,
  executive: executiveResume,
  tech: techResume,
  timeline: timelineResume,
  bold: boldResume,
  academic: academicResume,
  clinical: clinicalResume,
  compact: compactResume,
  split: splitResume,
  monogram: monogramResume,
  editorial: editorialResume,
  metro: metroResume,
  pastel: pastelResume,
  midnight: midnightResume,
  rail: railResume,
  banner: bannerResume,
  ledger: ledgerResume,
}

export function resumeForTemplate(template: TemplateId): ResumeData {
  return resumesByTemplate[template]
}

export function createId(prefix: string) {
  return `${prefix}-${crypto.randomUUID()}`
}
