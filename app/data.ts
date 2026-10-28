// ─── press links ──────────────────────────────────────────────────────────────
export const PRESS = [
  {
    name: "Chainwire",
    url: "https://chainwire.org/2025/04/14/reactor-launches-on-reactive-network-pioneering-the-future-of-no-code-defi-automation/",
    logo: "/logo/chainwire_logo-200x200.jpg",
  },
  {
    name: "CryptoSlate",
    url: "https://cryptoslate.com/press-releases/reactor-launches-on-reactive-network-pioneering-the-future-of-no-code-defi-automation/",
    logo: "/logo/cryptoslate.webp",
  },
  {
    name: "Blockchain Magazine",
    url: "https://blockchainmagazine.com/press-release/reactor-launches-on-reactive-network-pioneering-the-future-of-no-code-defi-automation",
    logo: "/logo/blockchain-magzine.png",
  },
  {
    name: "BlockTelegraph",
    url: "https://blocktelegraph.io/reactor-launches-on-reactive-network-pioneering-the-future-of-no-code-defi-automation/",
    logo: "/logo/blocktelegraph-logo.png",
  },
];

// ─── projects ────────────────────────────────────────────────────────────────
// `id` is a stable key used by PRESETS to reorder featured projects.
// `featured` controls whether it shows in the main projects section by default.
// `image` / `video` are optional — cards gracefully fall back when missing.
export type Project = {
  id: string;
  name: string;
  category: string;
  hook: string;
  badge: string;
  badgeColor: "green" | "blue" | "purple" | "orange";
  tech: string[];
  live: string | null;
  github: string | null;
  bullets: string[];
  metrics?: { value: string; label: string }[];
  press?: { label: string; url: string }[];
  image?: string | null;
  video?: string | null;
  videoPreview?: string | null;
  featured?: boolean;
};

