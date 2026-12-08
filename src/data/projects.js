export const PROJECTS = [
  {
    id: "nab-agents",
    name: "NAB agent network",
    icon: "/agents-icon.svg",
    preview: "/agents-preview.png",
    tagline:
      "Six Claude agents review every product in my Amazon business and recommend what to do. Code checks every plan, and I make every call. 33 decisions logged.",
    tags: ["Node.js", "Anthropic SDK", "Multi-agent", "Human-in-the-loop"],
    url: "/coreauto/agents/?from=home",
    linkLabel: "View project",
  },
  {
    id: "self-improving",
    name: "Self-improving AI manager",
    icon: "/self-improving-icon.svg",
    preview: "/self-improving-preview.png",
    tagline:
      "An AI manager runs a simulated copy of my store while a coach agent rewrites its instructions. A change only stays if it wins on stores it has never seen. Score up 26%.",
    tags: ["Node.js", "Claude Haiku · Opus", "Simulation", "Held-out evals"],
    url: "/coreauto/self-improving/?from=home",
    linkLabel: "View project",
  },
  {
    id: "shot-machine",
    name: "Shot machine",
    icon: "/shot-machine-icon.svg",
    preview: "/shot-machine-preview.png",
    badge: "Live experiment",
    tagline:
      "Agents find real demand online, score business ideas, and test the best ones with real customers before anything gets built. 3 ideas in testing, $0 on ads.",
    tags: ["Node.js", "Claude Opus · Sonnet · Haiku", "Web search", "Gmail"],
    url: "/coreauto/shot-machine/managers/?from=home",
    linkLabel: "View project",
  },
  {
    id: "nab-amp",
    name: "NAB Amp",
    icon: "/nab-amp-mark.png",
    preview: "/nab-amp-preview.png",
    tagline:
      "Live sourcing decisions, direct from the Amazon SP-API. In daily production use.",
    tags: ["JavaScript", "Node.js", "Amazon SP-API", "PWA"],
    // same-origin route — change to a full https:// URL if hosted elsewhere
    url: "/projects/nab-amp/",
    github: "https://github.com/Natey17/nab-amp-overview",
  },
  {
    id: "tracewell",
    name: "Tracewell",
    icon: "/tracewell-icon.png",
    preview: "/tracewell-preview.png",
    tagline:
      "One stuck record can stall a pipeline without erroring. Tracewell catches it, traces the cause, and writes up what it found. 160 tests in CI, plus a 30-scenario accuracy eval.",
    tags: [
      "TypeScript",
      "Express",
      "Prisma · Postgres",
      "React",
      "Claude tool-use",
      "Docker Compose",
    ],
    url: "/projects/tracewell/",
    github: "https://github.com/Natey17/Tracewell",
  },
  {
    id: "edgeine",
    name: "Edgeine",
    icon: "/edgeine-logo.png",
    preview: "/edgeine-preview.png",
    tagline:
      "Validating trading strategies against their own false positives. 258+ automated tests.",
    tags: ["Python", "scikit-learn", "LightGBM", "SQLAlchemy"],
    url: "/projects/edgeine/",
    github: "https://github.com/Natey17/edgeine-overview",
  },
];
