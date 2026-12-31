// All the words on the site live in this file. Edit it, push, and the site updates.

export type Statement = { id: string; text: string };

export type Role = {
  company: string;
  location: string;
  period: string;
  domain: string;
  title?: string;
  statements: Statement[];
};

export type Skill = { name: string; evidence: string[] };

// "tone" picks the colour of the group's skills: see the tone rules in styles.css.
export type SkillGroup = { title: string; note: string; tone: 'blue' | 'slate' | 'amber'; skills: Skill[] };

export type FlowStep = { id: string; label: string; detail: string };

export type Project = {
  id: string;
  title: string;
  where: string;
  summary: string;
  facts: { label: string; value: string }[];
  steps: FlowStep[];
};

// "figure" is optional: add a measured result such as 'About 40% Faster' when you have one.
export type Practice = { title: string; where: string; what: string; outcome?: string; figure?: string };

export type Speedup = {
  title: string;
  where: string;
  how: string;
  beforeSeconds: number;
  afterSeconds: number;
};

export const profile = {
  name: 'Sripathi Raja S',
  title: 'Senior Software Engineer',
  // The role you want to be found for. Shown at the top of the page and in the browser tab.
  headline: 'Senior Java Full Stack Developer',
  // Shown as a badge at the top of the page. Set to '' to hide it.
  status: 'Open to Work',
  // Shown next to the other facts when filled in, for example '30 Days' or 'Immediate'. Leave '' to hide it.
  noticePeriod: '',
  lead: 'Senior Java full stack developer with 7+ years of experience: Spring Boot and microservices on the back end, React on the front end. I build features end to end, from the database and REST APIs to the screens that use them, and I recently designed and shipped two generative AI systems with Spring AI: a document question-answering (RAG) system and an AI agent that calls tools through an MCP server.',
  facts: [
    { label: 'Experience', value: '7+ Years in Java, React Since 2021' },
    { label: 'Domains', value: 'Banking, Healthcare, Retail' },
    { label: 'Based In', value: 'Chennai, India' },
    { label: 'Open To', value: 'Senior Full Stack Roles Anywhere in India, Remote or with Relocation' },
  ],
  about: [
    'I am a full stack developer with a strong Java back-end core. I like taking a feature from a blank page to production: the data model, the services and the React screens on top. I have built services from scratch, moved older systems to the cloud, and made slow things measurably faster.',
    'People I work with rely on me to learn a new area quickly and to stay with a production problem until it is fixed. I also enjoy helping newer engineers find their feet, from understanding the business to getting their code through review.',
  ],
  // Put a file with this name in the public folder. If it is missing, no photo is shown.
  photo: 'photo.jpg',
};

// Email and phone are not stored in this repository. They are read at build time from the
// VITE_CONTACT_EMAIL and VITE_CONTACT_PHONE settings (see the README). A missing value is not shown.
export const contact = {
  email: import.meta.env.VITE_CONTACT_EMAIL || '',
  phone: import.meta.env.VITE_CONTACT_PHONE || '',
  // Add more links here later, for example:
  // { label: 'LinkedIn', url: 'https://www.linkedin.com/in/your-name' },
  links: [] as { label: string; url: string }[],
};

export const site = {
  // Visitor statistics through Vercel Web Analytics (no cookies). Set to false to turn off.
  analytics: true,
};

