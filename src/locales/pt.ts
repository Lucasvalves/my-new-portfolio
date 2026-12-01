import type en from './en'

const pt: typeof en = {
  nav: {
    profile: 'Perfil',
    work: 'Trabalho',
    cases: 'Casos',
    stack: 'Stack',
    contact: 'Contato',
    status: 'Salvador, BR · disponível para remoto',
    switchToDark: 'Mudar para tema escuro',
    switchToLight: 'Mudar para tema claro',
    language: 'Idioma',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu'
  },
  hero: {
    status: 'Aberto a oportunidades',
    title:
      'Desenvolvedor Full-Stack focado na criação de produtos úteis e na resolução de problemas do mundo real.',
    subtitle:
      'Mais de 3 anos de experiência no desenvolvimento de plataformas web, APIs, integrações e automações com React, Next.js, Node.js e TypeScript, aplicando IA em produtos do mundo real.',
    metrics: [
      {
        prefix: '+',
        value: 34,
        suffix: '%',
        label: 'de conversão em campanhas promocionais'
      },
      {
        prefix: '~',
        value: 85,
        suffix: '',
        label: 'colaboradores na plataforma de back-office que construí'
      },
      {
        prefix: '',
        value: 30,
        suffix: '%+',
        label: 'menos tempo de execução operacional'
      },
      {
        prefix: '',
        value: 2,
        suffix: '×',
        label: 'certificações de desenvolvedor Twilio'
      }
    ],
    emailButton: 'Enviar email',
    downloadCV: 'Baixar CV',
    linkToCV:
      'https://drive.google.com/file/d/1f7xs-k0jZ9c5DZDXoZ4pmv2-Z4JSLwmw/view?usp=drive_link'
  },
  profile: {
    title: 'Perfil',
    photoAlt: 'Lucas Veloso',
    photoCaption: 'Lucas Veloso, Salvador, BR',
    paragraphs: [
      'Sou Engenheiro de Software e trabalho principalmente com JavaScript e TypeScript, especialmente React, Next.js e Node.js, além de experiência com Python.',
      'Atuo em todo o stack, construindo e mantendo aplicações web, APIs, integrações e automações, de plataformas omnichannel a sistemas internos de negócio. Também construí funcionalidades com LLMs usando LangGraph e LangChain.',
      'Gosto de resolver problemas técnicos complexos entendendo suas causas raiz e construindo soluções práticas e escaláveis.'
    ]
  },
  work: {
    title: 'Trabalho',
    roles: [
      {
        period: 'Dez 2025 — Dez 2026',
        role: 'Software Engineer',
        company: 'CDA Gaming',
        place: 'Salvador, BR · Presencial',
        headline: {
          value: '+34%',
          label: 'de conversão em campanhas promocionais'
        },
        bullets: [
          'Melhorei a experiência do usuário e a responsividade de campanhas promocionais com React e Next.js, aumentando o engajamento em 17% e a taxa de conversão em 34%.',
          'Desenvolvi rotinas automatizadas de monitoramento e validação com Docker, aumentando a confiabilidade da aplicação e reduzindo falhas operacionais.',
          'Desenvolvi integrações via APIs entre sistemas internos e plataformas de terceiros e estruturei um processo automatizado de consolidação diária de dados financeiros, melhorando processos e a precisão das informações.',
          'Desenvolvi e mantive APIs escaláveis e aplicações frontend para uma plataforma de alto volume de acessos utilizando Node.js, Next.js e TypeScript.'
        ]
      },
      {
        period: 'Ago 2023 — Ago 2025',
        role: 'Desenvolvedor Full Stack',
        company: 'Athan Tecnologia',
        place: 'Brasil · Remoto',
        headline: {
          value: '30%+',
          label: 'menos tempo de execução operacional'
        },
        bullets: [
          'Automatizei fluxos internos e integrações entre processos, reduzindo em mais de 30% o tempo de execução operacional.',
          'Desenvolvi alertas automatizados para falhas de sinal de uma grande emissora nacional, integrando WhatsApp, Twilio, Node.js, AWS SES e sistemas internos, agilizando a detecção e resposta a incidentes.',
          'Liderei a implementação de soluções Twilio no backend e frontend para novos clientes, desenvolvendo arquiteturas escaláveis, automações de fluxos, APIs serverless e integrações avançadas com Twilio Flex.',
          'Desenvolvi e mantive o frontend do Eucalipto CRM, implementando novas funcionalidades, melhorias de UX e correções para atender às necessidades do negócio.'
        ]
      },
      {
        period: 'Fev 2024 — Jul 2025',
        role: 'Desenvolvedor Full Stack',
        company: 'Freelance',
        place: 'Remoto',
        headline: {
          value: '80%+',
          label: 'de cobertura de testes na lógica principal'
        },
        bullets: [
          'Desenvolvi o Better Health, uma aplicação Full Stack para gerenciamento de clínicas, utilizando Node.js, Express e Next.js. Implementei agendamento de consultas, testes automatizados com Jest (mais de 80% de cobertura na lógica principal de negócio) e um assistente conversacional com IA, utilizando LangGraph, LangChain e LLMs para interpretar solicitações em linguagem natural e automatizar o agendamento e cancelamento de consultas por meio de integração com a API.',
          'Desenvolvedor frontend voluntário da Cristal TV, entregando soluções com Next.js, TypeScript e SCSS que garantiram alta performance e usabilidade.'
        ]
      }
    ]
  },
  cases: {
    title: 'Casos',
    intro:
      'Três problemas pelos quais me responsabilizei, escritos como relatos curtos de incidente.',
    caseLabel: 'Caso',
    problemLabel: 'Problema',
    actionLabel: 'Ação',
    resultLabel: 'Resultado',
    items: [
      {
        title: 'Plataforma interna de back-office',
        company: 'CDA Gaming',
        problem:
          'Planejávamos adotar uma solução de terceiros, mas identificamos limitações que poderiam afetar nossas operações.',
        action:
          'Defini a arquitetura e assumi a responsabilidade pelo backend e frontend, incluindo APIs, regras de negócio e integrações.',
        result:
          'Uma plataforma interna que reduziu nossa dependência da solução de terceiros, utilizada por cerca de 85 colaboradores de diferentes áreas.'
      },
      {
        title: 'Conversas travadas em um grande cliente',
        company: 'Athan Tecnologia',
        problem:
          'Conversas de um dos maiores clientes estavam travando, interrompendo o fluxo de atendimento e afetando cerca de 30% das conversas. Não fazia parte das minhas responsabilidades diretas.',
        action:
          'Investiguei e encontrei uma race condition causada por múltiplas funções fazendo chamadas de API simultaneamente. Redesenhei o fluxo controlando os tempos de execução e adicionando lógica condicional.',
        result: 'O problema foi completamente resolvido.'
      },
      {
        title: 'Páginas de promoção falhando ao renderizar',
        company: 'CDA Gaming',
        problem:
          'Durante a navegação suave (soft navigation), os cards de promoção às vezes não renderizavam e algumas páginas podiam até derrubar a aplicação Next.js.',
        action:
          'Encontrei uma disputa de timing entre scripts injetados pelo CMS e o ciclo de vida do React, combinada com manipulação insegura do DOM, e redesenhei o fluxo de inicialização e o tratamento de DOM e CSS durante as trocas de rota.',
        result:
          'Os problemas de renderização e estabilidade foram completamente resolvidos, melhorando a experiência do usuário.'
      }
    ],
    race: {
      before: 'Antes',
      after: 'Depois',
      toggleLabel: 'Race condition, antes e depois',
      beforeCaption:
        'Duas funções chamam a API no mesmo instante e a conversa trava.',
      afterCaption:
        'Timers de execução e lógica condicional sequenciam as chamadas, e o fluxo termina.',
      collision: 'colisão',
      wait: 'timer'
    },
    personalTitle: 'Projetos pessoais',
    flagship: {
      id: 'better-health',
      name: 'Better Health',
      status: 'Em desenvolvimento',
      description:
        'Plataforma full stack para gerenciamento de clínicas, com cadastro de pacientes e médicos e agendamento de consultas, e um assistente conversacional com IA (LangGraph, LangChain, LLMs) que agenda e cancela consultas. Construída com Clean Architecture e MVVM, com testes Jest cobrindo os principais fluxos de frontend e backend.',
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
    othersTitle: 'Mais projetos',
    others: [
      {
        name: 'Connect CRM',
        description:
          'Plataforma para organizar clientes e contatos, com relatórios claros para apoiar decisões.',
        linkGithub: 'https://github.com/Lucasvalves/connect-crm',
        linkProject: 'https://connect-crm-theta.vercel.app/'
      },
      {
        name: 'Dr Schedule',
        description:
          'Sistema para gestão de consultas médicas com pagamentos integrados.',
        linkGithub: 'https://github.com/Lucasvalves/doctor-schedule',
        linkProject: 'https://doctor-schedule-qy99.vercel.app/authentication'
      }
    ],
    codeLabel: 'Código',
    liveLabel: 'Demo',
    allProjects: 'Todos os repositórios'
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
        label: 'Serviços e APIs',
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
        label: 'Integrações',
        items: [
          'Twilio',
          'Twilio Flex',
          'WhatsApp',
          'AWS SES',
          'APIs de terceiros'
        ],
        evidence: { label: 'Alertas de sinal de TV', href: '#work' }
      },
      {
        label: 'Dados e infraestrutura',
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
        evidence: { label: 'Rotinas de monitoramento', href: '#work' }
      },
      {
        label: 'Qualidade e prática',
        items: ['Jest', 'Vitest', 'Clean Architecture', 'MVVM', 'Agile']
      },
      {
        label: 'IA',
        items: [
          'LLMs',
          'RAG',
          'MCP',
          'Integração com APIs de LLM',
          'Prompt engineering',
          'LangGraph',
          'LangChain',
          'Cursor',
          'Claude',
          'ChatGPT'
        ],
        evidence: {
          label: 'Assistente do Better Health',
          href: '#better-health'
        }
      }
    ],
    evidenceLabel: 'Ver',
    educationTitle: 'Formação',
    education: [
      {
        degree: 'Bacharelado em Sistemas de Informação',
        school: 'Universidade Salvador',
        period: '07/2022 — 06/2026'
      },
      {
        degree: 'Técnico em Desenvolvimento de Sistemas',
        school: 'SENAI',
        period: '07/2021 — 12/2022'
      }
    ],
    certificationsTitle: 'Certificações',
    certifications: [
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
        period: '06/2024 — 07/2025'
      }
    ]
  },
  contact: {
    title: 'Vamos conversar?',
    text: 'Tem uma ideia, projeto ou oportunidade? Vamos conversar.',
    email: 'lucasvalves98@gmail.com',
    copy: 'Copiar',
    copied: 'Copiado',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    whatsapp: 'WhatsApp',
    cv: 'CV'
  },
  footer: {
    top: 'Voltar ao topo'
  }
}

export default pt
