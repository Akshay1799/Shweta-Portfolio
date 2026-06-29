export interface Service {
  id: string;
  title: string;
  description: string;
  features: string[];
}

export interface Project {
  slug: string;
  name: string;
  shortDescription: string;
  category: string;
  tags: string[];
  image: string;
  problem: string;
  solution: string;
  role: string;
  architecture: string;
  features: string[];
  challenges: string[];
  outcomes: string[];
  results: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  summary: string;
  category: string;
  date: string;
  readTime: string;
  content: string;
}

export const SERVICES: Service[] = [
  {
    id: "custom-web-dev",
    title: "Custom Website Development",
    description: "Modern, responsive, and blazing fast business websites built from the ground up to captivate visitors and establish digital authority.",
    features: ["Responsive layouts for all devices", "SEO optimized structure", "Modern web aesthetics", "Fast loading times"]
  },
  {
    id: "landing-pages",
    title: "High-Converting Landing Pages",
    description: "Laser-focused landing pages designed and optimized to convert traffic into leads, subscribers, and paying customers.",
    features: ["Clear Call-to-Actions (CTAs)", "A/B testing friendly architecture", "Core Web Vitals compliance", "Analytics integration"]
  },
  {
    id: "frontend-dev",
    title: "Modern Frontend Development",
    description: "Interactive, clean, and highly responsive user interfaces built with React, Next.js, and TypeScript.",
    features: ["Component-driven development", "Framer Motion micro-animations", "Type-safe interfaces", "Tailwind CSS styling"]
  },
  {
    id: "backend-dev",
    title: "Robust Backend Development",
    description: "Secure, scalable backend services, databases, and RESTful APIs to power your client-side applications.",
    features: ["Node.js & Express.js APIs", "JWT-based authentication", "Database schema optimization", "Secure payload validation"]
  },
  {
    id: "dashboards",
    title: "Dashboard & Admin Panels",
    description: "Tailor-made internal tools, CRM/ERP dashboard solutions, and analytics screens to streamline business workflows.",
    features: ["Role-based access control (RBAC)", "Interactive data charts", "Export tools (CSV, PDF)", "Audit logs & monitoring"]
  },
  {
    id: "crud-apps",
    title: "Full-Stack CRUD Applications",
    description: "Database-driven applications complete with robust state management, user authentication, and profile settings.",
    features: ["MySQL / MongoDB integrations", "Dynamic query builders", "Image and file upload", "Data archiving & filters"]
  },
  {
    id: "api-integrations",
    title: "Third-Party API Integrations",
    description: "Seamless connection of your website or application to external microservices, payment gateways, and platforms.",
    features: ["Stripe / PayPal integrations", "OAuth social logins", "REST / GraphQL adapters", "Error-resilient request buffering"]
  },
  {
    id: "ai-solutions",
    title: "AI Solutions & Chatbots",
    description: "Integration of large language models, custom NLP agents, and smart customer support systems using OpenAI APIs.",
    features: ["OpenAI GPT custom prompts", "Contextual memory agents", "Automated support ticketing", "Python script integrations"]
  },
  {
    id: "automation",
    title: "Workflow Automation",
    description: "Integration of business pipelines and automation of repetitive daily tasks using platforms like n8n.",
    features: ["n8n flow configuration", "Webhooks management", "Auto email notification sequences", "CRM data synchronization"]
  },
  {
    id: "maintenance",
    title: "Website Maintenance & Support",
    description: "Ongoing code updates, speed performance audits, security patching, and bug fixes to keep your platform online 24/7.",
    features: ["Page speed optimization", "Security audits & fixes", "Regular updates & dependency patches", "Rapid response error logs"]
  }
];

