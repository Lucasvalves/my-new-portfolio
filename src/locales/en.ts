const en = {
  navigation: {
    about: 'About',
    experience: 'Experience',
    skills: 'Skills',
    education: 'Education',
    projects: 'Projects',
    contact: 'Contact'
  },
  hero: {
    openOpportunities: 'Open to opportunities',
    heroTitle: 'Full-Stack Software Engineer',
    heroSubtitle:
      'I build scalable web systems, APIs and integrations with React, Next.js, Node.js and TypeScript, and apply AI to real-world products.',
    stackTitle: 'MAIN STACK',
    contactButton: 'Get in touch',
    downloadCV: 'Download CV',
    connectText: 'Connect:',
    linkToCV:
      'https://drive.google.com/file/d/1I9P7aBJK-dt-vVVsr0yzzsGWAoaseYC7/view?usp=sharing'
  },
  about: {
    aboutTitle: 'About Me',
    aboutDescription:
      "I'm a Software Engineer with 3.3 years of experience, working mainly with JavaScript and TypeScript, especially React, Next.js and Node.js, with additional experience in Python.",
    aboutDescription2:
      "I work across the full stack, building and maintaining web applications, APIs, integrations and automations, from omnichannel platforms to internal business systems. I've also built LLM-powered features with LangGraph and LangChain.",
    aboutDescription3:
      'I enjoy solving complex technical problems by understanding their root causes and building practical, scalable solutions.',
    yearsExperience: '3.3',
    yearsExperienceLabel: 'Years of experience',
    projectsDelivered: '85',
    projectsDeliveredLabel: 'Employees using the back-office platform I built',
    keyStrengthsTitle: 'Key Strengths',
    performanceValue: 'Reliability & Performance',
    descriptionPerformanceValue:
      'Monitoring and validation routines, scalable APIs and responsive interfaces for a high-traffic platform.',
    innovationValue: 'AI Integration',
    descriptionInnovationValue:
      'LLM-powered features, such as a conversational assistant built with LangGraph and LangChain that books and cancels appointments through APIs.',
    problemSolvingValue: 'Root-Cause Problem Solving',
    descriptionProblemSolvingValue:
      "Diagnosed a race condition that affected around 30% of a client's conversations and eliminated it by redesigning the flow.",
    proactivityValue: 'Ownership',
    descriptionProactivityValue:
      'Defined the architecture and built an internal back-office platform end to end, reducing dependency on a third-party solution.',
    adaptabilityValue: 'Integrations & Automation',
    descriptionAdaptabilityValue:
      'Connecting systems through APIs, Twilio, WhatsApp and AWS to automate workflows, cutting operational execution time by over 30%.'
  },
  experience: {
    experienceTitle: 'Experience',
    listExperience: [
      {
        position: 'Software Engineer',
        company: 'CDA Gaming',
        period: 'Dec 2025 - Present',
        descriptions: [
          'Defined the architecture and built an internal back-office platform (backend, frontend, APIs, business rules and integrations) as an alternative to a third-party solution. Around 85 employees across departments used it.',
          'Improved UX and responsiveness across promotional campaigns using React and Next.js, increasing engagement by 17% and conversion rates by 34%.',
          'Built automated monitoring and validation routines with Docker, improving application reliability and reducing operational failures.',
          'Developed API integrations between internal and third-party systems and structured an automated daily financial data consolidation process, improving workflows and data accuracy.',
          'Developed and maintained scalable APIs and frontend applications for a high-volume platform using Node.js, Next.js and TypeScript.'
        ],
        type: 'full-time'
      },
      {
        position: 'Full Stack Developer',
        company: 'Athan Tecnologia',
        period: 'Aug 2023 - Aug 2025',
        descriptions: [
          'Automated internal workflows and business integrations, reducing operational execution time by over 30%.',
          'Built automated signal failure alerts for a major national TV company using WhatsApp, Twilio, Node.js, AWS SES, and internal systems, improving detection and response times.',
          'Led the backend and frontend implementation of Twilio solutions for new clients, delivering scalable architectures, workflow automation, serverless APIs, and advanced Twilio Flex integrations.',
          "Investigated and resolved a race condition, caused by multiple functions calling APIs simultaneously, that left around 30% of a major client's conversations stuck.",
          'Developed and maintained the Eucalipto CRM frontend, delivering new features, UX improvements, and bug fixes to support evolving business needs.'
        ],
        type: 'full-time'
      },
      {
        position: 'Full Stack Developer',
        company: 'Freelance',
        period: 'Feb 2024 - Jul 2025',
        descriptions: [
          'Developed Better Health, a full-stack clinic management application using Node.js, Express, and Next.js. Implemented appointment scheduling, automated testing with Jest (over 80% coverage of core business logic), and an AI-powered conversational assistant using LangGraph, LangChain, and LLMs to interpret natural language requests and automate appointment booking and cancellation through API integrations.',
          'Volunteer frontend developer for Cristal TV, delivering solutions with Next.js, TypeScript and SCSS that ensured high performance and usability.'
        ],
        type: 'freelance'
      }
    ]
  },

  skills: {
    skillsTitle: 'Technical Skills',
    developmentTitle: 'Development',
    technologiesTitle: 'Data, Cloud & Tools',
    aiTitle: 'AI',
    methodologiesTitle: 'Practices'
  },
  educations: {
    educationTitle: 'Education',
    bachelorDegree: 'Bachelor in Information Systems',
    university: 'Salvador University',
    bachelorPeriod: '07/2022 - 06/2026',
    technicalDegree: 'Technical in Systems Development',
    senai: 'SENAI',
    technicalPeriod: '07/2021 - 12/2022'
  },
  certifications: {
    certificationsTitle: 'Certifications',
    list: [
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
        period: '06/2024 - 07/2025'
      }
    ]
  },
  projects: {
    projectsTitle: 'Featured Projects',
    caseStudiesTitle: 'Engineering Case Studies',
    problemLabel: 'Problem',
    actionLabel: 'Action',
    resultLabel: 'Result',
    inDevelopment: 'In development',
    completed: 'Completed',
    techLabel: 'TECHNOLOGIES USED',
    viewMoreProjects: 'View more projects',

    caseStudies: [
      {
        title: 'Internal Back-Office Platform',
        company: 'CDA Gaming',
        problem:
          'We planned to adopt a third-party solution, but identified limitations that could affect our operations.',
        action:
          'I defined the architecture and took responsibility for both backend and frontend, including APIs, business rules and integrations.',
        result:
          'An internal platform that reduced our dependency on the third-party solution, used by around 85 employees across different departments.'
      },
      {
        title: 'Stuck Customer Conversations',
        company: 'Athan Tecnologia',
        problem:
          "Customer conversations were getting stuck for one of the largest clients, interrupting the service flow and affecting around 30% of conversations. It wasn't part of my direct responsibilities.",
        action:
          'I investigated and found a race condition caused by multiple functions making API calls simultaneously. I redesigned the flow by managing execution timers and adding conditional logic.',
        result: 'The issue was completely resolved.'
      },
      {
        title: 'Promo Pages Failing to Render',
        company: 'CDA Gaming',
        problem:
          'During soft navigation, promo cards sometimes failed to render, and some pages could even crash the Next.js application.',
        action:
          'I found a timing race between CMS-injected scripts and the React lifecycle, combined with unsafe DOM manipulation, and redesigned the initialization flow and the DOM and CSS handling during route changes.',
        result:
          'Rendering and stability issues were completely resolved, improving the user experience.'
      }
    ],

    listProjetcs: [
      {
        title: 'Better Health',
        description:
          'Full-stack clinic management platform for patient and doctor registration and appointment scheduling, with an AI conversational assistant (LangGraph, LangChain, LLMs) that books and cancels appointments. Built with Clean Architecture and MVVM, with Jest tests covering core frontend and backend flows.',
        status: 'In development',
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
      {
        title: 'Connect CRM',
        description:
          'A complete platform for organizing clients and contacts, allowing you to easily manage information and view clear reports to support decision-making.',
        status: 'completed',
        technologies: [
          'React',
          'TypeScript',
          'TailwindCSS',
          'Shadcn',
          'Node.js',
          'Express'
        ],
        linkGithub: 'https://github.com/Lucasvalves/connect-crm',
        linkProject: 'https://connect-crm-theta.vercel.app/'
      },
      {
        title: 'Dr Schedule',
        description:
          'Complete system for managing medical appointments with integrated payments.',
        status: 'completed',
        technologies: [
          'React',
          'TypeScript',
          'TailwindCSS',
          'Stripe',
          'Better Auth'
        ],
        linkGithub: 'https://github.com/Lucasvalves/doctor-schedule',
        linkProject: 'https://doctor-schedule-qy99.vercel.app/authentication'
      },
      {
        title: 'Mini Seller Console',
        description:
          'Console to capture leads and convert them into opportunities. This project uses local JSON data and simulates API latency with setTimeout.',
        status: 'completed',
        technologies: ['React', 'TypeScript', 'TailwindCSS'],
        linkGithub: 'https://github.com/Lucasvalves/mini-seller-console',
        linkProject: 'https://mini-seller-console-rosy.vercel.app/'
      }
    ]
  },
  contact: {
    contactTitle: 'Send me a message!',
    contactDescription:
      'Got a question or proposal, or just want to say hello? Go ahead.',
    nameField: 'Name',
    namePlaceholder: 'Enter your name',
    emailField: 'Email',
    emailPlaceholder: 'Enter your email',
    messageField: 'Message',
    messagePlaceholder: 'Enter your message',
    sendButton: 'Send',
    successSendMessage: 'Message sent successfully!',
    errorSendMessage: 'Please check the fields before submitting!'
  },
  footer: {
    madeWith: 'Made with',
    lotsOfCoffee: 'and lots of coffee'
  }
}

export default en
