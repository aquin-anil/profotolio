import { Search, Shield, Layers, Code, Zap, FileText } from 'lucide-react'

export const PORTFOLIO_DATA = {
  personal: {
    name: "Aquin Anil",
    headline: "Building the Future Through Code, AI & Security.",
    subheadline: "Building ideas into intelligent digital experiences.",
    bioShort: "I explore AI, cybersecurity, and full-stack development by building practical projects, experimenting with new technologies, and solving real technical problems.",
    location: "Kerala, India",
    statusLabel: "STUDENT DEVELOPER · KERALA, INDIA",
    availability: "Open for Collaborations & Projects",
    email: "aquin.anil.dev@gmail.com",
    githubUsername: "aquinanil79-web",
    discordTag: "aquin#0001",
    linkedinUrl: "https://www.linkedin.com/in/aquin-anil",
    githubUrl: "https://github.com/aquinanil79-web?tab=repositories",
    focusAreas: ["Computer Science", "Artificial Intelligence", "Cybersecurity", "Web Development"]
  },
  learningBadges: [
    "Rust & Memory Safety",
    "PyTorch & Fine-Tuning",
    "RAG & Vector Databases",
    "eBPF & Network Security",
    "Next.js App Router"
  ],
  codeSnippets: [
    {
      id: "ai-rag",
      title: "rag_knowledge_pipeline.py",
      lang: "python",
      label: "AI Retrieval Pipeline",
      code: `import { FastAPI } from "fastapi";
import { pgvector } from "vector_db";

app = FastAPI(title="Knowledge Retrieval Service")

@app.post("/api/v1/query")
async def retrieve_context(user_query: str, top_k: int = 5):
    # Generate embeddings via local/API embedding model
    query_vector = await embed_model.aembed_query(user_query)
    
    # Perform cosine similarity search in Postgres with pgvector
    documents = await db.execute_vector_search(
        table="discord_knowledge_base",
        embedding=query_vector,
        match_threshold=0.82,
        limit=top_k
    )
    return {"query": user_query, "matches": documents}`
    },
    {
      id: "discord-bot",
      title: "bot_slash_handler.ts",
      lang: "typescript",
      label: "Discord.js Command Handler",
      code: `import { Client, GatewayIntentBits, Collection } from 'discord.js';

export class BotEngine extends Client {
  public commands: Collection<string, any> = new Collection();

  constructor() {
    super({
      intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
      ]
    });
  }

  public async registerSlashCommands() {
    console.log("⚡ [DISCORD] Syncing slash commands across modules...");
    // Auto-load command modules with strict permissions & rate limits
  }
}`
    },
    {
      id: "velocity-config",
      title: "velocity_proxy.toml",
      lang: "toml",
      label: "Minecraft Proxy Config",
      code: `# Velocity Modern Proxy Configuration
config-version = "2.5"
bind = "0.0.0.0:25565"
motd = "<gradient:#B7C396:#BA9A91>Legion Network</gradient> | Modern Minecraft Infrastructure"
player-info-forwarding-mode = "modern"

[advanced]
compression-threshold = 256
compression-level = -1
haproxy-protocol = false

[servers]
lobby = "127.0.0.1:25566"
survival = "127.0.0.1:25567"
try = ["lobby"]`
    }
  ],
  projects: [
    {
      id: "vortex-smp",
      title: "Vortex SMP",
      category: "Minecraft Infrastructure",
      subCategory: "Server Community Website",
      status: "Live",
      description: "A Minecraft SMP project and server community website built to give players a clear home for the network.",
      longDescription: "Vortex SMP brings server information, community identity, and a focused web presence together in a simple experience for players and visitors.",
      technologies: ["Next.js", "React", "Tailwind CSS", "TypeScript", "Vercel"],
      demoUrl: "https://v0-vortex-smp.vercel.app",
      githubUrl: "",
      featured: true,
      highlights: [
        "Clear landing page for a Minecraft server community.",
        "Responsive layout for players on desktop and mobile.",
        "Focused information architecture for server discovery."
      ]
    },
    {
      id: "smm-store",
      title: "SMM Store",
      category: "Web Development",
      subCategory: "Social Media Platform",
      status: "Live",
      description: "A social media marketing and growth platform designed around a straightforward service storefront.",
      longDescription: "SMM Store explores how a focused product page can present growth services clearly, with an approachable interface and direct calls to action.",
      technologies: ["React", "Tailwind CSS", "JavaScript", "Vercel"],
      demoUrl: "https://followerig.lovable.app",
      githubUrl: "",
      featured: true,
      highlights: [
        "Service-led storefront structure.",
        "Responsive presentation for marketing packages.",
        "Simple path from discovery to action."
      ]
    },
    {
      id: "ai-chat-velora",
      title: "AI Chat Application",
      category: "AI & Automation",
      subCategory: "Conversational UI",
      status: "Live",
      description: "An AI chat application project exploring conversational interfaces, streaming responses, and API-powered intelligence.",
      longDescription: "Features markdown rendering, syntax-highlighted code blocks, context memory retention across chat sessions, and custom prompt templates tailored for developer assistance.",
      technologies: ["React", "Tailwind CSS", "AI API Integration", "Vercel"],
      demoUrl: "https://chataivelora.vercel.app",
      githubUrl: "",
      featured: true,
      highlights: [
        "Responsive, low-latency fluid conversational UI.",
        "Code formatting and quick copy-to-clipboard actions.",
        "Configurable system personas for debugging and code generation."
      ]
    },
    {
      id: "discord-bot-generator",
      title: "Discord Bot Generator",
      category: "Developer Tools",
      subCategory: "Developer Utility",
      status: "Live",
      description: "A web application for creating and generating Discord bots through a focused developer workflow.",
      longDescription: "Discord Bot Generator turns common bot setup steps into a more approachable web experience, helping developers move from configuration to a usable project faster.",
      technologies: ["React", "JavaScript", "Tailwind CSS", "Vercel"],
      demoUrl: "https://dcbotgen.vercel.app",
      githubUrl: "",
      featured: true,
      highlights: [
        "Guided workflow for generating Discord bot projects.",
        "Developer-focused interface with clear configuration steps.",
        "Responsive experience for quick setup on any screen."
      ]
    },
    {
      id: "legion-network",
      title: "Legion Network Architecture",
      category: "Minecraft Infrastructure",
      subCategory: "Infrastructure & Networking",
      status: "In Development",
      description: "Minecraft network administration work involving server configurations, proxy routing architecture, custom plugins, permissions, and operational setups.",
      longDescription: "Designed and configured a multi-server network architecture leveraging Velocity proxying over Paper core instances. Includes custom security policies, packet optimization, and automated crash recovery workflows.",
      technologies: ["Java", "Paper", "Velocity Proxy", "Linux", "Shell Scripting"],
      demoUrl: "",
      githubUrl: "",
      featured: false,
      highlights: [
        "High-performance proxy packet optimization reducing server latency.",
        "Granular permission hierarchy setup using LuckPerms & SQL backends.",
        "Automated daily backup and cloud sync bash scripts."
      ]
    },
    {
      id: "ai-discord-bot",
      title: "AI Knowledge & RAG Discord Bot",
      category: "AI & Automation",
      subCategory: "Discord Bot & AI",
      status: "Concept",
      description: "An AI-assisted Discord bot concept exploring knowledge retrieval, persistent memory, embeddings, and automated community assistance.",
      longDescription: "Combines discord.py with a vector store pipeline to index community FAQs and documentation, answering developer queries directly inside Discord threads.",
      technologies: ["Python", "discord.py", "FastAPI", "PostgreSQL", "pgvector"],
      demoUrl: "",
      githubUrl: "",
      featured: false,
      highlights: [
        "Retrieval-Augmented Generation (RAG) over project documentation.",
        "Automated support ticket answering with confidence scoring.",
        "FastAPI admin API for real-time document ingestion."
      ]
    },
    {
      id: "discord-bot-platform",
      title: "Discord Bot Operations Suite",
      category: "Discord Bots",
      subCategory: "Backend Automation",
      status: "In Development",
      description: "Discord bot development focused on server administration, ticket workflows, slash commands, community management, and interactive components.",
      longDescription: "A modular, scalable Discord bot infrastructure featuring dynamic command loading, multi-guild support, transaction logging, and interactive modal dialogs.",
      technologies: ["Node.js", "TypeScript", "Discord.js v14", "PostgreSQL", "Sequelize"],
      demoUrl: "",
      githubUrl: "",
      featured: false,
      highlights: [
        "Modular Slash Command loader architecture.",
        "Interactive thread-based ticket support system.",
        "Persistent database storage for user infraction logs."
      ]
    },
    {
      id: "pdf-utility-platform",
      title: "PDF Utility Suite",
      category: "Developer Tools",
      subCategory: "Utility Platform",
      status: "Concept",
      description: "A concept for a privacy-first PDF utility platform featuring client-side document processing, splitting, merging, and text extraction.",
      longDescription: "A lightweight web app concept that handles PDF manipulation entirely in the browser using WebAssembly and PDF.js, ensuring user files never leave the device.",
      technologies: ["React", "TypeScript", "PDF.js", "WebAssembly", "Tailwind CSS"],
      demoUrl: "",
      githubUrl: "",
      featured: false,
      highlights: [
        "Zero-server client-side document merging and splitting.",
        "Fast text and image extraction pipeline.",
        "Clean, intuitive drag-and-drop workflow interface."
      ]
    }
  ],
  skills: [
    {
      category: "Programming Languages",
      items: [
        { name: "JavaScript (ES6+)", level: "Experienced", type: "Core", desc: "Interactive web applications & DOM manipulation" },
        { name: "Python 3", level: "Experienced", type: "Core", desc: "Automation, FastAPI backends & AI scripts" },
        { name: "Java", level: "Intermediate", type: "Core", desc: "Minecraft plugin development & Object-Oriented design" },
        { name: "TypeScript", level: "Developing", type: "Learning", desc: "Type-safe React apps & Discord bot architectures" }
      ]
    },
    {
      category: "Web & Frontend",
      items: [
        { name: "HTML5 & CSS3", level: "Experienced", type: "Core", desc: "Semantic markup, modern grid & flexbox layouts" },
        { name: "React.js", level: "Experienced", type: "Core", desc: "Component architecture, hooks & state management" },
        { name: "Next.js", level: "Intermediate", type: "Core", desc: "App Router, SSR, and API route development" },
        { name: "Tailwind CSS", level: "Experienced", type: "Core", desc: "Utility-first modern styling & custom design systems" },
        { name: "REST APIs", level: "Experienced", type: "Core", desc: "JSON consumption, authentication headers & endpoints" }
      ]
    },
    {
      category: "Backend & Databases",
      items: [
        { name: "Node.js", level: "Experienced", type: "Core", desc: "Asynchronous runtime for servers & bot platforms" },
        { name: "Discord.js v14", level: "Experienced", type: "Core", desc: "Slash commands, buttons, and event orchestration" },
        { name: "FastAPI", level: "Intermediate", type: "Core", desc: "High-performance Python microservices" },
        { name: "PostgreSQL & SQLite", level: "Intermediate", type: "Core", desc: "Relational schema design & queries" }
      ]
    },
    {
      category: "AI & Automation",
      items: [
        { name: "AI API Integrations", level: "Experienced", type: "Core", desc: "OpenAI, Claude & Gemini API prompt orchestration" },
        { name: "Embeddings & RAG", level: "Intermediate", type: "Learning", desc: "Vector search over custom document indexes" },
        { name: "Workflow Automation", level: "Experienced", type: "Core", desc: "Webhooks, bot scripts & task schedulers" }
      ]
    },
    {
      category: "Infrastructure & Security",
      items: [
        { name: "Minecraft Server Administration", level: "Experienced", type: "Core", desc: "Paper, Spigot & Velocity proxy tuning" },
        { name: "Linux Administration", level: "Intermediate", type: "Core", desc: "Bash command line, systemctl & SSH key management" },
        { name: "Networking Fundamentals", level: "Intermediate", type: "Core", desc: "DNS, TCP/UDP ports, reverse proxies & SSL" },
        { name: "Cybersecurity Fundamentals", level: "Developing", type: "Learning", desc: "Ethical hacking concepts, OWASP Top 10 & auth security" }
      ]
    }
  ],
  experienceTimeline: [
    {
      role: "Network Owner & Technical Lead",
      organization: "Vortex Network",
      period: "2023 - Present",
      category: "Minecraft Infrastructure & Community",
      description: "Overseeing server infrastructure, routing configurations, gameplay mechanics, and staff operations.",
      details: [
        "Configured high-performance Velocity proxy server to handle network player distribution.",
        "Managed database connections for cross-server player synchronizations."
      ]
    },
    {
      role: "CEO & Project Director",
      organization: "UG SMP",
      period: "2023 - 2024",
      category: "Server Administration",
      description: "Directed community events, custom plugin configurations, and web integration setup.",
      details: [
        "Implemented a custom list verification system connected to Discord bot roles.",
        "Maintained server performance optimizations during peak player hours."
      ]
    },
    {
      role: "Server Administrator",
      organization: "Legion Network × Beast Clan",
      period: "2023 - 2024",
      category: "Infrastructure Project",
      description: "Collaborative project managing multi-server proxy topology, plugin testing, and security permissions.",
      details: [
        "Structured automated server crash notification webhooks to Discord.",
        "Audited plugin permissions to prevent exploit vectors."
      ]
    },
    {
      role: "Administrator",
      organization: "Ultimine Lifesailf / JMB Host & Community",
      period: "2022 - 2023",
      category: "Community Management & Tech Support",
      description: "Hands-on experience in community moderation, ticketing resolution, hosting management, and configuration troubleshooting.",
      details: [
        "Resolved hosting configuration disputes and plugin compatibility bugs.",
        "Maintained player communication channels and technical ticket queues."
      ]
    }
  ],
  workflowSteps: [
    {
      step: "01",
      title: "Understand the Problem",
      icon: Search,
      description: "Analyze core technical requirements, define real user objectives, and establish scope boundaries before writing code."
    },
    {
      step: "02",
      title: "Research & Specs",
      icon: Shield,
      description: "Evaluate relevant frameworks, API documentation, data structures, and security considerations."
    },
    {
      step: "03",
      title: "Architecture & Visuals",
      icon: Layers,
      description: "Draft database schemas, UI wireframes, route maps, and modular code component structures."
    },
    {
      step: "04",
      title: "Core Implementation",
      icon: Code,
      description: "Build clean, maintainable, self-documenting code focused on reliability and core functionality first."
    },
    {
      step: "05",
      title: "Test & Refine",
      icon: Zap,
      description: "Debug edge cases, test responsiveness across screen sizes, and audit performance and API handles."
    },
    {
      step: "06",
      title: "Document & Maintain",
      icon: FileText,
      description: "Write explicit README files, structure API references, and prepare simple deployment pipelines."
    }
  ],
  githubRepos: [
    {
      name: "vortex-smp",
      description: "Minecraft SMP project and server community website.",
      language: "TypeScript",
      stars: 0,
      forks: 0,
      url: "https://v0-vortex-smp.vercel.app"
    },
    {
      name: "discord-bot-generator",
      description: "Web application for creating and generating Discord bots.",
      language: "JavaScript",
      stars: 0,
      forks: 0,
      url: "https://dcbotgen.vercel.app"
    },
    {
      name: "ai-velora-chat",
      description: "Lightweight conversational web client powered by modern LLM endpoints.",
      language: "JavaScript",
      stars: 15,
      forks: 4,
      url: "https://chataivelora.vercel.app"
    },
    {
      name: "discord-bot-core",
      description: "Modular Discord.js v14 slash-command handler template with database integration.",
      language: "TypeScript",
      stars: 19,
      forks: 7,
      url: "https://github.com/aquin-anil"
    }
  ]
};