export const PROJECTS: Project[] = [
  {
    id: "reactor",
    name: "REACTOR / ReacDEFI",
    category: "DeFi Automation",
    hook: "No-code DeFi automation platform — stop-loss, liquidation protection, AI conversational setup",
    badge: "$9K grant",
    badgeColor: "green",
    tech: ["Solidity", "Next.js", "Convex", "Gemini AI", "wagmi/viem", "Base Mainnet"],
    live: "https://reacdefi.app",
    github: "https://github.com/harshkas4na/reacdefi",
    image: "/hero-images/reacdefi-hero.jpg",
    video: "/intro-videos/ReacDEFI-1080.mp4",
    videoPreview: "/intro-videos/ReacDEFI-preview.mp4",
    featured: true,
    bullets: [
      "First production DApp on Reactive Network — featured on Chainwire, CryptoSlate & Blockchain Magazine",
      "AI assistant lets users deploy on-chain automations through natural language conversation",
      "Autonomous RSCs monitor Aave health factors and Uniswap prices 24/7 without bots or oracles",
    ],
    metrics: [
      { value: "$9K", label: "grant" },
      { value: "4", label: "press features" },
      // TODO: add concrete on-chain numbers — txns, automations deployed, $ TVL protected
    ],
    press: [
      { label: "Chainwire",            url: "https://chainwire.org/2025/04/14/reactor-launches-on-reactive-network-pioneering-the-future-of-no-code-defi-automation/" },
      { label: "CryptoSlate",          url: "https://cryptoslate.com/press-releases/reactor-launches-on-reactive-network-pioneering-the-future-of-no-code-defi-automation/" },
      { label: "Blockchain Magazine",  url: "https://blockchainmagazine.com/press-release/reactor-launches-on-reactive-network-pioneering-the-future-of-no-code-defi-automation" },
      { label: "BlockTelegraph",       url: "https://blocktelegraph.io/reactor-launches-on-reactive-network-pioneering-the-future-of-no-code-defi-automation/" },
    ],
  },
  {
    id: "hashtro",
    name: "Hashtro",
    category: "AI × Solana",
    hook: "AI astrology on Solana — trade-verified horoscopes via Flash perpetual protocol",
    badge: "160 users / 48hrs",
    badgeColor: "blue",
    tech: ["Solana", "Next.js 15", "FastAPI", "Gemini", "Flash SDK", "Supabase", "Swiss Ephemeris"],
    live: "https://hashtro.fun",
    github: "https://github.com/harshkas4na/Hashtro",
    image: "/hero-images/hashtro-hero.jpg",
    video: "/intro-videos/Hastro-1080.mp4",
    videoPreview: "/intro-videos/Hastro-preview.mp4",
    featured: true,
    bullets: [
      "Vedic-Hellenistic chart calculation generates personalized readings with cosmic-derived trade parameters",
      "30-second leveraged trades on Flash/Drift verify predictions — direction, leverage & ticker from chart data",
      "3-service microarchitecture with Privy wallet auth, 24h TTL caching, rate limiting & Supabase RLS",
    ],
    metrics: [
      { value: "160",  label: "users / 48hrs" },
      { value: "3",    label: "microservices" },
      // TODO: trades executed, total leverage volume
    ],
  },
  {
    id: "mev-tax-hook",
    name: "MEV Tax Hook",
    category: "Uniswap v4 · MEV",
    hook: "Arb bots pay the LPs they extract from — a v4 hook that taxes the priority fee and donates it in the same swap",
    badge: "Live on-chain",
    badgeColor: "green",
    tech: ["Solidity", "Uniswap v4 Hooks", "Foundry", "Unichain", "Next.js", "wagmi/viem"],
    live: "https://mev-tax-hook.vercel.app",
    github: "https://github.com/harshkas4na/mev-tax-hook",
    image: null,
    video: null,
    featured: true,
    bullets: [
      "On Unichain, blocks are ordered by priority fee inside a TEE — so a bot's tip is a confession of what the arbitrage is worth. The hook taxes that tip proportionally and donates it to in-range LPs inside the same transaction, purely through flash accounting.",
      "Deployed live on Unichain Sepolia with a seeded pool and real liquidity: the same swap at a 0.0005 gwei tip pays zero tax, at 5 gwei donates 2.5% to LPs, and the hook's own balance never moves. Retail is untaxed because retail has no race to win.",
      "Replayed against 33 hours of real ETH/USDC prices: the winner gives up ~95% of the opportunity either way, so the hook does not shrink the arbitrage pie — it moves 86% of it from the sequencer to the LPs, for +11.8% LP income on a calm day.",
      "Six configurable safeguards on top of the base mechanism — an EMA-based relative exemption clamped so it cannot be walked up a bot at a time, an absolute cap, an immutable ceiling, a price-impact surcharge, a backrun rebate and a PFDA discount.",
    ],
    metrics: [
      { value: "86%",    label: "of the bid to LPs" },
      { value: "+11.8%", label: "LP income, 33h replay" },
      { value: "0",      label: "hook balance, by design" },
    ],
  },
  {
    id: "rc-agents",
    name: "rc-agents",
    category: "AI Agents × DeFi",
    hook: "AI agents that autonomously pay for DeFi protection via x402 micropayments",
    badge: "x402 + RSC",
    badgeColor: "purple",
    tech: ["TypeScript", "x402 Protocol", "Reactive Smart Contracts", "Aave", "USDC"],
    live: "https://rc-agents.vercel.app",
    github: "https://github.com/harshkas4na/rc-agents",
    image: null,
    video: "/intro-videos/rc-agents-1080.mp4",
    videoPreview: "/intro-videos/rc-agents-preview.mp4",
    featured: true,
    bullets: [
      "An AI agent pays $0.30 USDC for 24-hour Aave liquidation protection — no accounts, no human in the loop",
      "Marketplace where autonomous agents discover, purchase and deploy DeFi protection services",
      "Combines x402 micropayment protocol with Reactive Smart Contracts for fully autonomous agent-to-contract commerce",
    ],
    metrics: [
      { value: "$0.30", label: "per protection" },
      { value: "24h",   label: "coverage window" },
    ],
  },
  {
    id: "leverage-loop",
    name: "leverage-loop",
    category: "DeFi Strategy · Protocol Demo",
    hook: "Automated leverage looping across Aave and Uniswap — merged into Reactive Network's official demo repo",
    badge: "In official repo",
    badgeColor: "green",
    tech: ["Solidity", "Reactive Smart Contracts", "Aave", "Uniswap", "Chainlink Oracles", "Foundry"],
    live: null,
    github: "https://github.com/Reactive-Network/reactive-smart-contract-demos/tree/main/src/demos/leverage-loop",
    image: null,
    video: null,
    featured: false, // surfaced via the web3 role order + defi preset
    bullets: [
      "Automates the DeFi looping strategy end-to-end: supply collateral, borrow, swap, re-supply — repeated until a target health factor is reached, with no manual transactions.",
      "LoopingRC watches the vault for Deposited and LoopStepExecuted events, then decides each iteration against a 1.5 target / 1.2 safety health factor and a 5-iteration cap.",
      "LeverageAccount is a per-user on-chain vault using live oracles for dynamic slippage protection; a RescuableBase layer covers stuck-fund recovery.",
      "Written for Reactive Network and merged into their canonical demos repository — the contracts ship as reference material other developers build from.",
    ],
    metrics: [
      { value: "1.5", label: "target health factor" },
      { value: "5", label: "max loop iterations" },
    ],
  },
  {
    id: "metrodiaries",
    name: "MetroDiaries",
    category: "Consumer App",
    hook: "Commuter matching for Delhi Metro — real-time chat, KYC verification, 250+ stations",
    badge: "32 users pre-launch",
    badgeColor: "orange",
    tech: ["Next.js", "React 19", "Supabase", "WebSocket", "Surepass KYC", "Resend"],
    live: "https://metrodiaries.in",
    github: null,
    image: "/hero-images/metroDiaries-hero.jpg",
    video: "/intro-videos/metroDiaries-1080.mp4",
    videoPreview: "/intro-videos/metroDiaries-preview.mp4",
    featured: true,
    bullets: [
      "Matches riders by route overlap and ±45-min time window across 250+ stations on 12 metro lines",
      "Real-time WebSocket chat, connection management, trip groups with join requests",
      "Mandatory face-detection onboarding + PAN/Aadhaar KYC for user safety, Supabase RLS on all tables",
    ],
    metrics: [
      { value: "250+", label: "stations" },
      { value: "12",   label: "metro lines" },
      { value: "32",   label: "pre-launch users" },
    ],
  },
  {
    id: "focuclone",
    name: "FocuClone",
    category: "Desktop App",
    hook: "A record → auto-edit → publish pipeline for creators whose main work isn't editing — it edits while you record.",
    badge: "Desktop App",
    badgeColor: "blue",
    tech: ["Electron", "TypeScript", "Next.js"],
    live: null,
    github: "https://github.com/harshkas4na/FocuClone",
    image: "/hero-images/FocuClone-hero.jpg",
    video: "/intro-videos/FocuClone-1080.mp4",
    videoPreview: "/intro-videos/FocuClone-preview.mp4",
    featured: true,
    bullets: [
      "Smooth auto zoom in/out that follows your cursor while recording",
      "Auto-cuts unnecessary uhms, ahs, and silences from the timeline",
      "Cursor tracking, auto captions, on-screen keyboard shortcuts, and spotlight effects",
      "Improved PIP camera controls and voice enhancement for clean output",
    ],
    metrics: [],
  },
  {
    id: "monarc",
    name: "MONARC",
    category: "NFT Protocol",
    hook: "Sovereign NFT royalty enforcement using Reactive Smart Contracts across chains",
    badge: "Cross-chain",
    badgeColor: "purple",
    tech: ["Solidity", "Reactive Smart Contracts", "TypeScript", "Next.js"],
    live: "https://dynaroyal.vercel.app",
    github: "https://github.com/harshkas4na/MONARC",
    image: null,
    video: null,
    featured: false, // older project — surface via preset when relevant
    bullets: [
      "Addresses $1.8B in annual lost royalties by autonomously monitoring NFT sales across networks",
      "Dynamic royalty management — rates adjust based on market conditions via reactive contracts",
      "Enforces royalties cross-chain without requiring marketplace cooperation",
    ],
    metrics: [
      { value: "$1.8B", label: "addressable problem" },
    ],
  },
  {
    id: "go-server",
    name: "go-server",
    category: "Backend",
    hook: "A containerized Go HTTP API with PostgreSQL — built to learn production backend internals by implementing, not following tutorials.",
    badge: "Building",
    badgeColor: "blue",
    tech: ["Go", "Docker", "docker-compose", "PostgreSQL"],
    live: null,
    github: "https://github.com/harshkas4na/go-server",
    image: null,
    video: null,
    featured: false, // surfaced in the cloud role order
    bullets: [
      "A Go HTTP server backed by PostgreSQL, fully containerized with Docker + docker-compose and SQL schema init.",
      "Built to internalize backend fundamentals — routing, DB access, container orchestration — by building rather than watching.",
      "Part of a deliberate move into Go and cloud infrastructure.",
    ],
    metrics: [],
  },
  {
    id: "light-tf",
    name: "light-tf",
    category: "DevTools / IaC",
    hook: "A Terraform-style infrastructure engine, rebuilt from scratch in Go.",
    badge: "Building",
    badgeColor: "purple",
    tech: ["Go", "IaC", "DFS / topological sort", "Goroutines", "gRPC (planned)", "AWS SDK (planned)"],
    live: null,
    github: "https://github.com/harshkas4na/light-tf",
    image: null,
    video: null,
    featured: false, // surfaced in the cloud role order
    bullets: [
      "Resolves resource dependency graphs with a recursive DFS — topological ordering plus cycle detection (visited / visiting / unvisited states).",
      "Designed for concurrent creation of independent resources via goroutines + channels, and a gRPC plugin interface mirroring real Terraform providers.",
      "Runs against a mock provider today; AWS Go SDK integration planned once the core is solid.",
    ],
    metrics: [],
  },
  {
    id: "mygit",
    name: "mygit",
    category: "Systems / Go",
    hook: "Git, rebuilt from scratch in Go — to understand the object model from the inside out.",
    badge: "Building",
    badgeColor: "orange",
    tech: ["Go", "Git internals", "Content-addressable storage", "CLI"],
    live: null,
    github: "https://github.com/harshkas4na/mygit",
    image: null,
    video: null,
    featured: false, // surfaced in the cloud role order
    bullets: [
      "Reimplements Git's core object model — blobs, trees, and commits in a content-addressable store keyed by hash.",
      "Plumbing commands built from first principles to internalize how Git actually stores and tracks history.",
      "The basis for my breakdown video on how Git really works under the hood.",
    ],
    metrics: [],
  },
];