export const projects: Project[] = [
  {
    id: 'documents',
    title: 'Answers from Policy Documents',
    where: 'Techstar Software Development, Banking Domain',
    summary:
      'A generative AI question-answering (RAG) system over internal policy documents. I designed and built it largely on my own, from reading the documents in to returning an answer.',
    facts: [
      { label: 'My Part', value: 'Design and Build, End to End' },
      { label: 'Status', value: 'In Production' },
      { label: 'Built With', value: 'Spring AI, Azure OpenAI, Vector Search' },
    ],
    steps: [
      { id: 'docs', label: 'Documents', detail: 'PDF and Word files are taken in.' },
      { id: 'parse', label: 'Parse', detail: 'Text is extracted from each file.' },
      { id: 'chunk', label: 'Chunk', detail: 'Text is split into passages using a strategy I designed.' },
      { id: 'index', label: 'Index', detail: 'Passages are embedded and stored for vector search.' },
      { id: 'retrieve', label: 'Retrieve', detail: 'The closest passages are found for each question.' },
      { id: 'answer', label: 'Answer', detail: 'Azure OpenAI writes the answer from those passages.' },
    ],
  },
  {
    id: 'assistant',
    title: 'Plain-Language Questions over a Live System',
    where: 'Techstar Software Development, Banking Domain',
    summary:
      'An AI agent that lets people ask about an internal business system in plain language. I built the MCP server that exposes backend operations as tools, and the agent that decides which tools to call.',
    facts: [
      { label: 'My Part', value: 'Design and Build, End to End' },
      { label: 'Status', value: 'In Production' },
      { label: 'Built With', value: 'Spring AI, MCP, Azure OpenAI' },
    ],
    steps: [
      { id: 'ask', label: 'Question', detail: 'A user asks in everyday language.' },
      { id: 'model', label: 'Model', detail: 'Azure OpenAI, through Spring AI, works out what is being asked.' },
      { id: 'mcp', label: 'MCP Server', detail: 'Backend operations are exposed to the model as tools.' },
      { id: 'tools', label: 'Tool Calls', detail: 'The model calls the tools it needs.' },
      { id: 'system', label: 'System', detail: 'An internal business system returns the data.' },
      { id: 'reply', label: 'Answer', detail: 'The result is rewritten in plain language.' },
    ],
  },
];

export const frontend: Practice[] = [
  {
    title: 'Screens and Components',
    where: 'Quantiphi and Techstar',
    what: 'Whole screens built from reusable React components, using functional components and hooks: forms with validation, tables, and search and filter views.',
  },
  {
    title: 'State, Routing and Data',
    where: 'Quantiphi and Techstar',
    what: 'Shared state with Redux and React Context, navigation with React Router, and REST calls through Axios to the Spring Boot services behind the screens.',
  },
  {
    title: 'Front-End Quality',
    where: 'Quantiphi and Techstar',
    what: 'Unit tests with Jest and React Testing Library, fixes for defects raised by testers and users, and reviews of front-end pull requests.',
  },
];

export const practices: Practice[] = [
  {
    title: 'Optimistic Reads for Hot Data',
    where: 'Techstar, Banking Domain',
    what: 'Reference data that almost every request reads, but that rarely changes, is held in memory behind a StampedLock with optimistic reads.',
    outcome: 'Most requests are answered from memory without waiting on a lock or calling Redis.',
  },
  {
    title: 'Virtual Threads, with a Limit',
    where: 'Techstar, Banking Domain',
    what: 'Database-bound work moved from platform threads to virtual threads, with a semaphore sized to the connection pool so that cheap threads cannot flood the database.',
    outcome: 'Better performance under load, with database connections kept under control.',
  },
  {
    title: 'A Dedicated Pool for Heavy Work',
    where: 'Quantiphi, Healthcare Domain',
    what: 'CPU-intensive image processing runs on its own fixed thread pool, separate from the rest of the application, and reuses threads instead of creating one per task.',
    outcome: 'Heavy jobs can no longer exhaust memory and take the whole application down.',
  },
];

export const speedups: Speedup[] = [
  {
    title: 'Join-Heavy Search',
    where: 'Quantiphi, PostgreSQL',
    how: 'A materialised view over rarely changing data, refreshed outside working hours and when the data changes.',
    beforeSeconds: 10,
    afterSeconds: 3,
  },
  {
    title: 'Multi-Filter Search',
    where: 'Techstar, Azure SQL',
    how: 'Indexes matched to the filters the search actually uses.',
    beforeSeconds: 10,
    afterSeconds: 5,
  },
];

export const speedupNote = 'Approximate API response times, measured before and after each change.';

