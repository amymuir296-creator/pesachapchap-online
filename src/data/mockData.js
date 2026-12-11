export const navigationLinks = [
  { name: 'Features', href: '#features' },
  { name: 'Live Demo', href: '#demo' },
  { name: 'Architecture', href: '#architecture' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'FAQ', href: '#faq' },
];

export const heroStats = [
  { label: 'Latency P99', value: '< 18ms', change: '-42% vs baseline' },
  { label: 'Uptime SLA', value: '99.99%', change: 'Enterprise grade' },
  { label: 'Active Pipeline Events', value: '1.4B+', change: 'Processed daily' },
  { label: 'Engineering Hours Saved', value: '250k+', change: 'In past quarter' },
];

export const clientLogos = [
  { name: 'Vercel', logo: '▲ Vercel' },
  { name: 'Stripe', logo: '/// Stripe' },
  { name: 'Linear', logo: '⬡ Linear' },
  { name: 'Datadog', logo: '◈ Datadog' },
  { name: 'Supabase', logo: '⚡ Supabase' },
  { name: 'Retool', logo: '◰ Retool' },
];

export const coreFeatures = [
  {
    id: 'agentic-pipelines',
    badge: 'Automation',
    title: 'Autonomous AI Orchestration',
    description: 'Chain multi-modal LLMs, custom fine-tuned weights, and edge microservices into resilient, self-healing production workflows.',
    icon: 'Cpu',
    color: 'from-blue-500 to-indigo-600',
    metrics: '99.4% task autonomy'
  },
  {
    id: 'telemetry',
    badge: 'Observability',
    title: 'Sub-Millisecond Telemetry',
    description: 'Deep distributed tracing for every inference call, token usage spike, memory drift, and edge latency anomaly in real-time.',
    icon: 'Activity',
    color: 'from-violet-500 to-purple-600',
    metrics: 'Zero overhead monitoring'
  },
  {
    id: 'guardrails',
    badge: 'Security',
    title: 'Zero-Trust Safety & Compliance',
    description: 'Instant PII masking, automated red-teaming, prompt injection shields, and audit logs compliant with SOC2 Type II and HIPAA.',
    icon: 'ShieldCheck',
    color: 'from-emerald-500 to-teal-600',
    metrics: 'SOC2 Type II & HIPAA'
  },
  {
    id: 'edge-runtime',
    badge: 'Infrastructure',
    title: 'Global Edge Inference Mesh',
    description: 'Route requests to 320+ worldwide edge locations with automatic cold-start caching and intelligent fallback routing.',
    icon: 'Globe',
    color: 'from-cyan-500 to-blue-600',
    metrics: '320+ Points of Presence'
  },
  {
    id: 'collaborative-workspace',
    badge: 'Developer Experience',
    title: 'Git-Integrated AI Playgrounds',
    description: 'Branch, version, test, and rollback prompt templates and agent behavior using familiar pull-request review cycles.',
    icon: 'GitBranch',
    color: 'from-amber-500 to-orange-600',
    metrics: 'Native Git & CI/CD sync'
  },
  {
    id: 'cost-optimizer',
    badge: 'FinOps',
    title: 'Predictive Model Cost Optimizer',
    description: 'Dynamic semantic caching and smart model fallback automatically cut token expenditures by up to 68% without precision loss.',
    icon: 'TrendingDown',
    color: 'from-pink-500 to-rose-600',
    metrics: 'Up to 68% cost reduction'
  }
];

export const demoScenarios = [
  {
    id: 'orchestration',
    name: 'Workflow Pipeline',
    description: 'Visual multi-step agent DAG with automated error correction.',
    steps: [
      { step: 1, title: 'Input Stream', detail: 'Ingesting 12,000 JSON events/sec from Apache Kafka', status: 'completed' },
      { step: 2, title: 'Semantic Classifier', detail: 'Categorizing intent using Claude 3.5 Sonnet & GPT-4o', status: 'completed' },
      { step: 3, title: 'Guardrail Verification', detail: 'Zero PII leak detected | Confidence Score: 99.8%', status: 'active' },
      { step: 4, title: 'Edge Deployment', detail: 'Streaming to 14 client clusters across US-East and EU-Central', status: 'queued' }
    ]
  },
  {
    id: 'telemetry',
    name: 'Real-Time Telemetry',
    description: 'Live token consumption, throughput, and latency distribution.',
    sampleMetrics: {
      rps: 4820,
      p95: '24ms',
      costPerMillion: '$0.32',
      cacheHitRate: '78.4%'
    }
  },
  {
    id: 'copilot',
    name: 'Prompt & Agent Sandbox',
    description: 'Test prompts with live model switching and parameter tuning.',
    presets: [
      { title: 'API Refactor', prompt: 'Analyze endpoint /v2/orders and optimize DB query for N+1 issues' },
      { title: 'Security Audit', prompt: 'Scan JWT authorization header parsing logic for timing attacks' },
      { title: 'Load Forecast', prompt: 'Predict GPU memory usage spike for upcoming Black Friday throughput' }
    ]
  }
];