// FEATURED is computed once — order in PROJECTS is the default order.
export const FEATURED = PROJECTS.filter((p) => p.featured);

// ─── presets ─────────────────────────────────────────────────────────────────
// Use ?preset=ai (or defi/fullstack/backend) to reorder featured projects when
// applying to a specific role. Unknown id → falls back to default order.
export const PRESETS: Record<string, string[]> = {
  defi:      ["mev-tax-hook", "reactor", "leverage-loop", "rc-agents", "monarc", "hashtro", "metrodiaries"],
  ai:        ["hashtro", "rc-agents", "reactor", "focuclone", "metrodiaries"],
  fullstack: ["metrodiaries", "reactor", "hashtro", "focuclone", "rc-agents"],
  backend:   ["reactor", "rc-agents", "hashtro", "metrodiaries", "monarc"],
};

export function applyPreset(preset?: string | null): Project[] {
  if (!preset || !PRESETS[preset]) return FEATURED;
  return orderProjects(PRESETS[preset]);
}

// Order PROJECTS by an explicit list of ids (unknown ids dropped).
export function orderProjects(ids: string[]): Project[] {
  const map = new Map(PROJECTS.map((p) => [p.id, p]));
  return ids.map((id) => map.get(id)).filter((p): p is Project => Boolean(p));
}

// ─── roles ───────────────────────────────────────────────────────────────────
// The portfolio speaks to two audiences. `?role=web3` (default) keeps the proven
// DeFi framing; `?role=cloud` reframes the same person as a backend/full-stack
// engineer going deep on Go + cloud infra. A small in-hero toggle switches it,
// and each role serves its own resume. web3 copy intentionally matches the
// pre-role default so nothing changes for the default visitor.
export type RoleId = "web3" | "cloud";
export const DEFAULT_ROLE: RoleId = "web3";

export type RoleConfig = {
  id: RoleId;
  toggleLabel: string;
  heroRole: string;            // briefcase line under the name
  heroStatusPill: string;      // the "now / recently" pill
  heroValueProp: { lead: string; sub: string };
  heroSubtext: string;
  aboutLead: string;           // first About paragraph
  lookingForRoles: string[];
  footerBlurb: string;
  resumeHref: string;
  projectOrder: string[];      // PROJECTS ids, in display order
  pillarOrder: string[];       // SKILL_PILLARS titles, in display order
};

export const ROLES: Record<RoleId, RoleConfig> = {
  web3: {
    id: "web3",
    toggleLabel: "Web3 / DeFi",
    heroRole: "Full-Stack & Smart Contract Engineer",
    heroStatusPill: "Recently shipped: ReacDEFI · Reactive Network",
    heroValueProp: {
      lead: "I ship DeFi products end-to-end — ideation to production.",
      sub: "Taste over tooling.",
    },
    heroSubtext:
      "Built DeFi infrastructure at Reactive Network. Final-year B.Tech at IIIT Nagpur.",
    aboutLead:
      "I'm a Full-Stack & Smart Contract Engineer. At Reactive Network I shipped production DeFi — Reactive Smart Contracts, cross-chain architecture, and tooling that makes blockchain usable by non-technical people. I'm now building independently while finishing my B.Tech (ECE) at IIIT Nagpur (CGPA 8.37).",
    lookingForRoles: ["Smart Contract / Solidity Engineer", "Full-Stack Web3", "DeFi Protocol Engineer"],
    footerBlurb:
      "Open to Smart Contract, full-stack Web3, and DeFi protocol roles. If you need someone who can own the full stack — ideation to production — reach out.",
    resumeHref: "/resume/HARSH_Resume.pdf",
    projectOrder: ["reactor", "hashtro", "rc-agents", "leverage-loop", "metrodiaries", "focuclone"],
    pillarOrder: ["Smart Contracts", "Full-Stack Product", "AI Integration"],
  },
  cloud: {
    id: "cloud",
    toggleLabel: "Backend / Cloud",
    heroRole: "Full-Stack & Backend Engineer",
    heroStatusPill: "Now building: light-tf — a Terraform engine in Go",
    heroValueProp: {
      lead: "Full-stack engineer who ships end-to-end — now going deep on Go and cloud infrastructure.",
      sub: "I learn hard systems by rebuilding them.",
    },
    heroSubtext:
      "Backend & full-stack engineer expanding into Go and cloud infra. Previously shipped production DeFi at Reactive Network. Final-year B.Tech at IIIT Nagpur.",
    aboutLead:
      "I'm a full-stack & backend engineer going deep on Go and cloud infrastructure. I learn systems by rebuilding them from scratch — a Terraform-style IaC engine (light-tf), Git, and containerized Go services — then teach what I learn. Before this I shipped production DeFi at Reactive Network as a DApp developer, Forward Deployed Engineer, and video creator.",
    lookingForRoles: ["Backend Engineer", "Full-Stack Engineer", "Platform / Infra Engineer"],
    footerBlurb:
      "Open to backend, full-stack, and platform/infra roles. I learn hard systems by building them — and I ship. If that's your kind of engineer, reach out.",
    resumeHref: "/resume/HARSH_Resume_Backend.pdf",
    projectOrder: ["light-tf", "go-server", "mygit", "metrodiaries", "hashtro", "reactor", "rc-agents"],
    pillarOrder: ["Backend & Cloud Infra", "Full-Stack Product", "Smart Contracts"],
  },
};

export function resolveRole(role?: string | null): RoleConfig {
  return (role && ROLES[role as RoleId]) || ROLES[DEFAULT_ROLE];
}

// ─── more projects ────────────────────────────────────────────────────────────
export type More = { slug: string; name: string; desc: string; link: string; tag: string };
export const MORE: More[] = [
  { slug: "rc-debugger",          name: "rc-debugger",         desc: "TUI debugger & monitor for Reactive Network cross-chain flows — 17 health diagnostics", link: "https://github.com/harshkas4na/rc-debugger",          tag: "DevTools" },
  { slug: "walrus-sdk",           name: "Walrus-SDK",          desc: "TypeScript SDK for Walrus decentralized storage (Sui). Published on npm.",              link: "https://walrus-sdk.vercel.app",                        tag: "SDK"      },
  { slug: "provenance",           name: "Provenance",          desc: "On-chain reputation scoring for Citrea (first ZK-Rollup on Bitcoin)",                    link: "https://provenance-jade.vercel.app",                   tag: "DeFi"     },
  { slug: "reactiveflow-lender",  name: "ReactiveFlow-Lender", desc: "Cross-chain lending — deposit ETH on Sepolia, receive MATIC via Reactive Network",      link: "https://reactive-flow-lender.vercel.app",              tag: "DeFi"     },
  { slug: "protocol-pal",         name: "Protocol-Pal",        desc: "AI Web3 assistant that executes blockchain transactions via natural language + MCP",    link: "https://github.com/harshkas4na/Protocol-Pal",          tag: "AI"       },
  { slug: "swartz",               name: "SWARTZ",              desc: "Decentralized social media with TensorFlow content moderation + reactive governance",   link: "https://github.com/harshkas4na/SWARTZ",                tag: "Web3"     },
  { slug: "fiducia",              name: "Fiducia",             desc: "Multi-party wallet + crypto insurance (loan protection, threshold coverage)",           link: "https://fiducia-docs.vercel.app",                      tag: "DeFi"     },
  { slug: "mercado",              name: "Mercado",             desc: "NFT marketplace with constant-product dynamic pricing + MERCAT token economics",        link: "https://github.com/harshkas4na/Mercado",               tag: "NFT"      },
  { slug: "cryptotree",           name: "CryptoTree",          desc: "Interactive mind-map of the blockchain ecosystem — 12 pillars, navigable",              link: "https://crytpo-tree.vercel.app",                       tag: "Web3"     },
  { slug: "reactive-network-dev", name: "reactive-network-dev",desc: "Claude Code skill — teaches Claude to design Reactive Network systems",                 link: "https://github.com/harshkas4na/reactive-network-dev", tag: "DevTools" },
  { slug: "midnight-health-factor-proof", name: "Midnight Health-Factor Proof", desc: "ZK circuit in Compact proving a lending position's health factor without disclosing collateral/debt — only a boolean is on-chain", link: "https://github.com/harshkas4na/midnight-health-factor-proof", tag: "ZK" },
];

