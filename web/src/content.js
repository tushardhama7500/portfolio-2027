// Every piece of text on the site lives here. Edit this file to update the portfolio.

export const profile = {
  name: 'Tushar Dhama',
  initials: 'TD',
  role: 'Backend Engineer',
  location: 'Gurugram, India',
  email: 'tushardhama3@gmail.com',
  resume: 'https://drive.google.com/file/d/1IAecRuIzv1ej-vU6rZT0RbCszJILJ9SI/view?usp=sharing',
  intro:
    'I build event-driven backend systems in Python and Go: integrations that survive retries, state machines that stay correct under concurrency, and the pipelines in between. I also evaluate AI tasks as a subject matter expert.',
  about:
    'I am a Backend Engineer at Zippee, working on shipment and logistics services. Before that I built ERP, billing and voice AI systems at C-Zentrix, and real-time data pipelines at Spinny. I have also worked as an AI task evaluator and subject matter expert with Outlier, Alignerr and Peak Talent AI. I care about idempotency, clear state transitions and contracts that are tested.',
};

export const socials = [
  { label: 'GitHub', handle: '@tushardhama7500', url: 'https://github.com/tushardhama7500' },
  { label: 'LinkedIn', handle: 'profile', url: 'https://www.linkedin.com/in/tushar-gurjar-828718204/' },
  { label: 'Medium', handle: '@tushardhama3', url: 'https://medium.com/@tushardhama3' },
];

export const highlights = [
  { value: '80k+', label: 'telephony event packets a day handled at C-Zentrix' },
  { value: '4', label: 'services in the shipment platform I helped split into microservices' },
  { value: '3', label: 'AI platforms where I have worked as a task evaluator and subject matter expert' },
];

export const experience = [
  {
    company: 'Zippee',
    role: 'Backend Engineer I',
    period: 'Nov 2025 – Present',
    points: [
      'Built the Clickpost courier-aggregator integration end to end: courier recommendation, idempotent booking with no duplicate AWBs, labels, cancellation, NDR actions and reverse pickups.',
      'Moved shipment state ownership into the Integration service, where every state change is one conditional UPDATE and concurrent releases resolve with a single winner.',
      'Designed a pluggable LMS webhook pipeline with per-carrier pure adapters, one canonical event shape and contract tests.',
      'Built the GraphQL backend for an Ops Control Tower, with per-shipment audit logging and secret redaction.',
      'Designed a Manifest Transfer system to move shipments between hub and spoke without disrupting trip and delivery workflows.',
      'Built an internal documentation platform with keyword search and a RAG assistant over engineering specs.',
    ],
    stack: ['Python', 'Go', 'Django', 'FastAPI', 'PostgreSQL', 'Redis', 'Kafka', 'gRPC', 'GraphQL', 'pgvector'],
  },
  {
    company: 'C-Zentrix',
    role: 'Software Developer',
    period: 'Jul 2024 – Oct 2025',
    points: [
      'Designed REST APIs in FastAPI for ERP and billing platforms, with role-based access control and encryption.',
      'Optimised MySQL queries and connection pooling to handle 80,000+ event packets a day from the telephony engine.',
      'Built a customer support VoiceBot with Pipecat, speech-to-text, text-to-speech and LLMs, deployed through GitLab CI/CD.',
    ],
    stack: ['Python', 'FastAPI', 'MySQL', 'MongoDB', 'Redis', 'RabbitMQ', 'AWS', 'GCS'],
  },
  {
    company: 'Spinny',
    role: 'Data Engineer Intern',
    period: 'Feb 2024 – Jun 2024',
    points: [
      'Built a real-time CDC pipeline with Debezium, Kafka, Zookeeper and MongoDB.',
      'Deployed containerised services on AWS ECS and Lambda with RDS.',
      'Wrote PySpark pipelines for large-scale transformation, with outputs in S3 for BI reporting.',
    ],
    stack: ['Python', 'Docker', 'Debezium', 'Kafka', 'PySpark', 'MongoDB', 'AWS'],
  },
  {
    company: 'AI Evaluation',
    role: 'AI Task Evaluator & Subject Matter Expert',
    period: '',
    points: ['Worked as an AI task evaluator and subject matter expert with Outlier, Alignerr and Peak Talent AI.'],
    stack: ['Outlier', 'Alignerr', 'Peak Talent AI'],
  },
];

const gh = 'https://github.com/tushardhama7500/';

