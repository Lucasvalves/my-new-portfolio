const pt = {
  navigation: {
    about: 'Sobre',
    experience: 'Experiência',
    skills: 'Habilidades',
    education: 'Formação',
    projects: 'Projetos',
    contact: 'Contato'
  },
  hero: {
    openOpportunities: 'Aberto a oportunidades',
    heroTitle: 'Engenheiro de Software Full-Stack',
    heroSubtitle:
      'Construo sistemas web escaláveis, APIs e integrações com React, Next.js, Node.js e TypeScript, e aplico IA em produtos reais.',
    stackTitle: 'STACK PRINCIPAL',
    contactButton: 'Entre em contato',
    downloadCV: 'Download CV',
    connectText: 'Conecte-se:',
    linkToCV:
      'https://drive.google.com/file/d/1f7xs-k0jZ9c5DZDXoZ4pmv2-Z4JSLwmw/view?usp=drive_link'
  },
  about: {
    aboutTitle: 'Sobre Mim',
    aboutDescription:
      'Sou Engenheiro de Software com 3,3 anos de experiência, trabalhando principalmente com JavaScript e TypeScript, especialmente React, Next.js e Node.js, além de experiência com Python.',
    aboutDescription2:
      'Atuo em todo o stack, construindo e mantendo aplicações web, APIs, integrações e automações, de plataformas omnichannel a sistemas internos de negócio. Também construí funcionalidades com LLMs usando LangGraph e LangChain.',
    aboutDescription3:
      'Gosto de resolver problemas técnicos complexos entendendo suas causas raiz e construindo soluções práticas e escaláveis.',
    yearsExperience: '3,3',
    yearsExperienceLabel: 'Anos de experiência',
    projectsDelivered: '85',
    projectsDeliveredLabel:
      'Colaboradores usando a plataforma de back-office que construí',
    keyStrengthsTitle: 'Pontos Fortes',
    performanceValue: 'Confiabilidade e Performance',
    descriptionPerformanceValue:
      'Rotinas de monitoramento e validação, APIs escaláveis e interfaces responsivas para uma plataforma de alto tráfego.',
    innovationValue: 'Integração com IA',
    descriptionInnovationValue:
      'Funcionalidades com LLMs, como um assistente conversacional construído com LangGraph e LangChain que agenda e cancela consultas via APIs.',
    problemSolvingValue: 'Resolução de Problemas pela Causa Raiz',
    descriptionProblemSolvingValue:
      'Diagnostiquei uma race condition que afetava cerca de 30% das conversas de um cliente e a eliminei redesenhando o fluxo.',
    proactivityValue: 'Ownership',
    descriptionProactivityValue:
      'Defini a arquitetura e construí de ponta a ponta uma plataforma interna de back-office, reduzindo a dependência de uma solução de terceiros.',
    adaptabilityValue: 'Integrações e Automação',
    descriptionAdaptabilityValue:
      'Conexão de sistemas via APIs, Twilio, WhatsApp e AWS para automatizar fluxos, reduzindo em mais de 30% o tempo de execução operacional.'
  },
  experience: {
    experienceTitle: 'Experiência',
    listExperience: [
      {
        position: 'Software Engineer',
        company: 'CDA Gaming',
        period: 'Dez 2025 - Atual',
        descriptions: [
          'Defini a arquitetura e construí uma plataforma interna de back-office (backend, frontend, APIs, regras de negócio e integrações) como alternativa a uma solução de terceiros. Cerca de 85 colaboradores de diferentes áreas a utilizavam.',
          'Melhorei a experiência do usuário e a responsividade de campanhas promocionais com React e Next.js, aumentando o engajamento em 17% e a taxa de conversão em 34%.',
          'Desenvolvi rotinas automatizadas de monitoramento e validação com Docker, aumentando a confiabilidade da aplicação e reduzindo falhas operacionais.',
          'Desenvolvi integrações via APIs entre sistemas internos e plataformas de terceiros e estruturei um processo automatizado de consolidação diária de dados financeiros, melhorando processos e a precisão das informações.',
          'Desenvolvi e mantive APIs escaláveis e aplicações frontend para uma plataforma de alto volume de acessos utilizando Node.js, Next.js e TypeScript.'
        ],
        type: 'full-time'
      },
      {
        position: 'Desenvolvedor Full Stack',
        company: 'Athan Tecnologia',
        period: 'Ago 2023 - Ago 2025',
        descriptions: [
          'Automatizei fluxos internos e integrações entre processos, reduzindo em mais de 30% o tempo de execução operacional.',
          'Desenvolvi alertas automatizados para falhas de sinal de uma grande emissora nacional, integrando WhatsApp, Twilio, Node.js, AWS SES e sistemas internos, agilizando a detecção e resposta a incidentes.',
          'Liderei a implementação de soluções Twilio no backend e frontend para novos clientes, desenvolvendo arquiteturas escaláveis, automações de fluxos, APIs serverless e integrações avançadas com Twilio Flex.',
          'Investiguei e resolvi uma race condition, causada por múltiplas funções chamando APIs simultaneamente, que deixava travadas cerca de 30% das conversas de um grande cliente.',
          'Desenvolvi e mantive o frontend do Eucalipto CRM, implementando novas funcionalidades, melhorias de UX e correções para atender às necessidades do negócio.'
        ],
        type: 'Full-time'
      },
      {
        position: 'Desenvolvedor Full Stack',
        company: 'Freelance',
        period: 'Fev 2024 - Jul 2025',
        descriptions: [
          'Desenvolvi o Better Health, uma aplicação Full Stack para gerenciamento de clínicas, utilizando Node.js, Express e Next.js. Implementei agendamento de consultas, testes automatizados com Jest (mais de 80% de cobertura na lógica principal de negócio) e um assistente conversacional com IA, utilizando LangGraph, LangChain e LLMs para interpretar solicitações em linguagem natural e automatizar o agendamento e cancelamento de consultas por meio de integração com a API.',
          'Desenvolvedor frontend voluntário da Cristal TV, entregando soluções com Next.js, TypeScript e SCSS que garantiram alta performance e usabilidade.'
        ],
        type: 'Freelancer'
      }
    ]
  },
  skills: {
    skillsTitle: 'Competências Técnicas',
    developmentTitle: 'Desenvolvimento',
    technologiesTitle: 'Dados, Cloud e Ferramentas',
    aiTitle: 'IA',
    methodologiesTitle: 'Práticas'
  },
  educations: {
    educationTitle: 'Formação',
    bachelorDegree: 'Bacharelado em Sistemas de Informação',
    university: 'Universidade Salvador',
    bachelorPeriod: '07/2022 - 06/2026',
    technicalDegree: 'Técnico em Desenvolvimento de Sistemas',
    senai: 'SENAI',
    technicalPeriod: '07/2021 - 12/2022'
  },
  certifications: {
    certificationsTitle: 'Certificações',
    list: [
      {
        name: 'Certificações de Desenvolvedor Twilio',
        issuer: 'Twilio',
        detail:
          'Certified Twilio Comms Platform Developer · Certified Twilio Comms Flex Developer',
        period: '05/2025'
      },
      {
        name: 'Programa de Ciência de Dados',
        issuer: 'Infinity School',
        detail: '',
        period: '06/2024 - 07/2025'
      }
    ]
  },
  projects: {
    projectsTitle: 'Projetos em Destaque',
    caseStudiesTitle: 'Estudos de Caso de Engenharia',
    problemLabel: 'Problema',
    actionLabel: 'Ação',
    resultLabel: 'Resultado',
    inDevelopment: 'Em desenvolvimento',
    completed: 'Concluído',
    techLabel: 'TECNOLOGIAS UTILIZADAS',
    viewMoreProjects: 'Ver mais projetos',

    caseStudies: [
      {
        title: 'Plataforma Interna de Back-Office',
        company: 'CDA Gaming',
        problem:
          'Planejávamos adotar uma solução de terceiros, mas identificamos limitações que poderiam afetar nossas operações.',
        action:
          'Defini a arquitetura e assumi a responsabilidade pelo backend e frontend, incluindo APIs, regras de negócio e integrações.',
        result:
          'Uma plataforma interna que reduziu nossa dependência da solução de terceiros, utilizada por cerca de 85 colaboradores de diferentes áreas.'
      },
      {
        title: 'Conversas de Clientes Travando',
        company: 'Athan Tecnologia',
        problem:
          'Conversas de clientes de um dos maiores clientes estavam travando, interrompendo o fluxo de atendimento e afetando cerca de 30% das conversas. Não fazia parte das minhas responsabilidades diretas.',
        action:
          'Investiguei e encontrei uma race condition causada por múltiplas funções fazendo chamadas de API simultaneamente. Redesenhei o fluxo controlando os tempos de execução e adicionando lógica condicional.',
        result: 'O problema foi completamente resolvido.'
      },
      {
        title: 'Páginas de Promoção Falhando ao Renderizar',
        company: 'CDA Gaming',
        problem:
          'Durante a navegação suave (soft navigation), os cards de promoção às vezes não renderizavam e algumas páginas podiam até derrubar a aplicação Next.js.',
        action:
          'Encontrei uma disputa de timing entre scripts injetados pelo CMS e o ciclo de vida do React, combinada com manipulação insegura do DOM, e redesenhei o fluxo de inicialização e o tratamento de DOM e CSS durante as trocas de rota.',
        result:
          'Os problemas de renderização e estabilidade foram completamente resolvidos, melhorando a experiência do usuário.'
      }
    ],

    listProjetcs: [
      {
        title: 'Better Health',
        description:
          'Plataforma full stack para gerenciamento de clínicas, com cadastro de pacientes e médicos e agendamento de consultas, e um assistente conversacional com IA (LangGraph, LangChain, LLMs) que agenda e cancela consultas. Construída com Clean Architecture e MVVM, com testes Jest cobrindo os principais fluxos de frontend e backend.',
        status: 'Em desenvolvimento',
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
          'Plataforma completa para organizar clientes e contatos, permitindo gerenciar informações com facilidade e visualizar relatórios claros para apoiar decisões.',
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
          'Sistema completo para gestão de consultas médicas com pagamentos integrados.',
        status: 'Concluido',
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
          'Console para tirar leads e convertê-los em oportunidades. Este projeto utiliza dados JSON locais e simula a latência da API com setTimeout.',
        status: 'Concluido',
        technologies: ['React', 'TypeScript', 'TailwindCSS'],
        linkGithub: 'https://github.com/Lucasvalves/mini-seller-console',
        linkProject: 'https://mini-seller-console-rosy.vercel.app/'
      }
    ]
  },
  contact: {
    contactTitle: 'Me mande uma mensagem!',
    contactDescription:
      'Tem alguma pergunta ou proposta, ou apenas quer dizer oi? Vá em frente.',
    nameField: 'Nome',
    namePlaceholder: 'Digite seu nome',
    emailField: 'Email',
    emailPlaceholder: 'Digite seu email',
    messageField: 'Mensagem',
    messagePlaceholder: 'Digite sua mensagem',
    sendButton: 'Enviar',
    successSendMessage: 'Mensagem enviada com sucesso!',
    errorSendMessage: 'Por favor, verifique os campos antes de enviar!'
  },
  footer: {
    madeWith: 'Feito com',
    lotsOfCoffee: 'e muito'
  }
}
export default pt