// ─── smart contracts written ─────────────────────────────────────────────────
// The Solidity range that project cards hide: individual contract systems,
// grouped by what they do rather than by which project they shipped inside.
// `proof` links the strongest public artifact; `star` marks work that landed in
// someone else's canonical repo (a stronger signal than a personal repo).
export type ContractItem = {
  name: string;
  desc: string;
  proof?: { label: string; url: string };
  star?: boolean;
};
export type ContractGroup = { group: string; blurb: string; items: ContractItem[] };

export const CONTRACTS: ContractGroup[] = [
  {
    group: "Tokens & Markets",
    blurb: "Where the Solidity started — token standards and pricing curves.",
    items: [
      {
        name: "ERC-20 + ERC-1155 with demand-based pricing",
        desc: "The MERCAT token economy and NFT editions whose price auto-adjusts to market demand on a constant-product curve — my first real contracts.",
        proof: { label: "Mercado", url: "https://github.com/harshkas4na/Mercado" },
      },
    ],
  },
  {
    group: "Autonomous Automation",
    blurb: "Event-driven contracts that act on their own — no bots, no keepers, no off-chain oracle.",
    items: [
      {
        name: "Decentralized autonomous governance",
        desc: "Proposal and execution flow that settles itself on-chain. Won a $400 Reactive Network bounty.",
        proof: { label: "Dec_Autnomous_Governance", url: "https://github.com/harshkas4na/Dec_Autnomous_Governance" },
      },
      {
        name: "Automatic insurance payout",
        desc: "Claims that pay out on a trigger condition instead of an adjuster. Built for the same bounty round — this one didn't win.",
        proof: { label: "Fiducia", url: "https://github.com/harshkas4na/Auto_Insurance_Payouts" },
      },
      {
        name: "Multi-chain stop-loss & limit orders",
        desc: "Price-triggered order execution across chains, driven by Reactive Smart Contracts watching Uniswap.",
        proof: { label: "Multi-Chain-Stop-Order", url: "https://github.com/harshkas4na/Multi-Chain-Stop-Order" },
      },
      {
        name: "Aave liquidation protection",
        desc: "Monitors health factors 24/7 and unwinds or tops up a position before liquidation hits. The flagship automation in ReacDEFI.",
        proof: { label: "ReacDEFI", url: "https://reacdefi.app" },
      },
      {
        name: "Contract deployer",
        desc: "Deployment contract so non-technical users could ship their own automation instances without touching a terminal.",
      },
    ],
  },
  {
    group: "DeFi Strategy",
    blurb: "Capital-efficiency strategies encoded as contracts.",
    items: [
      {
        name: "leverage-loop",
        desc: "Supply, borrow, swap, re-supply — looping across Aave and Uniswap until a target health factor is hit, with oracle-driven slippage protection. Written for Reactive Network and merged into their official demos repo.",
        proof: { label: "Reactive-Network/demos", url: "https://github.com/Reactive-Network/reactive-smart-contract-demos/tree/main/src/demos/leverage-loop" },
        star: true,
      },
      {
        name: "Uniswap V3 volatility range manager",
        desc: "Rebalances a concentrated-liquidity position as volatility moves the useful range. Took 2nd at the Kwala Hacker House.",
        proof: { label: "kwala-range-manager", url: "https://github.com/harshkas4na/kwala-range-manager" },
      },
      {
        name: "Uniswap V3 fee collector",
        desc: "Automated fee harvesting for LP positions, so yield compounds without manual claims.",
      },
    ],
  },
  {
    group: "Cross-Chain",
    blurb: "Contracts whose whole point is that they span networks.",
    items: [
      {
        name: "NFTManager — cross-chain royalties",
        desc: "Buy and sell ERC-721s on any chain, settled through Reactive Network. The real goal: creators keep earning royalties on every future resale, instead of depending on a marketplace like OpenSea choosing to honour them.",
        proof: { label: "MONARC", url: "https://github.com/harshkas4na/MONARC" },
      },
      {
        name: "Cross-chain lending",
        desc: "Deposit ETH on one chain, receive the loan on another — collateral release triggered by repayment, with no bridge operator in between.",
        proof: { label: "ReactiveFlow-Lender", url: "https://github.com/harshkas4na/ReactiveFlow-Lender" },
      },
    ],
  },
  {
    group: "Adversarial / Research",
    blurb: "Contracts written to be caught — the attacker half of a detection problem.",
    items: [
      {
        name: "Money-laundering simulation suite",
        desc: "Mock laundering flows, P2P exchange contracts and coin-mixing techniques, built deliberately so our own backend algorithm had something real to detect. Smart India Hackathon finalist.",
        proof: { label: "CoinMixer_Contract", url: "https://github.com/harshkas4na/CoinMixer_Contract" },
      },
    ],
  },
];

// ─── project detail pages (for /projects/[slug]) ─────────────────────────────
export type ProjectDetail = {
  slug: string;
  name: string;
  tagline: string;
  icon: string;
  accent: "amber" | "blue" | "purple" | "green" | "rose";
  problem: string;
  mechanism: string;
  outcome: string;
  tech: string[];
  flow?: { step: string; detail: string }[];
  howToUse:
    | { kind: "dev"; lang?: string; steps: string[]; note?: string }
    | { kind: "user"; steps: string[]; note?: string };
  links: { live?: string; github?: string };
};