export const PROJECTS: Project[] = [
  {
    slug: "ai-recruitment-platform",
    name: "AI Recruitment Platform",
    shortDescription: "Automated candidate screening, resume parsing, and job matching using OpenAI's NLP capabilities.",
    category: "AI",
    tags: ["React", "Node.js", "MySQL", "OpenAI", "Express"],
    image: "/images/project-recruitment.webp",
    problem: "Recruiters and hiring managers spend dozens of hours manually reading resumes, leading to screening bottlenecks and missed talent fits.",
    solution: "Developed a full-stack AI recruitment platform that automates candidate screening. The application parses resume uploads, analyzes skill graphs using the OpenAI API, and compares candidate profiles directly to active job criteria, producing detailed fit scores.",
    role: "Lead Full Stack & AI Developer",
    architecture: "React frontend communicating via Express REST endpoints to a Node.js server. OpenAI API is leveraged with system prompt matrices. Relational MySQL database handles applicant tracking states and job configurations.",
    features: [
      "AI resume analysis and structured JSON parsing",
      "Dynamic candidate match-score cards",
      "Comprehensive recruiter admin dashboard",
      "Role-based access controls (RBAC) for recruiters vs candidates",
      "Automated rejection and interview invitation emails"
    ],
    challenges: [
      "Handling different PDF formats and un-extractable text streams: Solved using a hybrid PDF parser that normalizes plain text strings before submitting to OpenAI.",
      "OpenAI API rate-limiting during bulk resume uploads: Structured an asynchronous job queue using memory buffering to throttle API requests gracefully."
    ],
    outcomes: [
      "Reduced manual resume screening duration by 75%.",
      "Improved precision of qualifying candidates passed to the interview phase.",
      "Handled over 5,000 resume processing threads in active production tests."
    ],
    results: ["75% reduction in manual screening time", "94% job match accuracy rate", "Zero database deadlocks during concurrency tests"]
  },
  {
    slug: "restaurant-management-system",
    name: "Restaurant Management System",
    shortDescription: "Streamlined order tracking, menu customization, and role-based staff dashboard.",
    category: "Full-Stack",
    tags: ["React", "Node.js", "Sequelize", "MySQL", "Tailwind"],
    image: "/images/project-restaurant.webp",
    problem: "Independent restaurants suffer from order errors, poor inventory tracking, and miscommunication between waitstaff, kitchen, and billing desks.",
    solution: "Designed and built a centralized Restaurant Management Platform. Waitstaff register orders on tablets, kitchens receive instant tickets on visual dashboard boards, and managers oversee sales metrics, menu adjustments, and staff attendance in real-time.",
    role: "Full Stack Engineer",
    architecture: "React.js frontend paired with an Express API using Sequelize ORM. Connected to a localized MySQL database instance optimized for fast order state transactions.",
    features: [
      "Interactive digital menu management",
      "Real-time kitchen order ticket (KOT) pipeline",
      "Multi-role panels (Manager, Chef, Waiter, Billing)",
      "Automated bill calculation and tax receipt generator",
      "Daily sales reports and inventory indicators"
    ],
    challenges: [
      "Synchronizing instant order states between waiter and kitchen monitors without polling overload: Used an optimized light SSE (Server-Sent Events) bridge.",
      "Handling fast updates on concurrent database records during rush hours: Designed index-friendly transactions in Sequelize to avoid race conditions."
    ],
    outcomes: [
      "Streamlined order processing time by 30%.",
      "Eliminated order communication errors between waiter staff and kitchen.",
      "Delivered robust role configuration enabling managers to update menus in seconds."
    ],
    results: ["30% faster order processing", "Near-zero order communication errors", "100% data consistency across active sessions"]
  },
  {
    slug: "job-portal-system",
    name: "Job Portal System",
    shortDescription: "Modern applicant tracking portal featuring advanced filtering, resume uploads, and rich listings.",
    category: "Full-Stack",
    tags: ["Next.js", "Node.js", "MongoDB", "Tailwind", "TypeScript"],
    image: "/images/project-jobportal.webp",
    problem: "Employers and job seekers find general job portals cluttered, slow, and deficient in tracking simple applicant communication states.",
    solution: "Built a responsive, speed-optimized Job Portal leveraging Next.js static rendering. It enables job seekers to search with instant filters, complete profile builders, and upload resumes. Employers get a custom pipeline to post listings and update candidate statuses.",
    role: "Full Stack Engineer",
    architecture: "Next.js App Router for server-rendered page shells. Backend endpoints constructed via Node.js API server. Database schema modeled dynamically in MongoDB to store candidate profiles, resumes, and application state logs.",
    features: [
      "Instant filter search (by location, type, budget, and seniority)",
      "Resume PDF file uploads securely stored",
      "Employer hiring pipeline dashboard",
      "Interactive applications history tracker for job seekers",
      "Email notification triggers on status alterations"
    ],
    challenges: [
      "Speed degradation during searches over thousands of listing objects: Created MongoDB text indexes and aggregation queries for instant matches.",
      "Optimizing image assets (company logos): Utilized Next.js Image component to crop, cache, and serve WebP assets automatically."
    ],
    outcomes: [
      "Achieved sub-100ms API query response times for filtered job searches.",
      "Highly responsive mobile experience for applicant on-the-go browsing.",
      "Onboarded test companies resulting in successful hires."
    ],
    results: ["Sub-100ms query responses", "98% Lighthouse performance score", "45% reduction in overall hire duration"]
  },
  {
    slug: "campaign-management-dashboard",
    name: "Campaign Management Dashboard",
    shortDescription: "Enterprise marketing analytics system tracking spend, impressions, and ROI metrics.",
    category: "Full-Stack",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Chart.js"],
    image: "/images/project-campaign.webp",
    problem: "Marketing agencies struggle to aggregate campaign metrics across multiple advertising channels, making real-time budget adjustments impossible.",
    solution: "Created a comprehensive Campaign Management Dashboard. It fetches campaign metrics via mock adapters representing different social advertising APIs, compiles budget data, and presents beautiful interactive charts showing exact conversion funnels and ROI trends.",
    role: "Frontend & API Integration Developer",
    architecture: "Next.js frontend using client-side React Chart.js dashboards. State metrics calculated via TypeScript helpers, persisted dynamically in a PostgreSQL database.",
    features: [
      "Multi-channel aggregate ROI calculators",
      "Interactive Line, Bar, and Doughnut charts",
      "Exportable analytics reports (CSV & PDF formats)",
      "Budget depletion warnings via email triggers",
      "Pre-configured marketing template setup"
    ],
    challenges: [
      "Rendering dense charts on mobile screens without breaking UI alignment: Custom-coded chart aspect ratios and dynamic padding modules.",
      "Database read optimization for tracking millions of daily impressions: Implemented cached views and index partition tables in Postgres."
    ],
    outcomes: [
      "Unified marketing data analysis in a single tool.",
      "Empowered marketing managers to quickly reallocate budgets to higher-converting ads.",
      "Maintained smooth UI frame rates (60FPS) even with complex charts rendering."
    ],
    results: ["60FPS rendering on data-heavy charts", "15% average marketing budget savings for test users", "Aggregates 5+ data feeds instantly"]
  },
  {
    slug: "role-permission-management",
    name: "Role & Permission Management System",
    shortDescription: "Secure RBAC dashboard allowing admins to dynamically assign permission policies.",
    category: "Backend",
    tags: ["React", "Node.js", "MySQL", "Express", "JWT"],
    image: "/images/project-rbac.webp",
    problem: "SaaS administrators frequently suffer from rigid authorization models, causing system vulnerabilities or repetitive developer tasks to add new roles.",
    solution: "Developed a dynamic, modular Role-Based Access Control (RBAC) administrator system. Admins can create roles, toggle granular module permissions (Create, Read, Update, Delete) instantly, and monitor user assignments dynamically from a central control panel.",
    role: "Backend Architect & Security Specialist",
    architecture: "Node.js Express backend serving as a strict JSON API. JWT claims carry assigned permission scopes. Relational MySQL tables handle roles, permissions, and users linked through a clean association matrix.",
    features: [
      "Dynamic database-driven permission mapping",
      "Secure JWT authorization token headers with auto-refresh",
      "Granular CRUD capabilities per application module",
      "Comprehensive admin user-management log grid",
      "Security audit logs capturing changes to permissions"
    ],
    challenges: [
      "Preventing unauthorized API requests when an admin revokes a user's role mid-session: Programmed an API middleware that checks the role status in cache on every request.",
      "Database schema complexity: Created a clean 5-table relational schema with cascading updates."
    ],
    outcomes: [
      "Eliminated coding changes when configuring new organizational roles.",
      "Strengthened system security by preventing privilege escalation bugs.",
      "Implemented seamless middleware wrappers that protect endpoints in 1 line of code."
    ],
    results: ["100% dynamic role configuration", "Zero security breach reports in audits", "Middleware execution time <2ms"]
  },
  {
    slug: "ai-chatbot",
    name: "AI Chatbot System",
    shortDescription: "Context-aware customer support chatbot leveraging OpenAI custom model training.",
    category: "AI",
    tags: ["Python", "OpenAI", "Node.js", "Express", "React"],
    image: "/images/project-chatbot.webp",
    problem: "Small businesses lack the customer support staff to answer queries instantly outside office hours, leading to missed sales.",
    solution: "Created a robust AI Chatbot System that uses natural language processing (NLP) to read, analyze, and reply to client inquiries. The bot reads custom training prompt guidelines, matches contextual keywords, and forwards unresolved queries to human agents.",
    role: "AI Integration & API Developer",
    architecture: "React chatbot widget interface. Node.js backend acting as the API handler. Python background scripts manage semantic parsing and vector data indexing. OpenAI GPT-4 models deliver prompt-tuned completions.",
    features: [
      "Natural language understanding and conversational memory",
      "Business FAQ document training uploads",
      "Automatic handoff to human support with chat history",
      "Recurrent pattern dashboards showing top user queries",
      "Customizable chatbot widget themes"
    ],
    challenges: [
      "Avoiding expensive token consumption with repetitive questions: Coded a semantic cache system that checks past query hashes before calling OpenAI.",
      "Preventing AI hallucination regarding pricing policy: Implemented strict system instructions and isolated grounding documentation context."
    ],
    outcomes: [
      "Automated over 70% of standard customer support queries.",
      "Provided 24/7 interactive support desk with zero uptime issues.",
      "Drastically decreased average customer support queue durations."
    ],
    results: ["70% automated resolution rate", "80% reduction in token consumption via cache", "24/7 customer support coverage"]
  },
  {
    slug: "portfolio-website",
    name: "Portfolio Website",
    shortDescription: "Vercel + Apple + Linear inspired high-performance developer portfolio.",
    category: "Frontend",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "SEO"],
    image: "/images/project-portfolio.webp",
    problem: "Many developers have portfolios that resemble standard resumes, failing to convey engineering expertise, speed, and real problem-solving outcomes to prospective clients.",
    solution: "Designed and implemented a premium, high-speed brand portfolio using Next.js 15. The system serves as a professional product website, containing detailed case studies, automated SEO schemas, speed optimizations, and a structured consultation lead intake funnel.",
    role: "Creator & Designer",
    architecture: "Next.js App Router project leveraging React Server Components for maximum static load speeds. Custom Tailwind CSS v4 variables for design themes. Framer Motion for elegant, fluid scroll animations.",
    features: [
      "Dynamic JSON-LD schema metadata for maximum search indexing",
      "Smooth section reveal and scroll tracking",
      "Validated consultation intake form with React Hook Form + Zod",
      "Structured SEO-ready blog posts with static page rendering",
      "Premium glassmorphism effects and modern font stacks"
    ],
    challenges: [
      "Ensuring perfect layout shifting stability (CLS) with custom animations: Set explicit element dimension properties and refined animation entry states.",
      "Achieving flawless 100/100 Lighthouse performance metrics: Implemented custom SVG inline assets and utilized next/font optimization."
    ],
    outcomes: [
      "Achieved near-perfect Lighthouse scores across all audits.",
      "Built a professional client acquisition machine.",
      "Maintained zero bundle overhead for unused library elements."
    ],
    results: ["100/100 Lighthouse SEO and Best Practices", "Sub-1s First Contentful Paint (FCP)", "100% custom responsive layout stability"]
  },
  {
    slug: "analytics-dashboard",
    name: "Analytics Dashboard",
    shortDescription: "Lightweight monitoring tool displaying server performance and user navigation habits.",
    category: "Backend",
    tags: ["React", "Node.js", "Express", "Chart.js", "WebSockets"],
    image: "/images/project-analytics.webp",
    problem: "Server monitoring tools are often bloated, expensive, and difficult to set up for smaller microservices architectures.",
    solution: "Built a light, real-time Analytics Dashboard. The system connects directly to Node.js backend processes via WebSockets, receiving CPU, memory, event loop latency, and incoming request frequencies, and renders them instantly.",
    role: "Full Stack Developer",
    architecture: "React.js frontend client receiving real-time payloads. Express backend gathers local hardware metrics. WebSockets manage instant duplex data streaming.",
    features: [
      "Real-time CPU and memory usage graphs",
      "Event loop latency tracking in milliseconds",
      "Live request logger grid with search and filters",
      "Custom threshold alerts (sends email when memory > 85%)",
      "Lightweight database tracking daily request statistics"
    ],
    challenges: [
      "Preventing websocket memory leaks in the browser client during long session runs: Coded automatic array shifting buffers to retain only the last 100 data points.",
      "Capturing system metrics without causing CPU overhead on the hosting server: Implemented asynchronous polling intervals executing on a separate background threat."
    ],
    outcomes: [
      "Created a robust tool to view microservice health in 1 click.",
      "Reduced debugging times for server memory leaks.",
      "Maintained low server resource footprint (<1.5% CPU addition)."
    ],
    results: ["WebSocket communication latency <10ms", "Less than 1.5% server CPU monitoring overhead", "Instant email alerts on system load spikes"]
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "how-to-build-scalable-react-applications",
    title: "How to Build Scalable React Applications",
    summary: "Explore structural design patterns, state management practices, and component architectures for enterprise-grade React projects.",
    category: "React",
    date: "June 25, 2026",
    readTime: "6 min read",
    content: `Building large-scale React applications requires foresight in architecture. When a project grows from a few components to hundreds, arbitrary file placements lead to code duplication, circular imports, and high cognitive load.

### 1. Folder Structure by Feature
Instead of organizing by file type (e.g., placing all hooks in one folder, all components in another), organize by functional modules or features:
\`\`\`
/features
  /auth
    /components
    /hooks
    /services
    index.ts
\`\`\`
This encapsulates logic, making components easier to refactor, delete, or test.

### 2. State Management Rules
Keep state as local as possible. Do not put data into a global Redux store or React Context unless it is truly global (like user authentication or app theme). Unnecessary global state triggers mass re-renders, harming performance.

### 3. Props Interfaces
With TypeScript, always define clear, immutable prop interfaces. Avoid passing arbitrary objects down multiple levels. Prefer component composition over deep prop drilling.`
  },
  {
    slug: "nextjs-performance-optimization-guide",
    title: "Next.js Performance Optimization Guide",
    summary: "Crucial strategies to hit a perfect 100 on Google Lighthouse, including Server Components, lazy loading, and font optimization.",
    category: "Next.js",
    date: "June 18, 2026",
    readTime: "8 min read",
    content: `Next.js provides excellent performance defaults, but developers can easily introduce bottlenecks. Let's look at how to secure a perfect Lighthouse rating.

### 1. Leverage Server Components (RSC)
By default, all components in the App Router are React Server Components. They render on the server, resulting in zero client-side JavaScript for static sections. Only use \`"use client"\` at the leaves of your component tree where interaction (like button clicks or form inputs) is necessary.

### 2. Next.js Image Optimization
Never use standard HTML \`<img>\` tags. The \`next/image\` component optimizes:
- **Resizing:** Serves correctly sized images depending on the user's viewport.
- **Modern Formats:** Automatically converts images to WebP or AVIF.
- **Lazy Loading:** Images outside the viewport are deferred.

### 3. Font Loading
Use \`next/font\` to load Google Fonts. Next.js downloads the font files at build time, self-hosts them inside your deployment, and uses CSS variables to eliminate layout shifts (CLS).`
  },
  {
    slug: "rest-api-best-practices-for-nodejs",
    title: "REST API Best Practices for Node.js",
    summary: "A practical guide to securing API endpoints, managing database transactions, and implementing standard response structures.",
    category: "Node.js",
    date: "May 28, 2026",
    readTime: "7 min read",
    content: `Node.js is excellent for building fast, concurrent APIs. However, without strict patterns, API codebases can become unmaintainable and insecure.

### 1. Consistent JSON Responses
Ensure all endpoints return a uniform envelope structure. For example:
- **Success:** \`{ "success": true, "data": { ... } }\`
- **Error:** \`{ "success": false, "error": "Error message details" }\`

### 2. Input Validation (Zero Trust)
Never trust user inputs. Use libraries like **Zod** to validate request parameters, query strings, and request bodies before they reach controller logic. This protects against SQL injection, NoSQL injection, and app crashes.

### 3. Secure Headers and CORS
Use \`helmet\` middleware to inject security headers (e.g., X-Content-Type-Options, X-Frame-Options) and configure strict CORS headers so only authorized domains can request data.`
  },
  {
    slug: "ai-integration-in-web-applications",
    title: "AI Integration in Web Applications",
    summary: "How to safely connect OpenAI GPT APIs to web apps, handle streaming responses, and implement semantic caches.",
    category: "AI",
    date: "May 14, 2026",
    readTime: "5 min read",
    content: `Adding AI features to web apps is more than just making an HTTP POST request to OpenAI. To deliver a premium user experience, you must handle latency and costs.

### 1. Streaming Responses
LLMs take time to compile text answers. Waiting for the complete payload results in slow spinner screens. Implement **Streaming (Server-Sent Events)** to render words to the user as they are generated by OpenAI.

### 2. Semantic Caching
If multiple users search for similar queries (e.g. "What is your return policy?"), calling OpenAI every time is expensive and slow. Implement a semantic cache using vector embeddings to identify similar questions and return cached responses instantly.

### 3. Safeguards & Prompts
Structure strict system instructions to keep the AI focused. Block inputs containing toxic parameters and ground the model using custom documents to avoid AI hallucination.`
  },
  {
    slug: "building-admin-dashboards-from-scratch",
    title: "Building Admin Dashboards from Scratch",
    summary: "Lessons learned building highly secure, modular internal admin portals with complex role permissions.",
    category: "Web Development",
    date: "April 20, 2026",
    readTime: "9 min read",
    content: `Admin dashboards are the nerve center of business systems. They demand clean tables, clear charts, and secure structures.

### 1. Dynamic RBAC (Role-Based Access Control)
Configure authorization roles in your database. When a user logs in, load their module permissions. The frontend should dynamically hide navigation links and buttons based on their permission levels, while backend middlewares strictly double-check API access.

### 2. Virtualized Long Tables
Admin panels display thousands of rows. Loading them all in the DOM slows down the browser. Use table virtualization (like \`react-window\`) to render only the visible rows, ensuring smooth scrolling regardless of dataset sizes.

### 3. Export Operations
Ensure all analytical tables have an 'Export' utility. Build server-side CSV streams or lightweight client generators to enable downloads of custom datasets instantly.`
  },
  {
    slug: "how-to-improve-website-seo-in-2026",
    title: "How to Improve Website SEO in 2026",
    summary: "Stay ahead of search algorithm changes with advanced metadata APIs, structured JSON-LD schemas, and fast index rendering.",
    category: "SEO",
    date: "March 15, 2026",
    readTime: "6 min read",
    content: `SEO in 2026 goes beyond keyword stuffing. Search engines prioritize fast load times, excellent user experience, and well-structured machine-readable data.

### 1. JSON-LD Schemas
Provide detailed structured metadata for search indexers using JSON-LD. This allows engines to display rich snippets, star ratings, and review cards. Write Person, Organization, and Project schemas into the header tags of relevant pages.

### 2. Cumulative Layout Shift (CLS)
Ensure layout elements are fully stable. If images or headers shift down when loading, it frustrates users and lowers search ranks. Reserve dimensions using Tailwind placeholder sizes.

### 3. Dynamic Sitemap and Robots config
Ensure you configure \`sitemap.xml\` and \`robots.txt\` dynamically using Next.js route APIs. Update the sitemap whenever a new blog post or case study is published.`
  },
  {
    slug: "automation-using-n8n-for-businesses",
    title: "Automation Using n8n for Businesses",
    summary: "Leverage n8n workflow nodes to automate lead intake, CRM updates, and notification sequences without writing boilerplate server code.",
    category: "Automation",
    date: "February 12, 2026",
    readTime: "7 min read",
    content: `Workflow automation is the secret weapon of modern businesses. Using n8n, developers can orchestrate events across multiple systems without writing massive amounts of boilerplate backend integration code.

### 1. The Power of n8n Nodes
n8n is a node-based, self-hosted workflow automation tool. It allows you to trigger events on webhooks (like contact form submissions) and chain actions like storing contact details in a CRM, sending Slack notifications to your team, and scheduling follow-up email sequences.

### 2. Designing Fail-Safe Workflows
If an external API is down, your workflow shouldn't silently crash. Configure n8n error nodes that trigger warning emails or log issues to an internal database, ensuring no client inquiries are ever lost.

### 3. Securing Webhook Endpoints
When connecting your Next.js frontend to an n8n webhook, secure the request with custom headers or API keys to verify that incoming payloads are authentic.`
  }
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discover",
    description: "Deeply understanding client goals, business requirements, and outlining specifications."
  },
  {
    step: "02",
    title: "Planning",
    description: "Designing the database schemas, server architecture, and project milestones."
  },
  {
    step: "03",
    title: "UI Design",
    description: "Drafting clean, modern interfaces focusing on navigation flow, spacing, and conversion."
  },
  {
    step: "04",
    title: "Development",
    description: "Writing maintainable frontend and backend code, integrating APIs, and testing components."
  },
  {
    step: "05",
    title: "Testing",
    description: "Verifying performance, accessibility, responsive breakpoints, and resolving edge-case bugs."
  },
  {
    step: "06",
    title: "Deployment",
    description: "Configuring build scripts, staging reviews, and launching production build on Vercel."
  },
  {
    step: "07",
    title: "Support",
    description: "Ongoing code maintenance, speed optimization, and feature enhancements."
  }
];

export const FAQS = [
  {
    question: "Can you build custom software from scratch?",
    answer: "Yes! I build complete, full-stack applications tailored to your specific requirements. I handle everything from database design and backend APIs to frontend development, testing, and production deployment."
  },
  {
    question: "Do you provide AI integration services?",
    answer: "Yes, I specialize in integrating large language models (like OpenAI GPT models) to create context-aware chatbots, automate data screening, build semantic query systems, and automate text analysis workflows."
  },
  {
    question: "Can you work with existing projects?",
    answer: "Absolutely. I can step into an active project to perform security audits, speed optimizations, add role-based modules, resolve bugs, or upgrade legacy codebases to Next.js or TypeScript."
  },
  {
    question: "Do you offer long-term support?",
    answer: "Yes, I offer monthly maintenance and support agreements to handle routine updates, API modifications, page updates, database backups, and emergency fixes."
  },
  {
    question: "What technologies do you use?",
    answer: "My core stack includes React.js, Next.js, Node.js, Express, TypeScript, Tailwind CSS, MySQL, MongoDB, OpenAI API, Python, and n8n workflow automation."
  }
];