export const projects = [
  {
    name: 'Novato',
    year: '2026',
    kind: 'Checkout optimisation',
    description:
      'A demo checkout platform with phone-number login, server-side pricing, coupons, abandoned-cart recovery and A/B experiments, backed by 475 backend tests.',
    stack: ['FastAPI', 'PostgreSQL', 'React', 'Tailwind'],
    repo: gh + 'Novato',
    demo: 'https://novato-eosin.vercel.app',
  },
  {
    name: 'Cerberus',
    year: '2026',
    kind: 'Access management',
    description:
      'Access requests with department-aware approvals and audit logs. Authorisation is policy-as-code in Open Policy Agent and fails closed.',
    stack: ['Go', 'GraphQL', 'OPA', 'MySQL', 'AWS S3'],
    repo: gh + 'Cerberus',
  },
  {
    name: 'Helix',
    year: '2026',
    kind: 'Document intelligence',
    description:
      'Reads bid documents, runs hybrid search, extracts structured fields with citations and reconciles addenda that change earlier requirements.',
    stack: ['FastAPI', 'React', 'LLMs', 'Hybrid search'],
    repo: gh + 'helix-bid-intelligence',
  },
  {
    name: 'Aceso',
    year: '2026',
    kind: 'Healthcare triage agent',
    description:
      'Asks focused follow-up questions, routes a patient to the right department and books an appointment, with guardrails. It does not diagnose.',
    stack: ['FastAPI', 'React', 'LLM agents'],
    repo: gh + 'Aceso',
  },
  {
    name: 'InboxClust',
    year: '2025',
    kind: 'Email intelligence',
    description:
      'Clusters and labels Gmail messages, filters spam with a trained model and sends actionable alerts to a Telegram bot.',
    stack: ['Python', 'scikit-learn', 'Telegram API'],
    repo: gh + 'InboxClust',
  },
];

export const skills = [
  { group: 'Languages', items: ['Python', 'Go', 'SQL'] },
  { group: 'Backend', items: ['Django', 'FastAPI', 'REST', 'gRPC', 'GraphQL', 'Microservices', 'Event-driven design', 'Django ORM', 'Ent'] },
  { group: 'Databases', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'pgvector'] },
  { group: 'Messaging & data', items: ['Apache Kafka', 'RabbitMQ', 'Debezium (CDC)', 'PySpark', 'Pandas'] },
  { group: 'Cloud & DevOps', items: ['AWS (EC2, ECS, Lambda, RDS, S3)', 'Docker', 'GitHub Actions', 'GitLab CI/CD'] },
  { group: 'AI', items: ['LLMs', 'RAG', 'Vector search', 'Voice AI (STT/TTS)'] },
];

export const education = {
  school: 'Dr. Shakuntala Misra National Rehabilitation University',
  degree: 'B.Tech. in Computer Science and Engineering',
  detail: 'Lucknow · Nov 2020 – Aug 2024 · CGPA 8.5/10',
};

export const terminalAnswers = {
  whoami: [
    'Tushar Dhama, backend engineer in Gurugram.',
    'I like Python, Go and systems that behave when things are retried.',
  ],
  ai: [
    'AI task evaluator and subject matter expert:',
    'Outlier, Alignerr, Peak Talent AI.',
    'Side project: scylla-bench, a task that tests whether an AI coding agent',
    'can debug a data pipeline: github.com/tushardhama7500/scylla-bench',
  ],
};

const job = (company) => experience.find((e) => e.company === company);
const work = (company, year, summary) => {
  const { role, period, points, stack } = job(company);
  return { year, when: period, kind: 'Work', title: company, summary: summary || role, points, stack };
};
const article = (year, when, title, path) => ({
  year, when, title, kind: 'Article', summary: 'Written on Medium.', url: 'https://medium.com/@tushardhama3/' + path,
});
const built = (name, when) => {
  const p = projects.find((item) => item.name === name);
  return { year: p.year, when, kind: 'Project', title: p.name, summary: p.kind, points: [p.description], stack: p.stack, url: p.repo };
};
const evaluation = (platform) => ({
  year: 'AI evals', when: 'AI evaluation', kind: 'Subject matter expert', title: platform,
  summary: 'AI task evaluator and subject matter expert.',
});

export const timeline = [
  { ...work('Spinny', '2024'), clip: 'spinny' },
  { ...work('C-Zentrix', '2024'), clip: 'czentrix' },
  { year: '2024', when: 'Nov 2020 – Aug 2024', kind: 'Education', title: 'B.Tech. in Computer Science', clip: 'btech', summary: education.school + ', CGPA 8.5/10.' },
  { ...article('2025', 'May 2025', 'RabbitMQ Streams, a beginner-friendly guide', 'understanding-rabbitmq-streams-a-beginner-friendly-guide-with-real-examples-e3fa329d7f95'), clip: 'rabbitmq' },
  { ...article('2025', 'Jul 2025', 'Getting started with Apache Kafka using Python', 'getting-started-with-apache-kafka-using-python-core-concepts-setup-and-demo-9f865bf492bc'), clip: 'kafka' },
  { ...built('InboxClust', '2025'), clip: 'inboxclust' },
  { ...work('Zippee', '2025'), clip: 'zippee' },
  { ...article('2026', 'Jun 2026', 'Building Cerberus with Go, GraphQL and OPA', 'cerberus-a-secure-access-request-management-system-with-go-graphql-opa-and-aws-s3-abe4e2e0d6ed'), clip: 'cerberus' },
  { ...built('Helix', '2026'), clip: 'helix' },
  { ...built('Aceso', '2026'), clip: 'aceso' },
  { ...built('Novato', '2026'), clip: 'novato' },
  { ...evaluation('Outlier'), clip: 'outlier' },
  { ...evaluation('Alignerr'), clip: 'alignerr' },
  { ...evaluation('Peak Talent AI'), clip: 'peaktalent' },
];