export const roles: Role[] = [
  {
    company: 'Techstar Software Development',
    location: 'Chennai',
    period: 'Nov 2024 to Present',
    domain: 'Banking',
    title: 'Senior Software Engineer',
    statements: [
      { id: 'c1', text: 'Designed and built, largely on my own, a question-answering system over internal policy documents using Spring AI, Azure OpenAI and vector search, from document ingestion (parsing and chunking) through to retrieval. It runs in production.' },
      { id: 'c2', text: 'Built an MCP server and an AI agent that lets users ask about an internal business system in plain language; the agent calls backend tools and returns a readable answer. It runs in production.' },
      { id: 'c3', text: 'Wrote and refined the prompts for these systems, and added conversation memory, answer-quality checks and safeguards for sensitive data.' },
      { id: 'c4', text: 'Made a multi-filter search API about 50% faster by adding the Azure SQL indexes its filters needed.' },
      { id: 'c12', text: 'Built REST microservices with Spring Boot, Spring MVC and Spring Cloud.' },
      { id: 'c14', text: 'Applied design patterns such as Factory, Singleton and Strategy to keep the codebase maintainable and reliable.' },
      { id: 'c13', text: 'Served frequently read, rarely changing reference data from memory behind a StampedLock with optimistic reads, so most requests avoid both lock waits and a Redis call.' },
      { id: 'c15', text: 'Moved database-bound work from platform threads to virtual threads, capped by a semaphore sized to the connection pool, and chained the steps with CompletableFuture.' },
      { id: 'c6', text: 'Built a push notification service with Spring WebSocket and Redis Pub/Sub.' },
      { id: 'c7', text: 'Set up messaging between services on Azure Service Bus, after proving the outbox pattern in a RabbitMQ proof of concept.' },
      { id: 'c8', text: 'Built and manage API proxies in Apigee to enforce security standards.' },
      { id: 'c9', text: 'Mentor three junior engineers, from business context and task breakdown through to testing and code review.' },
      { id: 'c10', text: 'Trace and resolve production issues, with causes ranging from incorrect query logic to invalid reference data and third-party service failures.' },
      { id: 'c17', text: 'Write JUnit and Mockito unit tests for every service I build, a practice I have kept through all three roles.' },
      { id: 'c16', text: 'Use AI coding assistants to speed up coding, debugging and troubleshooting.' },
      { id: 'c11', text: 'Build React screens with the front-end team, using functional components and hooks: reusable components, forms with validation, and search and list views, connected to the REST APIs I write.' },
      { id: 'c18', text: 'Manage shared state with Redux and React Context, handle navigation with React Router, and call services with Axios.' },
      { id: 'c19', text: 'Write front-end unit tests with Jest and React Testing Library, fix reported UI defects and review front-end pull requests.' },
    ],
  },
  {
    company: 'Quantiphi Analytics Solutions',
    location: 'Bangalore',
    period: 'Oct 2021 to Nov 2024',
    domain: 'Healthcare and Life Sciences',
    statements: [
      { id: 'q1', text: 'Built several microservices as part of migrating an on-premises monolith to a cloud architecture on Google Kubernetes Engine.' },
      { id: 'q9', text: 'Built React screens and reusable components for the application and connected them to the microservices I developed.' },
      { id: 'q6', text: 'Made a join-heavy search API about 70% faster with a PostgreSQL materialised view, refreshed outside working hours and when the data changes.' },
      { id: 'q7', text: 'Isolated CPU-intensive image processing on a dedicated fixed thread pool, which stopped it from exhausting memory for the rest of the application and avoided the cost of creating a thread per task.' },
      { id: 'q8', text: 'Used Kafka to pass events between services.' },
      { id: 'q2', text: 'Curated and prepared DICOM medical-imaging data in Python for image-analysis applications, adapting images to each application’s requirements.' },
      { id: 'q3', text: 'Built a reporting tool that collects performance data from Kubernetes and produces Excel reports.' },
      { id: 'q5', text: 'Carried out functional and performance testing of the application.' },
      { id: 'q4', text: 'Wrote API documentation and test cases, and presented demos to clients.' },
    ],
  },
  {
    company: 'Tata Consultancy Services',
    location: 'Chennai',
    period: 'Oct 2019 to Oct 2021',
    domain: 'E-Commerce and Retail',
    statements: [
      { id: 't1', text: 'Built server-side features with Spring Boot, Spring Data JPA and Spring Security.' },
      { id: 't3', text: 'Carried out functional testing, and API testing with Postman.' },
      { id: 't2', text: 'Added application logging and fixed defects found through testing.' },
    ],
  },
];