export const PROJECT_DETAILS: Record<string, ProjectDetail> = {
  "rc-debugger": {
    slug: "rc-debugger",
    name: "rc-debugger",
    tagline: "Terminal debugger & live monitor for Reactive Network cross-chain flows.",
    icon: "⌁",
    accent: "amber",
    problem: "Debugging Reactive Smart Contracts is fragmented across multiple block explorers and origin/destination chains.",
    mechanism: "Unifies the full lifecycle — origin event → RC react() → callback → destination tx — in one terminal view with revert decoding.",
    outcome: "17 automated health diagnostics. One command tells you exactly which stage of an RC flow broke and why.",
    tech: ["Node.js 18+", "TypeScript", "Viem", "Blessed (TUI)", "Reactive RPC", "Etherscan API"],
    flow: [
      { step: "Origin event",       detail: "Listens on the source chain for the trigger event." },
      { step: "RC react()",         detail: "Decodes the Reactive Smart Contract execution + revert reasons." },
      { step: "Callback",           detail: "Verifies the callback fired with the right payload." },
      { step: "Destination tx",     detail: "Confirms execution on the target chain or surfaces failure." },
    ],
    howToUse: {
      kind: "dev",
      lang: "bash",
      steps: [
        "git clone https://github.com/harshkas4na/rc-debugger.git",
        "cd rc-debugger && npm install && npm link",
        "rc-debug init --rc 0xYourReactiveContract",
        "rc-debug diagnose   # one-shot health check",
        "rc-debug watch      # live cross-chain monitor",
      ],
    },
    links: {
      github: "https://github.com/harshkas4na/rc-debugger",
    },
  },

  "walrus-sdk": {
    slug: "walrus-sdk",
    name: "Walrus-SDK",
    tagline: "Type-safe TypeScript SDK for Walrus decentralized storage on Sui.",
    icon: "🐋",
    accent: "blue",
    problem: "Walrus exposes raw HTTP Publisher/Aggregator endpoints — boilerplate, weak types, awkward error handling.",
    mechanism: "A thin, type-safe wrapper over the Walrus HTTP API: upload, retrieve, and verify blobs with proper TS types.",
    outcome: "Drop-in storage for AI datasets, NFT media, and encrypted user content — published on npm as `walrus-sdk`.",
    tech: ["TypeScript", "Walrus HTTP API", "Sui", "npm"],
    flow: [
      { step: "Install",  detail: "Add walrus-sdk to any TS / Node project." },
      { step: "Upload",   detail: "Pass a Buffer/file → returns a Walrus blob ID." },
      { step: "Retrieve", detail: "Query the aggregator by blob ID to get bytes back." },
    ],
    howToUse: {
      kind: "dev",
      lang: "bash",
      steps: [
        "npm install walrus-sdk",
        "// in your code:",
        "import { WalrusClient } from 'walrus-sdk';",
        "const client = new WalrusClient({ publisher, aggregator });",
        "const { blobId } = await client.upload(fileBuffer);",
        "const bytes = await client.retrieve(blobId);",
      ],
    },
    links: {
      live:   "https://walrus-sdk.vercel.app",
    },
  },

  "provenance": {
    slug: "provenance",
    name: "Provenance",
    tagline: "On-chain reputation scoring on Citrea — the first ZK-Rollup on Bitcoin.",
    icon: "◈",
    accent: "purple",
    problem: "DeFi has identity verification but no behavioral trust signal — there's no answer to 'is this a good counterparty?'",
    mechanism: "Tracks on-chain activity, scores it, and mints the result as a Soulbound Token (SBT) — a non-transferable reputation NFT.",
    outcome: "A DeFi-native credit score on Citrea. Lenders, DAOs, and protocols can read trust without revealing identity.",
    tech: ["Solidity", "Foundry", "Soulbound Tokens", "Citrea Testnet", "Next.js", "Express", "Ethers.js"],
    flow: [
      { step: "User actions",     detail: "Loans, repayments, governance votes, on-chain interactions." },
      { step: "Backend relay",    detail: "Indexes events and computes score deltas." },
      { step: "SBT contract",     detail: "Updates the user's non-transferable reputation NFT on Citrea." },
      { step: "Score readable",   detail: "Any contract can query the SBT for trust-aware logic." },
    ],
    howToUse: {
      kind: "user",
      steps: [
        "Open the live demo and connect a wallet on Citrea Testnet.",
        "Trigger a few sample on-chain actions (provided in the UI).",
        "Watch your Soulbound reputation score update in real time.",
        "Inspect the SBT in your wallet — it's non-transferable by design.",
      ],
    },
    links: {
      live:   "https://provenance-jade.vercel.app",
      github: "https://github.com/harshkas4na/Provenance",
    },
  },

  "reactiveflow-lender": {
    slug: "reactiveflow-lender",
    name: "ReactiveFlow-Lender",
    tagline: "Cross-chain lending: ETH collateral on Sepolia → MATIC loan on Kopli, no centralized bridge.",
    icon: "⇄",
    accent: "green",
    problem: "Cross-chain lending typically routes through centralized bridges and custodians.",
    mechanism: "Reactive Smart Contracts watch the deposit on Sepolia and autonomously issue the loan on Kopli — pure on-chain message passing.",
    outcome: "Deposit ETH on one chain, receive MATIC on another, repay to release collateral. Zero off-chain operators.",
    tech: ["Solidity", "Reactive Smart Contracts", "Sepolia", "Kopli", "Chainlink Oracle", "MetaMask"],
    flow: [
      { step: "Deposit ETH",        detail: "Lock collateral via depositCollateral() on Sepolia." },
      { step: "RSC observes",       detail: "A Reactive Smart Contract sees the deposit event." },
      { step: "MATIC issued",       detail: "Loan is automatically minted on Kopli to the same address." },
      { step: "Repay & unlock",     detail: "repayLoan() on Kopli triggers collateral release on Sepolia." },
    ],
    howToUse: {
      kind: "user",
      steps: [
        "Open the live demo and connect MetaMask on Sepolia.",
        "Call depositCollateral() with an ETH amount — the UI handles the tx.",
        "Switch your wallet to Kopli; the MATIC loan should already be there.",
        "When ready, call repayLoan() on Kopli to release your ETH back on Sepolia.",
      ],
    },
    links: {
      live:   "https://reactive-flow-lender.vercel.app",
      github: "https://github.com/harshkas4na/ReactiveFlow-Lender",
    },
  },

  "protocol-pal": {
    slug: "protocol-pal",
    name: "Protocol-Pal",
    tagline: "AI Web3 assistant that executes on-chain transactions from natural language.",
    icon: "✦",
    accent: "purple",
    problem: "DEX UIs are dense — picking pairs, slippage, approvals, gas — every swap is a multi-step ordeal.",
    mechanism: "An LLM agent (Gemini 2.5 Flash) parses your intent, plans the calls via MCP tools, and executes through Thirdweb / Ethers.",
    outcome: "Type 'swap 0.01 ETH for USDC' — it routes via Uniswap V2 on Sepolia, handles approvals, and confirms back to you.",
    tech: ["Next.js 16", "Gemini 2.5 Flash", "MCP", "Cloudflare Workers", "Vercel AI SDK", "Thirdweb", "Ethers.js", "Uniswap V2"],
    flow: [
      { step: "Natural language",  detail: "User types an intent in plain English." },
      { step: "Intent parser",     detail: "Gemini extracts action, asset, amount, and routes the plan." },
      { step: "MCP agent",         detail: "Tools approve tokens, build calldata, simulate the tx." },
      { step: "On-chain execute",  detail: "Wallet signs once; the swap lands on Sepolia." },
    ],
    howToUse: {
      kind: "user",
      steps: [
        "Open the demo and connect a wallet funded on Sepolia.",
        "Type a command like: \"swap 0.01 ETH for USDC\".",
        "Approve any required token allowance when the agent prompts.",
        "Sign the swap — the agent confirms execution and shows the tx hash.",
      ],
    },
    links: {
      github: "https://github.com/harshkas4na/Protocol-Pal",
    },
  },

  "swartz": {
    slug: "swartz",
    name: "SWARTZ",
    tagline: "Decentralized social media with on-chain governance and ML content moderation.",
    icon: "❖",
    accent: "rose",
    problem: "Centralized platforms own moderation, ranking, and identity. Users don't.",
    mechanism: "Posts live on IPFS, identity is wallet-based, moderation runs on a TensorFlow LSTM, and rules are voted via reactive governance contracts.",
    outcome: "A social platform where the community sets the rules — and an RSC enforces them across the network without a central admin.",
    tech: ["Solidity", "Reactive Smart Contracts", "IPFS / Pinata", "TensorFlow", "Next.js", "Sepolia"],
    flow: [
      { step: "Post to IPFS",      detail: "Content is pinned via Pinata; only the CID hits the chain." },
      { step: "ML moderation",     detail: "An LSTM scores text for harmful content client-side." },
      { step: "Governance vote",   detail: "Token holders vote on policy changes." },
      { step: "RSC enforces",      detail: "A Reactive Smart Contract applies the new policy automatically." },
    ],
    howToUse: {
      kind: "user",
      steps: [
        "Connect a wallet on Sepolia.",
        "Create a post — it's pinned to IPFS, the CID is stored on-chain.",
        "Vote on a policy proposal with your governance tokens.",
        "Watch the Reactive contract auto-apply the rule once the vote passes.",
      ],
    },
    links: {
      github: "https://github.com/harshkas4na/SWARTZ",
    },
  },

  "fiducia": {
    slug: "fiducia",
    name: "Fiducia",
    tagline: "Multi-party group wallets + crypto insurance with proportional rewards.",
    icon: "◊",
    accent: "blue",
    problem: "Solo crypto positions are fragile. Groups want shared treasuries, but proportional voting and risk-sharing are hard to encode.",
    mechanism: "Group wallets pool capital with on-chain proportional voting. Bolt-on insurance covers loan defaults, price drops, and threshold breaches.",
    outcome: "Pool resources, share risk, and split rewards proportionally — all enforced by smart contracts, not trust.",
    tech: ["Solidity", "Multi-sig patterns", "Insurance primitives", "Next.js", "Ethereum"],
    flow: [
      { step: "Create / join group",  detail: "Members deposit; share is proportional to contribution." },
      { step: "Vote on actions",      detail: "Spending, allocation, and policy require quorum." },
      { step: "Buy coverage",         detail: "Opt the group into insurance against specific risks." },
      { step: "Claim & split",        detail: "Payouts and rewards distribute proportionally." },
    ],
    howToUse: {
      kind: "user",
      steps: [
        "Open the live site and connect a wallet.",
        "Create a group wallet or join one with an invite.",
        "Deposit your share — voting power scales with contribution.",
        "Opt into an insurance pool and propose group actions for vote.",
      ],
    },
    links: {
      live:   "https://fiducia-docs.vercel.app",
      github: "https://github.com/harshkas4na/Fiducia",
    },
  },

  "mercado": {
    slug: "mercado",
    name: "Mercado",
    tagline: "NFT marketplace with constant-product dynamic pricing and the MERCAT token economy.",
    icon: "✺",
    accent: "amber",
    problem: "NFT pricing is static, illiquid, and fragmented across geographies and marketplaces.",
    mechanism: "Constant-product dynamic pricing (AMM-style) on every listing, plus the MERCAT token for fees, rewards, and governance.",
    outcome: "Listings re-price as supply/demand shifts. Creators earn MERCAT on activity, not just primary sale.",
    tech: ["Solidity", "Reactive Smart Contracts", "ERC1155", "ERC20 (MERCAT)", "OpenZeppelin", "Foundry", "React", "Spline 3D"],
    flow: [
      { step: "Mint / list",       detail: "Creators list ERC-1155 NFTs with a starting curve." },
      { step: "Curve prices",      detail: "Constant-product math adjusts price per buy/sell." },
      { step: "MERCAT rewards",    detail: "Activity (mints, trades) emits MERCAT to participants." },
      { step: "Governance",        detail: "MERCAT holders vote on curves, fees, and listings." },
    ],
    howToUse: {
      kind: "user",
      steps: [
        "Open the marketplace and connect a wallet.",
        "Mint or list an NFT — set the starting bonding curve.",
        "Buy or sell to see prices update along the constant-product curve.",
        "Hold MERCAT to earn fees and vote on marketplace policy.",
      ],
    },
    links: {
      github: "https://github.com/harshkas4na/Mercado",
    },
  },

  "cryptotree": {
    slug: "cryptotree",
    name: "CryptoTree",
    tagline: "Interactive mind-map of the blockchain ecosystem — 12 pillars, fully navigable.",
    icon: "❋",
    accent: "green",
    problem: "Crypto education is fragmented. Learners jump between L2s, MEV, oracles, governance — without seeing how it all connects.",
    mechanism: "A 12-pillar mind-map (Cryptography, DeFi, MEV, L2s, Governance, …) where every node is explorable and progress is tracked.",
    outcome: "Pick any pillar, drill into sub-topics, mark concepts as learned. A structured map of Web3, not a flat reading list.",
    tech: ["React", "Interactive graph UI", "Keyboard navigation", "Progress tracking"],
    flow: [
      { step: "Pick a pillar",     detail: "Choose any of the 12 top-level domains." },
      { step: "Drill in",          detail: "Each pillar opens a sub-graph of concepts." },
      { step: "Mark learned",      detail: "Track 'X / Y learned' per branch as you go." },
      { step: "Cross-link",        detail: "See how MEV connects to L2s, oracles to AMMs, etc." },
    ],
    howToUse: {
      kind: "user",
      steps: [
        "Open the live site — no signup, no wallet.",
        "Click any of the 12 pillar cards on the home view.",
        "Use arrow keys / Enter to navigate, Space to mark a concept learned.",
        "Use the search to jump to any topic by name.",
      ],
    },
    links: {
      live:   "https://crytpo-tree.vercel.app/",
      github: "https://github.com/harshkas4na/CrytpoTree",
    },
  },

  "reactive-network-dev": {
    slug: "reactive-network-dev",
    name: "reactive-network-dev",
    tagline: "A Claude Code skill that teaches Claude to design Reactive Network systems.",
    icon: "◐",
    accent: "amber",
    problem: "Reactive Smart Contracts have a steep learning curve — RC/CC two-contract architecture, cron topic hashes, gas quirks, deployment order.",
    mechanism: "A Claude Code skill that loads canonical RC/CC patterns, 12 real-world gotchas, pre-computed cron hashes, and example protocols on demand.",
    outcome: "Install once. Then ask Claude to scaffold a Reactive Network system — it picks correct patterns, avoids known gotchas, deploys cleanly.",
    tech: ["Claude Code", "Solidity", "Foundry (forge / cast)", "Reactive Mainnet", "Lasna Testnet", "Reactscan"],
    flow: [
      { step: "Install skill",     detail: "Symlink it into ~/.claude/skills/." },
      { step: "Start Claude",      detail: "Skill auto-loads when you mention Reactive Network." },
      { step: "Describe goal",     detail: "Ask for a cross-chain system in plain English." },
      { step: "Get RC + CC",       detail: "Claude scaffolds both contracts with deployment commands." },
    ],
    howToUse: {
      kind: "dev",
      lang: "bash",
      note: "Five commands. After this, any new Claude Code session can design Reactive Network systems for you.",
      steps: [
        "git clone https://github.com/harshkas4na/reactive-network-dev.git",
        "cd reactive-network-dev",
        "mkdir -p ~/.claude/skills",
        "ln -s \"$(pwd)/skills/reactive-network-dev\" ~/.claude/skills/reactive-network-dev",
        "claude   # start a session and type / to verify the skill loaded",
      ],
    },
    links: {
      github: "https://github.com/harshkas4na/reactive-network-dev",
    },
  },
};

