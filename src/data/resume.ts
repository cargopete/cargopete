// Everything the resume says, once. src/pages/resume.astro renders it and
// scripts/resume-pdf/ builds the PDF from it; check.mjs fails CI if the
// committed PDF no longer carries every string below.

export interface Job {
  company: string;
  role: string;
  org?: string;
  from: string;
  to: string;
  where: string;
  href?: string;
  now?: boolean;
  points: string[];
}

export interface Project {
  names: string[];
  text: string;
  meta: string;
}

export const resume = {
  name: 'Petko (Pete) Pavlovski',
  intro: 'I build a SQL engine in Rust over Parquet in DuckDB’s dialect, on DataFusion, and the indexer that uses it.',
  tenure: 'Production software since 2019.',
  accountant: 'Accountant before that, which is where the habit of checking the number twice comes from.',
  footing: { figure: '2019', text: 'In production since 2019.' },

  contact: {
    email: 'pavlovskipetko@gmail.com',
    site: 'cargopete.com',
    github: 'github.com/cargopete',
    linkedin: 'linkedin.com/in/pete-pavlovski-07486a156',
    linkedinUrl: 'https://www.linkedin.com/in/pete-pavlovski-07486a156/',
    location: 'Sofia, Bulgaria · remote since 2019',
  },

  page: {
    title: 'CV - Petko (Pete) Pavlovski',
    description:
      "Databases and query engines. I wrote burrmill, a SQL engine in Rust over Parquet in DuckDB’s dialect, inside nuthatch. Senior Rust engineer at Fathom. Production software since 2019. Previously The Graph, Kraken and OVO Energy.",
    headline: 'Senior Rust engineer, databases and query engines.',
  },

  history: {
    kicker: 'Work history',
    heading: 'From developer tools to data platforms.',
    lede: 'Backend services, distributed protocols and the tools around them. Remote since 2019.',
  },

  jobs: [
    {
      company: 'Fathom',
      role: 'Senior Software Engineer',
      from: 'Apr 2025',
      to: 'present',
      where: 'Remote, UAE',
      href: 'https://fathom.io',
      now: true,
      points: [
        'Rust backend systems for an AI-driven data platform.',
        'Multi-workspace monorepo: services, storage, control plane.',
        'Transactional outbox and event relay, keeping database writes and event publication consistent.',
      ],
    },
    {
      company: 'The Graph',
      role: 'Senior Rust Engineer',
      org: 'GraphOps',
      from: 'Jul 2022',
      to: 'Apr 2025',
      where: 'Remote',
      points: [
        'At GraphOps, one of The Graph’s core developer teams.',
        'Designed and built Graphcast, a P2P messaging protocol on Waku and libp2p.',
        'Backend services carrying the traffic, and a yew.rs frontend for the tooling.',
        'Delivered protocol demos and developer workshops.',
      ],
    },
    {
      company: 'Kraken',
      role: 'Rust Engineer',
      from: 'Dec 2021',
      to: 'Jul 2022',
      where: 'Remote',
      points: ['Developer tooling for testing exchange HTTP APIs.'],
    },
    {
      company: 'The Graph',
      role: 'Rust Engineer',
      org: 'LimeChain',
      from: 'Mar 2021',
      to: 'Dec 2021',
      where: 'Remote',
      points: [
        'At LimeChain, a dev shop, on a Graph Foundation grant.',
        'Created Matchstick, the ecosystem’s subgraph testing framework. Rust and WebAssembly.',
      ],
    },
    {
      company: 'OVO Energy',
      role: 'Full Stack Engineer',
      from: 'Jan 2020',
      to: 'Mar 2021',
      where: 'Remote, UK',
      points: [
        'Scheduling product for field engineer appointments. Kotlin and Quarkus microservices.',
        'Built the Flutter app from scratch, and the React web client beside it.',
      ],
    },
    {
      company: 'WeiChain',
      role: 'Junior Software Engineer',
      from: 'Jan 2019',
      to: 'Jan 2020',
      where: 'Remote, Sofia',
      points: [
        'Smart contracts on Ethereum and Aeternity.',
        'Shipped a decentralised exchange to mainnet, plus an atomic swap widget.',
      ],
    },
  ] as Job[],

  openSource: {
    buildingHeading: 'Building now',
    shippedHeading: 'Shipped and still running',
    building: [
      {
        names: ['burrmill'],
        text: 'a SQL engine in Rust over sealed Parquet segments, in DuckDB’s dialect, on DataFusion and Arrow, with checked integer arithmetic. The query engine inside nuthatch.',
        meta: 'github.com/nuthatch-org/burrmill',
      },
      {
        names: ['nuthatch'],
        text: 'a self-hosted blockchain indexer in Rust. Follows the chain, seals history into Parquet and serves SQL and MCP.',
        meta: 'nuthatch-indexer.com',
      },
      {
        names: ['kitbag'],
        text: 'a Rust CLI that carries AI agent setups (MCP servers, rules, skills) between Claude Code, Cursor, Codex, Gemini CLI and Claude Desktop. Secrets become env refs; every apply is undoable.',
        meta: 'github.com/cargopete/kitbag',
      },
      {
        names: ['redstart'],
        text: 'a typed language for subgraphs. Emits schema, manifest and AssemblyScript mappings for the existing Graph toolchain.',
        meta: 'redstart-lang.com',
      },
      {
        names: ['yatr'],
        text: 'a Rust task runner with content-addressed caching, optional native cache signing and REAPI HTTP cache support.',
        meta: 'yetanothertaskrunner.com',
      },
    ] as Project[],
    shipped: [
      {
        names: ['matchstick'],
        text: 'a Rust and WebAssembly subgraph testing framework I created at LimeChain. Documented in The Graph’s official tooling and invoked through graph test.',
        meta: 'LimeChain for The Graph, on a Foundation grant, 2021',
      },
      {
        names: ['graphcast', 'subgraph-radio'],
        text: 'a P2P messaging protocol for The Graph’s indexer network, built on Waku and libp2p. Gossip, fault-tolerant delivery, and a radio pattern that lets anyone add a message type without touching the core.',
        meta: 'GraphOps, a Graph core dev team, 2022-2025',
      },
      {
        names: ['Nuthatch'],
        text: 'the unglamorous half of The Graph: indexers, gateways, data services, judges and doctors. Lodestar, Dispatch, Foghorn, horizon-doctor, Graphite, and learn-thegraph.com.',
        meta: 'github.com/nuthatch-org',
      },
    ] as Project[],
  },

  scope: {
    kicker: 'Before you write',
    heading: 'Where I can help.',
    // The page links "LinkedIn" between these two halves.
    lede: [
      'If you want to talk, reach me on',
      'or by email. My focus is databases and query engines, Rust backend engineering and distributed systems.',
    ],
    inLabel: 'In scope',
    outLabel: 'Working preferences',
    in: [
      'Query engines and SQL over Parquet in Rust',
      'Rust backends, services and CLIs',
      'AI dev tooling: agent setups, MCP and the CLIs around them',
      'Distributed systems and P2P protocol work',
      'Blockchain indexing and data infrastructure',
      'Developer tooling, languages and testing frameworks',
      'Taking something that half works and making it hold',
      'Remote, EET, overlapping most of a European day',
    ],
    out: [
      'Remote from Sofia, Bulgaria',
      'EU hours, flexible for US overlap',
      'Backend and infrastructure as the main responsibility',
      'Room to question a design and take ownership of the result',
    ],
  },

  close: {
    kicker: 'Contact',
    heading: 'Mail is the fastest way.',
    lede: 'For database, query-engine, Rust backend or distributed systems work, send me the problem, the team and the constraints.',
  },

  pdf: {
    canonical: 'Canonical version: cargopete.com/resume',
    generated: 'Generated',
    drift: 'if the numbers drift, the site is right',
  },
};