// "evidence" lists the ids of the statements above that back each skill.
// A skill with no evidence is shown as plain text and cannot be selected.
export const skillGroups: SkillGroup[] = [
  {
    title: 'Core',
    note: 'What I work with day to day and can discuss in depth.',
    tone: 'blue',
    skills: [
      { name: 'Java 8, 17 and 21', evidence: ['c13', 'c15', 'q7', 'c12'] },
      { name: 'Spring Boot', evidence: ['c12', 'c6', 't1'] },
      { name: 'Microservices', evidence: ['c12', 'q1'] },
      { name: 'REST APIs', evidence: ['c12'] },
      { name: 'Multithreading and Concurrency', evidence: ['c13', 'c15', 'q7'] },
      { name: 'Spring Data JPA and Hibernate', evidence: ['t1'] },
      { name: 'Spring Security', evidence: ['t1'] },
      { name: 'Design Patterns', evidence: ['c14'] },
      { name: 'SQL', evidence: ['c4', 'q6'] },
      { name: 'SQL Tuning', evidence: ['c4', 'q6'] },
      { name: 'PostgreSQL', evidence: ['q6'] },
      { name: 'MongoDB and NoSQL', evidence: [] },
      { name: 'Redis', evidence: ['c6', 'c13'] },
      { name: 'Messaging', evidence: ['c7', 'c6'] },
      { name: 'Apigee', evidence: ['c8'] },
      { name: 'Azure', evidence: ['c1', 'c4', 'c7'] },
      { name: 'Google Cloud', evidence: ['q1', 'q3'] },
      { name: 'Docker and GKE', evidence: ['q1', 'q3'] },
      { name: 'JUnit and Mockito', evidence: ['c17'] },
      { name: 'Software Testing', evidence: ['c17', 'q5', 'q4', 't3'] },
      { name: 'API Testing with Postman', evidence: ['t3'] },
      { name: 'Performance Testing', evidence: ['q5'] },
      { name: 'Production Support and Troubleshooting', evidence: ['c10'] },
      { name: 'Python', evidence: ['q2'] },
      { name: 'Mentoring and Code Review', evidence: ['c9'] },
      { name: 'Git', evidence: [] },
      { name: 'Maven', evidence: [] },
      { name: 'OAuth2 and JWT', evidence: [] },
      { name: 'Swagger and OpenAPI', evidence: [] },
      { name: 'Integration Tests', evidence: [] },
      { name: 'System Design', evidence: [] },
      { name: 'Monitoring and Logs', evidence: [] },
      { name: 'Agile and Scrum', evidence: [] },
    ],
  },
  {
    title: 'Front End',
    note: 'React since 2021, alongside the Java services behind each screen.',
    tone: 'amber',
    skills: [
      { name: 'React', evidence: ['c11', 'c18', 'q9'] },
      { name: 'JavaScript (ES6+)', evidence: ['c11', 'q9'] },
      { name: 'React Hooks', evidence: ['c11'] },
      { name: 'Redux and Context API', evidence: ['c18'] },
      { name: 'React Router', evidence: ['c18'] },
      { name: 'Axios and REST Integration', evidence: ['c18', 'c11'] },
      { name: 'Forms and Validation', evidence: ['c11'] },
      { name: 'Jest and React Testing Library', evidence: ['c19'] },
      { name: 'HTML5 and CSS3', evidence: [] },
      { name: 'Bootstrap and Tailwind CSS', evidence: [] },
      { name: 'npm and Build Tools', evidence: [] },
    ],
  },
  {
    title: 'Generative AI',
    note: 'Two systems designed, built and running in production.',
    tone: 'blue',
    skills: [
      { name: 'Generative AI and LLMs', evidence: ['c1', 'c2'] },
      { name: 'AI Agents', evidence: ['c2'] },
      { name: 'RAG and Vector Search', evidence: ['c1'] },
      { name: 'MCP and Tool Calling', evidence: ['c2'] },
      { name: 'Spring AI', evidence: ['c1', 'c2'] },
      { name: 'Azure OpenAI', evidence: ['c1'] },
      { name: 'Prompt Engineering', evidence: ['c3'] },
      { name: 'AI Coding Assistants', evidence: ['c16'] },
    ],
  },
  {
    title: 'Also Worked With',
    note: 'Used on real work, in a supporting capacity.',
    tone: 'slate',
    skills: [
      { name: 'Kafka', evidence: ['q8'] },
      { name: 'RabbitMQ', evidence: ['c7'] },
      { name: 'Kubernetes Deployments', evidence: [] },
      { name: 'CI/CD Pipelines', evidence: [] },
    ],
  },
  {
    title: 'Working Knowledge',
    note: 'Understood at a high level; not yet used in production.',
    tone: 'slate',
    skills: [{ name: 'LangChain, LangGraph and LangChain4j', evidence: [] }],
  },
];

export const education = [
  {
    qualification: 'Bachelor of Computer Applications',
    institution: 'K.C.S. Kasi Nadar College of Arts and Science, Chennai',
    period: '2016 to 2019',
  },
];