// ─── timeline ─────────────────────────────────────────────────────────────────
export const TIMELINE = [
  {
    title: "Forward Deployed Engineer",
    org: "A US B2B SaaS startup (customer intelligence)",
    date: "Aug 2026 — present",
    active: true,
    desc: "Agents and integrations built inside enterprise customers' own tools, and backend code in a large Go and TypeScript product. Open to one disclosed part-time engagement alongside it: see /fractional.",
  },
  {
    title: "Building independently — Go, cloud infra & systems",
    org: "Self-directed",
    date: "Jun 2026 — Aug 2026",
    active: false,
    desc: "Going deep on Go and cloud by rebuilding hard systems from scratch — a Terraform engine (light-tf), Git, and containerized Go services — and teaching what I learn through videos and technical threads.",
  },
  {
    title: "DApp & Solidity Developer · FDE · Video Creator",
    org: "Reactive Network",
    date: "Apr 2025 — May 2026",
    active: false,
    desc: "Shipped ReacDEFI — the first production DApp on Reactive Network — built autonomous Reactive Smart Contracts, served as a Forward Deployed Engineer, and created developer-facing video content.",
  },
  {
    title: "$9K Grant + Press Coverage",
    org: "Reactive Network",
    date: "Mar 2025",
    active: false,
    desc: "REACTOR featured on Chainwire, CryptoSlate, Blockchain Magazine, and BlockTelegraph.",
  },
  {
    title: "2nd Place — Kwala Hacker House",
    org: "Hackathon",
    date: "Nov 2025",
    active: false,
    desc: "A Uniswap V3 range manager that rebalances concentrated liquidity against market volatility.",
  },
  {
    title: "Winner — Walrus track, ETHIndia (Bengaluru)",
    org: "Hackathon",
    date: "Dec 2024",
    active: false,
    desc: "Built and shipped Walrus-SDK, a TypeScript SDK for Walrus decentralized storage on Sui — later published to npm. India's largest Ethereum hackathon: 750+ hackers, 275 projects.",
  },
  {
    title: "1st + 2nd Place — International Reactive Hackathon",
    org: "Hackathon",
    date: "Nov 2024",
    active: false,
    desc: "Two separate cross-chain protocol submissions placed simultaneously — MONARC and REACTOR — at $2,000 each. The result that led to the grant and the job.",
  },
  {
    title: "$1,000 — US Blockchain Bounty Program",
    org: "Bounties",
    date: "2024",
    active: false,
    desc: "$400 + $600 from two separate blockchain protocol bounties — the first was an autonomous governance protocol on Reactive Network.",
  },
  {
    title: "First hackathon — the run begins",
    org: "PCCOE, Pune",
    date: "Feb 2024",
    active: false,
    desc: "Built Subasta, a Web2 auction platform, and won nothing. Seven wins followed across the next two years once the pivot to Web3 landed.",
  },
  {
    title: "B.Tech ECE — CGPA 8.37",
    org: "IIIT Nagpur",
    date: "2022 — 2026",
    active: false,
    desc: "Electronics and Communication Engineering with focus on distributed systems.",
  },
];

