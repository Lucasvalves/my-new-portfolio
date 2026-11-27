import { title } from 'node:process'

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
    heroTitle: 'Full-stack Developer',
    heroSubtitle:
      'I transform ideas into modern, user-centered digital experiences.',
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
      "I'm a fullstack developer passionate about transforming ideas into digital solutions that combine performance, usability and real impact.",
    aboutDescription2:
      'My experience ranges from process automation and cloud integrations to creating modern and responsive interfaces, always focusing on scalability and quality.',
    aboutDescription3:
      'I appreciate working in collaborative environments, applying agile methodologies and bringing a practical and creative approach to problem solving.',
    yearsExperience: '2+',
    yearsExperienceLabel: 'Years of experience',
    projectsDelivered: '12+',
    projectsDeliveredLabel: 'Projects delivered',
    keyStrengthsTitle: 'Key Strengths',
    performanceValue: 'High Performance',
    descriptionPerformanceValue:
      'Focused on efficiency and continuous optimization to deliver fast, smooth, and scalable experiences.',
    innovationValue: 'Innovation',
    descriptionInnovationValue:
      'Constantly open to exploring new technologies and applying modern practices to enhance delivery quality.',
    problemSolvingValue: 'Problem-Solving',
    descriptionProblemSolvingValue:
      'Analytical and creative mindset to identify challenges, propose effective solutions, and implement them with precision.',
    proactivityValue: 'Proactivity',
    descriptionProactivityValue:
      'Initiative to anticipate needs, take action without waiting for requests, and add value across different project stages.',
    adaptabilityValue: 'Adaptability',
    descriptionAdaptabilityValue:
      'Flexibility to quickly adjust to new demands, scope changes, and diverse technological contexts.'
  },
  experience: {
    experienceTitle: 'Experience',
    listExperience: [
      {
        position: 'Software Engineer',
        company: 'CDA Gaming',
        period: '2025 - 2026',
        descriptions: [
          'Improved UX and responsiveness across promotional campaigns using React and Next.js, increasing engagement by 17% and conversion rates by 34%.',
          'Built automated monitoring and validation routines with Docker, improving application reliability and reducing operational failures.',
          'Developed API integrations between internal and third-party systems and automated financial data consolidation, improving workflows and data accuracy.',
          'Developed and maintained scalable APIs and frontend applications for a high-traffic platform using Node.js, Next.js and TypeScript.'
        ],

        type: 'full-time'
      },
      {
        position: 'Full Stack Developer',
        company: 'Athan Tecnologia',
        period: '2023 - 2025',
        descriptions: [
          'Automated internal workflows and business integrations, reducing operational execution time by over 30%.',
          'Built automated signal failure alerts for a major national TV company using WhatsApp, Twilio, Node.js, AWS SES, and internal systems, improving detection and response times.',
          'Led the backend and frontend implementation of Twilio solutions for new clients, delivering scalable architectures, workflow automation, serverless APIs, and advanced Twilio Flex integrations.',
          'Developed and maintained the Eucalipto CRM frontend, delivering new features, UX improvements, and bug fixes to support evolving business needs.'
        ],

        type: 'full-time'
      },
      {
        position: 'Full Stack Developer',
        company: 'Freelancer',
        period: '2024 - 2025',
        descriptions: [
          'Developed Better Health, a full-stack clinic management application using Node.js, Express, and Next.js. Implemented appointment scheduling, automated testing with Jest (achieving over 80% test coverage of core business logic), and an AI-powered conversational assistant using LangGraph, LangChain, and LLMs to interpret natural language requests and automate appointment booking and cancellation through API integrations.'
        ],
        type: 'freelance'
      },
      {
        position: 'Front end Developer',
        company: 'Cristal TV',
        period: '2023',
        descriptions: [
          'Acting as a volunteer frontend developer for Cristal TV, delivering solutions with Next.js, TypeScript and SCSS that ensured high performance and usability.'
        ],
        type: 'volunteer'
      }
    ]
  },

  skills: {
    skillsTitle: 'Technical Skills',
    developmentTitle: 'Development',
    technologiesTitle: 'Technologies and Tools',
    methodologiesTitle: 'Methodologies'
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
  projects: {
    projectsTitle: 'Featured Projects',
    inDevelopment: 'In development',
    completed: 'Completed',
    techLabel: 'TECHNOLOGIES USED',
    viewMoreProjects: 'View more projects',

    listProjetcs: [
      {
        title: 'Better Health',
        description:
          'The system aims to simplify the management of users, doctors and patients, allowing efficient appointment scheduling in health clinics.',
        status: 'In development',
        technologies: [
          'Next.js',
          'TypeScript',
          'Node.js',
          'SCSS',
          'Express',
          'TanStack Query',
          'Jest',
          'Testing Library'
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