export const pricingPlans = [
  {
    name: 'Developer',
    badge: 'Free Tier',
    description: 'Perfect for solo developers and early-stage experimental prototypes.',
    monthlyPrice: 0,
    annualPrice: 0,
    features: [
      'Up to 100,000 requests/month',
      '3 active autonomous agent DAGs',
      'Community Slack support',
      'Standard distributed tracing',
      'Single region edge routing',
      '7-day log retention'
    ],
    ctaText: 'Start for Free',
    isPopular: false
  },
  {
    name: 'Team & Growth',
    badge: 'Most Popular',
    description: 'For fast-growing companies deploying mission-critical AI workloads.',
    monthlyPrice: 79,
    annualPrice: 59,
    features: [
      'Up to 5,000,000 requests/month',
      'Unlimited agent workflows & DAGs',
      'Dynamic semantic caching (60%+ savings)',
      'Sub-20ms global edge mesh (320+ PoPs)',
      'Git sync & environment branch testing',
      'SOC2 Type II compliance reports',
      'Priority 24/7 Slack & email support',
      '30-day detailed trace retention'
    ],
    ctaText: 'Start 14-Day Free Trial',
    isPopular: true
  },
  {
    name: 'Enterprise',
    badge: 'Custom Scale',
    description: 'Dedicated infrastructure, custom SLAs, and on-premise VPC peering.',
    monthlyPrice: 299,
    annualPrice: 249,
    features: [
      'Unlimited volume & custom pricing',
      'Dedicated cluster & isolated VPC',
      'Custom fine-tuned model hosting',
      '99.99% uptime guaranteed SLA',
      'Custom LLM guardrails & compliance',
      'Dedicated Customer Success Architect',
      'SSO (SAML, Okta, Azure AD) & SCIM',
      'Unlimited retention & cold storage'
    ],
    ctaText: 'Talk to Enterprise',
    isPopular: false
  }
];

export const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'VP of Engineering at CloudScale',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    quote: 'NexusAI reduced our LLM infrastructure latency from 180ms to 24ms overnight. The automatic cost caching alone saved us over $18,000 in monthly OpenAI and Anthropic bills.',
    rating: 5,
    metric: '78% Cost Reduction'
  },
  {
    name: 'Marcus Vance',
    role: 'Principal Architect at FintechOne',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    quote: 'The guardrails and SOC2 compliance monitoring gave our board the confidence to greenlight autonomous credit processing agents for production. It just works flawlessly.',
    rating: 5,
    metric: '100% Audit Compliance'
  },
  {
    name: 'Elena Rostova',
    role: 'Lead ML Engineer at PulseMedia',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    quote: 'Before NexusAI, orchestrating agent state and error fallbacks took 40% of our sprint time. Now we deploy complex multi-agent flows in hours instead of weeks.',
    rating: 5,
    metric: '4x Faster Deployment'
  }
];

export const faqList = [
  {
    q: 'How does NexusAI integrate with our existing codebase and models?',
    a: 'NexusAI acts as a transparent, ultra-fast proxy and orchestration layer. You simply change your base URL or install our 2-line SDK (available for Python, Node.js, Go, and Rust). We support OpenAI, Anthropic, Google Gemini, Mistral, HuggingFace, and custom vLLM self-hosted endpoints.'
  },
  {
    q: 'What is semantic caching and how does it save costs?',
    a: 'Semantic caching analyzes the vector embeddings of incoming prompts. If a query is semantically identical or near-identical to a previously validated result, NexusAI serves it from our edge memory in under 3ms, completely avoiding costly token generation fees.'
  },
  {
    q: 'Is our data used to train any third-party AI models?',
    a: 'Never. We uphold a strict zero-retention guarantee for raw payload text unless you explicitly configure custom debugging logs. We are SOC2 Type II, HIPAA, and GDPR compliant with enterprise customer data isolation.'
  },
  {
    q: 'Can we run NexusAI within our own private AWS, GCP, or Azure VPC?',
    a: 'Yes! Our Enterprise tier provides self-hosted Kubernetes Helm charts and Terraform templates so your AI workloads never leave your private security perimeter.'
  },
  {
    q: 'Can I cancel or upgrade my subscription at any time?',
    a: 'Absolutely. You can change plans or cancel at any moment directly from the billing portal. There are no lock-in contracts on monthly plans.'
  }
];