// ─── skills ───────────────────────────────────────────────────────────────────
// Three primary pillars + a quiet "also fluent in" line. The goal is hierarchy:
// main work reads as main, supporting tools read as supporting.
export const SKILL_PILLARS: { title: string; line: string; tools: string[] }[] = [
  {
    title: "Smart Contracts",
    line:  "Production deployments on EVM mainnets and Solana. Reactive Smart Contracts as a daily driver.",
    tools: ["Solidity", "Reactive SCs", "Rust + Anchor", "Foundry", "Hardhat", "wagmi/viem"],
  },
  {
    title: "Full-Stack Product",
    line:  "Contract, API, and UI in the same week. Realtime, auth, and KYC where the product needs them.",
    tools: ["Next.js", "TypeScript", "FastAPI", "Node.js", "Supabase + Postgres", "Convex"],
  },
  {
    title: "AI Integration",
    line:  "Natural language → on-chain action. Agent loops, MCP servers, x402 micropayments.",
    tools: ["Gemini", "Claude / Claude Code", "MCP", "x402", "TensorFlow"],
  },
  {
    title: "Backend & Cloud Infra",
    line:  "Going deep on Go + cloud by rebuilding systems from scratch — IaC internals, containerized services, Postgres.",
    tools: ["Go", "Docker", "AWS", "PostgreSQL", "Node.js / FastAPI", "Linux"],
  },
];

// Quiet supporting layer — kept short on purpose.
export const SKILL_SUPPORT: string[] = [
  "Electron", "WebSocket", "Privy", "Tailwind",
  "Framer Motion", "ffmpeg", "Vercel", "Sui", "Citrea", "Base",
];

// Flat list kept for any consumer that just wants tags. Deduplicated.
export const SKILLS: string[] = Array.from(
  new Set([
    ...SKILL_PILLARS.flatMap((p) => p.tools),
    ...SKILL_SUPPORT,
  ])
);

// ─── testimonials ─────────────────────────────────────────────────────────────
// Add real quotes here once collected. Section auto-hides if empty.
export const TESTIMONIALS: { quote: string; author: string; role: string }[] = [
  // {
  //   quote: "Harsh ships production-quality DeFi infra at a pace I rarely see at any level.",
  //   author: "TODO",
  //   role:   "Manager, Reactive Network",
  // },
];

// ─── X / Twitter analytics (manually updated) ────────────────────────────────
// Snapshot — refresh from x.com/0xkasana/analytics periodically.
export const X_STATS = {
  handle: "0xkasana",
  url: "https://x.com/0xkasana",
  followers: "980",          // e.g. "1.2K"
  impressions30d: "184.7K",     // e.g. "85K"
  topPost: {
    text: "I tried an unorthodox approach to learn Go — read the Tour of Go, then went straight into building an architectural project (Git) with just that. Repeated it with Terraform. Now I watch tutorials at 4x speed just to check I haven't missed anything. Took a week.",
    url: "https://x.com/0xkasana/status/2064753621531754780?s=20",
    likes: "3.5K+",
  },
};

