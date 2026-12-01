const en = {
  nav: {
    profile: 'Profile',
    work: 'Work',
    cases: 'Cases',
    stack: 'Stack',
    contact: 'Contact',
    status: 'Salvador, BR · remote-ready',
    switchToDark: 'Switch to dark theme',
    switchToLight: 'Switch to light theme',
    language: 'Language',
    openMenu: 'Open menu',
    closeMenu: 'Close menu'
  },
  hero: {
    status: 'Open to opportunities',
    title:
      'Full-Stack Developer focused on building useful products and solving real-world problems.',
    subtitle:
      'Over 3 years of experience building web platforms, APIs, integrations and automations with React, Next.js, Node.js and TypeScript, while applying AI to real-world products.',
    metrics: [
      {
        prefix: '+',
        value: 34,
        suffix: '%',
        label: 'conversion on promotional campaigns'
      },
      {
        prefix: '~',
        value: 85,
        suffix: '',
        label: 'employees on the back-office platform I built'
      },
      {
        prefix: '',
        value: 30,
        suffix: '%+',
        label: 'less operational execution time'
      },
      {
        prefix: '',
        value: 2,
        suffix: '×',
        label: 'Twilio developer certifications'
      }
    ],
    emailButton: 'Email me',
    downloadCV: 'Download CV',
    linkToCV:
      'https://drive.google.com/file/d/1I9P7aBJK-dt-vVVsr0yzzsGWAoaseYC7/view?usp=sharing'
  },
  profile: {
    title: 'Profile',
    photoAlt: 'Lucas Veloso',
    photoCaption: 'Lucas Veloso, Salvador, BR',
    paragraphs: [
      "I'm a Software Engineer working mainly with JavaScript and TypeScript, especially React, Next.js and Node.js, with additional experience in Python.",
      "I work across the full stack, building and maintaining web applications, APIs, integrations and automations, from omnichannel platforms to internal business systems. I've also built LLM-powered features with LangGraph and LangChain.",
      'I like solving complex technical problems by understanding their root causes and building practical, scalable solutions.'
    ]
  },
  work: {
    title: 'Work',
    roles: [
      {
        period: 'Dec 2025 — Present',
        role: 'Software Engineer',
        company: 'CDA Gaming',
        place: 'Salvador, BR · On-site',
        headline: {
          value: '+34%',
          label: 'conversion on promotional campaigns'
        },
        bullets: [
          'Improved UX and responsiveness across promotional campaigns using React and Next.js, increasing engagement by 17% and conversion rates by 34%.',
          'Built automated monitoring and validation routines with Docker, improving application reliability and reducing operational failures.',
          'Developed API integrations between internal and third-party systems and structured an automated daily financial data consolidation process, improving workflows and data accuracy.',
          'Developed and maintained scalable APIs and frontend applications for a high-volume platform using Node.js, Next.js and TypeScript.'
        ]
      },
      {
        period: 'Aug 2023 — Aug 2025',
        role: 'Full Stack Developer',
        company: 'Athan Tecnologia',
        place: 'Brazil · Remote',
        headline: { value: '30%+', label: 'less operational execution time' },
        bullets: [
          'Automated internal workflows and business integrations, reducing operational execution time by over 30%.',
          'Built automated signal failure alerts for a major national TV company using WhatsApp, Twilio, Node.js, AWS SES and internal systems, improving detection and response times.',
          'Led the backend and frontend implementation of Twilio solutions for new clients, delivering scalable architectures, workflow automation, serverless APIs and advanced Twilio Flex integrations.',
          'Developed and maintained the Eucalipto CRM frontend, delivering new features, UX improvements and bug fixes to support evolving business needs.'
        ]
      },
      {
        period: 'Feb 2024 — Jul 2025',
        role: 'Full Stack Developer',
        company: 'Freelance',
        place: 'Remote',
        headline: {
          value: '80%+',
          label: 'test coverage on core business logic'
        },
        bullets: [
          'Developed Better Health, a full-stack clinic management application using Node.js, Express and Next.js. Implemented appointment scheduling, automated testing with Jest (over 80% coverage of core business logic), and an AI-powered conversational assistant using LangGraph, LangChain and LLMs to interpret natural language requests and automate appointment booking and cancellation through API integrations.',
          'Volunteer frontend developer for Cristal TV, delivering solutions with Next.js, TypeScript and SCSS that ensured high performance and usability.'
        ]
      }
    ]
  },
  cases: {
    title: 'Cases',
    intro: 'Three problems I owned, written as short incident reports.',
    caseLabel: 'Case',
    problemLabel: 'Problem',
    actionLabel: 'Action',
    resultLabel: 'Result',
    items: [
      {
        title: 'An internal back-office platform',
        company: 'CDA Gaming',
        problem:
          'We planned to adopt a third-party solution, but identified limitations that could affect our operations.',
        action:
          'I defined the architecture and took responsibility for both backend and frontend, including APIs, business rules and integrations.',
        result:
          'An internal platform that reduced our dependency on the third-party solution, used by around 85 employees across different departments.'
      },
      {
        title: 'Conversations stuck for a major client',
        company: 'Athan Tecnologia',
        problem:
          "Customer conversations were getting stuck for one of the largest clients, interrupting the service flow and affecting around 30% of conversations. It wasn't part of my direct responsibilities.",
        action:
          'I investigated and found a race condition caused by multiple functions making API calls simultaneously. I redesigned the flow by managing execution timers and adding conditional logic.',
        result: 'The issue was completely resolved.'
      },
      {
        title: 'Promo pages failing to render',
        company: 'CDA Gaming',
        problem:
          'During soft navigation, promo cards sometimes failed to render, and some pages could even crash the Next.js application.',
        action:
          'I found a timing race between CMS-injected scripts and the React lifecycle, combined with unsafe DOM manipulation, and redesigned the initialization flow and the DOM and CSS handling during route changes.',
        result:
          'Rendering and stability issues were completely resolved, improving the user experience.'
      }
    ],
    race: {
      before: 'Before',
      after: 'After',
      toggleLabel: 'Race condition, before and after',
      beforeCaption:
        'Two functions call the API at the same moment and the conversation gets stuck.',
      afterCaption:
        'Execution timers and conditional logic sequence the calls, and the flow completes.',
      collision: 'collision',
      wait: 'timer'
    },
    personalTitle: 'Personal projects',
    flagship: {
      id: 'better-health',
      name: 'Better Health',
      status: 'In development',
      description:
        'Full-stack clinic management platform for patient and doctor registration and appointment scheduling, with an AI conversational assistant (LangGraph, LangChain, LLMs) that books and cancels appointments. Built with Clean Architecture and MVVM, with Jest tests covering core frontend and backend flows.',
      technologies: [
        'Next.js',
        'TypeScript',
        'Node.js',
        'Express',
        'Prisma',
        'TanStack Query',
        'Zod',
        'JWT',
        'AWS',
        'Jest',
        'LangGraph',
        'LangChain'
      ],
      linkGithub: 'https://github.com/Lucasvalves/better_health',
      linkProject: 'https://better-health-sigma.vercel.app/authentication'
    },
    othersTitle: 'More projects',
    others: [
      {
        name: 'Connect CRM',
        description:
          'Platform for organizing clients and contacts, with clear reports to support decision-making.',
        linkGithub: 'https://github.com/Lucasvalves/connect-crm',
        linkProject: 'https://connect-crm-theta.vercel.app/'
      },
      {
        name: 'Dr Schedule',
        description:
          'System for managing medical appointments with integrated payments.',
        linkGithub: 'https://github.com/Lucasvalves/doctor-schedule',
        linkProject: 'https://doctor-schedule-qy99.vercel.app/authentication'
      }
    ],
    codeLabel: 'Code',
    liveLabel: 'Live',
    allProjects: 'All repositories'
  },
  stack: {
    title: 'Stack',
    groups: [
      {
        label: 'Interfaces',
        items: [
          'React',
          'Next.js',
          'TypeScript',
          'JavaScript (ES6+)',
          'HTML5',
          'CSS3',
          'SCSS',
          'TailwindCSS',
          'Shadcn',
          'TanStack Query'
        ]
      },
      {
        label: 'Services & APIs',
        items: [
          'Node.js',
          'Express',
          'NestJS',
          'Python',
          'REST',
          'GraphQL',
          'Serverless',
          'Zod'
        ]
      },
      {
        label: 'Integrations',
        items: [
          'Twilio',
          'Twilio Flex',
          'WhatsApp',
          'AWS SES',
          'Third-party APIs'
        ],
        evidence: { label: 'TV signal alerts', href: '#work' }
      },
      {
        label: 'Data & infrastructure',
        items: [
          'PostgreSQL',
          'NoSQL',
          'SQL',
          'Prisma',
          'Docker',
          'AWS (S3, SES, CodeBuild)',
          'CI/CD',
          'Git'
        ],
        evidence: { label: 'Monitoring routines', href: '#work' }
      },
      {
        label: 'Quality & practice',
        items: ['Jest', 'Vitest', 'Clean Architecture', 'MVVM', 'Agile']
      },
      {
        label: 'AI',
        items: [
          'LLMs',
          'RAG',
          'MCP',
          'LLM API integration',
          'Prompt engineering',
          'LangGraph',
          'LangChain',
          'Cursor',
          'Claude',
          'ChatGPT'
        ],
        evidence: { label: 'Better Health assistant', href: '#better-health' }
      }
    ],
    evidenceLabel: 'See',
    educationTitle: 'Education',
    education: [
      {
        degree: 'Bachelor in Information Systems',
        school: 'Salvador University',
        period: '07/2022 — 06/2026'
      },
      {
        degree: 'Technical in Systems Development',
        school: 'SENAI',
        period: '07/2021 — 12/2022'
      }
    ],
    certificationsTitle: 'Certifications',
    certifications: [
      {
        name: 'Twilio Developer Certifications',
        issuer: 'Twilio',
        detail:
          'Certified Twilio Comms Platform Developer · Certified Twilio Comms Flex Developer',
        period: '05/2025'
      },
      {
        name: 'Data Science Program',
        issuer: 'Infinity School',
        detail: '',
        period: '06/2024 — 07/2025'
      }
    ]
  },
  contact: {
    title: "Let's talk.",
    text: "Have an idea, project, or opportunity? Let's talk.",
    email: 'lucasvalves98@gmail.com',
    copy: 'Copy',
    copied: 'Copied',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    whatsapp: 'WhatsApp',
    cv: 'CV'
  },
  footer: {
    top: 'Back to top'
  }
}

export default en