// ─── published articles (Medium + others) ────────────────────────────────────
export type Article = {
  title: string;
  platform: "Medium" | "Other";
  url: string;
  impressions?: string;  // e.g. "12K reads"
  date: string;          // free-form, e.g. "Mar 2025"
};
export const ARTICLES: Article[] = [
  // Stats + URLs refreshed from Medium analytics.
  { title: "One File First: A Builder’s Guide to Building Your Own Tracking System",
    platform: "Medium", url: "https://medium.com/@harshkasana05/one-file-first-a-builders-guide-to-building-your-own-tracking-system-eeecff947395",
    date: "Aug 18, 2026" },
  { title: "The Fraction Trick a Private Circuit Actually Needs",
    platform: "Medium", url: "https://medium.com/@harshkasana05/the-fraction-trick-a-private-circuit-actually-needs-ce6d6dcf8238",
    date: "Aug 17, 2026" },
  { title: "The Threshold Was Right. The Floor Was Missing.",
    platform: "Medium", url: "https://medium.com/@harshkasana05/the-threshold-was-right-the-floor-was-missing-434be4f6e3cd",
    date: "Aug 7, 2026" },
  { title: "The Book You Can Never Edit",
    platform: "Medium", url: "https://medium.com/@harshkasana05/the-book-you-can-never-edit-fcd18830ac94",
    date: "Aug 6, 2026" },
  { title: "They Wanted a Pull Request Before They Would Even Read My Application",
    platform: "Medium", url: "https://medium.com/@harshkasana05/they-wanted-a-pull-request-before-they-would-even-read-my-application-9129671ad9ad",
    date: "Aug 5, 2026" },
  { title: "I Thought My Applications Were the Problem. They Weren’t.",
    platform: "Medium", url: "https://medium.com/@harshkasana05/i-thought-my-applications-were-the-problem-they-werent-d0394a93f6d0",
    date: "Aug 4, 2026" },
  { title: "Who is Correct? The Intellectual vs. The “Normal” Mind",
    platform: "Medium", url: "https://medium.com/@harshkasana05",
    impressions: "3 reads", date: "Sep 17, 2025" },
  { title: "How to Treat AI Like a Teammate?",
    platform: "Medium", url: "https://medium.com/@harshkasana05/how-to-treat-ai-like-a-teammate-262ba6a628af",
    impressions: "12 reads", date: "Aug 28, 2025" },
  { title: "The Dark Forest: A Builder’s Guide to MEV Protection",
    platform: "Medium", url: "https://medium.com/@harshkasana05/the-dark-forest-a-builders-guide-to-mev-protection-2f422fba9a1d",
    impressions: "11 reads", date: "Jul 23, 2025" },
  { title: "The Librarians of Web3: A Builder’s Guide to The Graph",
    platform: "Medium", url: "https://medium.com/@harshkasana05/the-librarians-of-web3-a-builders-guide-to-the-graph-0c0a037d0988",
    impressions: "1 read", date: "Jul 19, 2025" },
  { title: "The Unbreakable Bridge: A Builder’s Guide to Oracles and Chainlink",
    platform: "Medium", url: "https://medium.com/@harshkasana05/the-unbreakable-bridge-a-builders-guide-to-oracles-and-chainlink-a88ca4139f57",
    impressions: "4 reads", date: "Jul 9, 2025" },
  { title: "The Great DeFi Navigator: A Builder’s Guide to DEX Aggregator Architecture",
    platform: "Medium", url: "https://medium.com/@harshkasana05/the-great-defi-navigator-a-builders-guide-to-dex-aggregator-architecture-8024d4f1e2f7",
    impressions: "70 reads", date: "Jul 5, 2025" },
  { title: "The DeFi Banks: An Architectural Showdown Between Aave and Compound",
    platform: "Medium", url: "https://medium.com/@harshkasana05/the-defi-banks-an-architectural-showdown-between-aave-and-compound-f4251f16114d",
    impressions: "15 reads", date: "Jun 25, 2025" },
  { title: "AMMs: The Math Trick That Killed Wall Street Middlemen",
    platform: "Medium", url: "https://medium.com/@harshkasana05/amms-the-math-trick-that-killed-wall-street-middlemen-c79d6aceb3d3",
    impressions: "5 reads", date: "Jun 21, 2025" },
  { title: "I Used to Hate DeFi Math. Then I Realized It’s a Story, Not Just Formulas.",
    platform: "Medium", url: "https://medium.com/@harshkasana05/i-used-to-hate-defi-math-then-i-realized-its-a-story-not-just-formulas-45a75dd96599",
    impressions: "8 reads", date: "Jun 15, 2025" },
  { title: "The DNA of Digital Assets: A Builder’s Guide to Token Standards",
    platform: "Medium", url: "https://medium.com/@harshkasana05/the-dna-of-digital-assets-a-builders-guide-to-token-standards-erc-20-erc-721-erc-1155-dabd60406328",
    impressions: "5 reads", date: "Jun 11, 2025" },
  { title: "The DeFi Engine Room: A Deep Dive into Liquidity, Yield, and the Hard Truths",
    platform: "Medium", url: "https://medium.com/@harshkasana05/the-defi-engine-room-a-deep-dive-into-liquidity-yield-and-the-hard-truths-1b9470b26b7e",
    impressions: "4 reads", date: "Jun 7, 2025" },
  { title: "Web3 Interaction — More Than Just Clicking Buttons",
    platform: "Medium", url: "https://medium.com/@harshkasana05/web3-interaction-more-than-just-clicking-buttons-its-a-whole-new-conversation-right-1a3535e888be",
    impressions: "9 reads", date: "Jun 5, 2025" },
  { title: "Ethereum & Smart Contracts: More Than Just Code, It’s a Mindset Shift",
    platform: "Medium", url: "https://medium.com/@harshkasana05/ethereum-smart-contracts-more-than-just-code-its-a-mindset-shift-right-6f2036600147",
    impressions: "16 reads", date: "Jun 1, 2025" },
];

// ─── special project highlights (right-rail summary) ─────────────────────────
// projectId references PROJECTS[].id so a rename anywhere keeps these in sync.
export type ProjectHighlight = { projectId: string; metric: string; label: string };
export const PROJECT_HIGHLIGHTS: ProjectHighlight[] = [
  { projectId: "reactor",      metric: "$9K",  label: "Reactive grant + 4 press features" },
  { projectId: "hashtro",      metric: "160",  label: "users in first 48 hours" },
  { projectId: "rc-agents",    metric: "x402", label: "first AI-agent ↔ DeFi micropayments" },
  { projectId: "metrodiaries", metric: "250+", label: "metro stations / 12 lines mapped" },
];

// ─── what I'm looking for ─────────────────────────────────────────────────────
export const LOOKING_FOR = {
  roles:     ["Solidity / Smart Contract Engineer", "Full-Stack Web3", "DeFi Protocol Engineer"],
  stage:     "Seed → Series B (early enough to own real surface area)",
  location:  "Remote, or relocating — anywhere in India unconditionally, and outside India wherever the role sponsors a visa",
  available: "Immediately — B.Tech, IIIT Nagpur, graduated May 2026",
  note:      "Open to founding-engineer roles where the team is okay with someone growing into the title.",
};

// ─── teaching / building in public ───────────────────────────────────────────
// Videos and standout technical threads. Surfaced in its own section.
// TODO: replace each `url` with the real X / YouTube link (currently → profile).
export type Teaching = {
  kind: "video" | "thread";
  title: string;
  blurb: string;
  url: string;
  meta: string; // e.g. "X · video", "X · thread"
};
export const TEACHING: Teaching[] = [
  {
    kind: "video",
    title: "How Git really works — built from scratch in Go",
    blurb: "The Git object model and architecture, explained from rebuilding it myself (see mygit).",
    url: "https://x.com/0xkasana/status/2066101839725260949",
    meta: "X · video",
  },
  {
    kind: "video",
    title: "JavaScript vs Go — a deep architectural comparison",
    blurb: "Runtime, concurrency, and execution models — how the two languages actually differ under the hood.",
    url: "https://x.com/0xkasana/status/2068583798141559104",
    meta: "X · video",
  },
  {
    kind: "video",
    title: "System Design is not a linear path",
    blurb: "How real systems get reasoned about — trade-offs, not a checklist. My first video.",
    url: "https://x.com/0xkasana/status/2069812941038420048",
    meta: "X · video",
  },
];
