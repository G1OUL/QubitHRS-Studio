/**
 * QUBITHRS TECHNOLOGY SOLUTIONS Platform - Data Store
 * Easily extensible for new projects, testimonials, and services.
 */

const PORTFOLIO_DATA = {
  profile: {
    name: "QUBITHRS",
    title: "QUBITHRS TECHNOLOGY SOLUTIONS — Web · Software · AI · Cybersecurity",
    tagline: "We engineer high-impact websites, custom web applications, and enterprise digital solutions built for speed, conversion, and scale.",
    availability: "Available for New Projects & Engineering Sprints",
    sprintModel: "Milestone-Based Sprints",
    location: "Global / Remote (IST / UTC+5:30)",
    email: "qubithrs@gmail.com",
    supportEmail: "supportqubithrs@gmail.com",
    linkedin: "https://linkedin.com",
    twitter: "https://x.com/qubithrs",
    instagram: "https://www.instagram.com/qubithrs"
  },

  about: {
    badge: "The Engineering Team Behind Your Vision",
    headline: "High-Impact Web Development With Dedicated Sprint Execution",
    bio: "We are QUBITHRS Technology Solutions — Data, AI, Software, Cloud & Cybersecurity. Together with our senior solutions engineers, we build scalable web platforms, production AI workflows, cloud infrastructure, and hardened security controls for founders and organizations worldwide. We handle the full build cycle—from data modeling and clean UI/UX to APIs, security hardening, and production launches.",
    quote: "Good engineering shows in clean, reliable systems that solve real operational problems without unnecessary complexity.",
    
    // Mission & Vision
    mission: {
      title: "Our Mission",
      statement: "To help founders and product teams replace brittle spreadsheets, slow portals, and manual workflows with fast, maintainable web applications and documented cloud infrastructure.",
      pillars: [
        {
          title: "Velocity Without Tech Debt",
          desc: "Shipping production-grade features rapidly while strictly adhering to modular architectures and clean code discipline."
        },
        {
          title: "Full Client Ownership",
          desc: "Full source code ownership, repository transfer, and zero vendor lock-in upon milestone completion."
        },
        {
          title: "Performance-First Engineering",
          desc: "Tuning interfaces for fast loading, smooth interactions, and Core Web Vitals optimization across devices."
        }
      ]
    },

    vision: {
      title: "Our Vision",
      statement: "To operate a senior engineering studio known for direct collaboration, legible architecture, and systems that internal teams can run and extend cleanly long after launch.",
      pillars: [
        {
          title: "Architectural Integrity",
          desc: "Setting the industry benchmark for maintainable, type-safe, cloud-native full-stack systems."
        },
        {
          title: "Intelligent Autonomy",
          desc: "Infusing modern software workflows with autonomous AI agents that multiply human productivity."
        },
        {
          title: "Uncompromising Trust",
          desc: "Building long-term engineering partnerships founded on absolute transparency, daily demos, and direct access."
        }
      ]
    },

    // Core Engineering Team
    team: [
      {
        id: "saurabh-sharma",
        name: "Saurabh Sharma",
        role: "Principal Systems Architect & Lead Engineer",
        badge: "Lead Architect",
        bio: "Specializing in distributed systems, Next.js/React architectures, cloud microservices, and high-concurrency database modeling.",
        avatar: "assets/images/qh-logo-badge.png",
        skills: ["System Architecture", "Next.js / React 19", "Node.js / Go", "PostgreSQL & Redis"]
      },
      {
        id: "aman-verma",
        name: "Aman Verma",
        role: "Senior Full-Stack & Cloud Engineer",
        badge: "Full-Stack Core",
        bio: "Expert in building robust REST/GraphQL APIs, multi-tenant databases, Docker containerization, and automated CI/CD cloud pipelines on AWS & Vercel.",
        avatar: "assets/images/qh-logo-square-transparent.png",
        skills: ["Node.js / Express", "FastAPI / Python", "Docker & Kubernetes", "AWS & Cloudflare"]
      },
      {
        id: "rohan-mehta",
        name: "Rohan Mehta",
        role: "Lead UI/UX Engineer & Motion Specialist",
        badge: "Design Systems",
        bio: "Focused on accessible typography, restrained interfaces, and translating dense operational workflows into clear, fast views.",
        avatar: "assets/images/qh-logo-monogram.png",
        skills: ["Figma to Code", "Tailwind CSS", "Framer Motion", "Accessibility & Design Systems"]
      },
      {
        id: "priya-nair",
        name: "Priya Nair",
        role: "AI Solutions & Performance Specialist",
        badge: "AI & Performance",
        bio: "Focused on LLM integrations, RAG pipelines, vector search, automated test coverage, and Core Web Vitals optimization.",
        avatar: "assets/images/qh-logo-transparent.png",
        skills: ["Gemini & OpenAI API", "LangChain & Vector DBs", "Lighthouse Optimization", "End-to-End QA"]
      }
    ],

    principles: [
      {
        num: "01",
        title: "Full Client Ownership",
        desc: "You own the custom source code, configuration files, and repositories transferred upon milestone completion. No vendor lock-in.",
        icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`
      },
      {
        num: "02",
        title: "Direct Engineering Collaboration",
        desc: "Communicate directly with the dedicated developers building your platform via structured milestone demos and dedicated channels.",
        icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`
      },
      {
        num: "03",
        title: "Production Performance Standard",
        desc: "Every web application is engineered to meet modern performance standards and low-latency response times.",
        icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`
      },
      {
        num: "04",
        title: "Long-Term Technology Partner",
        desc: "Beyond launch, we provide ongoing architectural support, cloud infrastructure scaling, and dependable milestone maintenance.",
        icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>`
      }
    ],
    stats: [
      { label: "Code & IP Ownership", value: "100%" },
      { label: "Core Web Vitals Target", value: "90+" },
      { label: "Direct Engineering Reply", value: "<24h" },
      { label: "Post-Launch Support", value: "30 Days" }
    ],
    trustHighlights: [
      "Specialized engineering squad powered by QUBITHRS",
      "Strict NDA & comprehensive IP transfer agreements",
      "Daily asynchronous progress updates & live sprint demos"
    ]
  },

  industries: [
    {
      id: "retail",
      num: "01",
      badge: "Retail & Omnichannel",
      category: "retail",
      accentColor: "#3B82F6",
      glowColor: "rgba(59, 130, 246, 0.25)",
      title: "Omnichannel Retail & Cloud POS Ecosystems",
      desc: "Unified cloud POS, live multi-store inventory synchronization, customer loyalty programs, and automated barcode checkout.",
      image: "assets/images/showcase/retail.webp",
      metricsList: [
        { value: "<1s", label: "Inventory Sync" },
        { value: "Multi-Store", label: "Cloud POS" },
        { value: "Real-Time", label: "Checkout Flow" }
      ],
      metric: { value: "<1s", label: "Cloud POS Sync" }
    },
    {
      id: "healthcare",
      num: "02",
      badge: "Health & MedTech",
      category: "healthcare",
      accentColor: "#60A5FA",
      glowColor: "rgba(59, 130, 246, 0.25)",
      title: "HIPAA Telehealth & Encrypted Medical Portals",
      desc: "End-to-end encrypted telemedicine platforms, automated doctor scheduling, WebRTC live video consultations, and HL7/FHIR health sync.",
      image: "assets/images/showcase/healthcare.webp",
      metricsList: [
        { value: "WebRTC", label: "HD Consults" },
        { value: "E2EE", label: "Encrypted Vault" },
        { value: "HL7 / FHIR", label: "Interoperable" }
      ],
      metric: { value: "E2EE", label: "Clinical Security" }
    },
    {
      id: "education",
      num: "03",
      badge: "Education & EdTech",
      category: "education",
      accentColor: "#3B82F6",
      glowColor: "rgba(59, 130, 246, 0.25)",
      title: "Interactive Classrooms & Scalable LMS Platforms",
      desc: "Scalable video streaming architectures, interactive browser code playgrounds, proctored examinations, and verifiable certificates.",
      image: "assets/images/showcase/education.webp",
      metricsList: [
        { value: "Adaptive", label: "HLS Streaming" },
        { value: "Live", label: "Code Sandboxes" },
        { value: "Automated", label: "Exam Engine" }
      ],
      metric: { value: "Scalable", label: "Live Classrooms" }
    },
    {
      id: "restaurants",
      num: "04",
      badge: "Restaurants & FoodTech",
      category: "restaurants",
      accentColor: "#60A5FA",
      glowColor: "rgba(59, 130, 246, 0.25)",
      title: "Smart Kitchen KDS & Digital Tabletop Ordering",
      desc: "QR-based digital tabletop ordering, real-time Kitchen Display Systems (KDS), automated aggregator sync, and table reservation engines.",
      image: "assets/images/showcase/restaurants.webp",
      metricsList: [
        { value: "Real-Time", label: "Kitchen KDS" },
        { value: "QR Order", label: "Tabletop UX" },
        { value: "Zero-Lag", label: "Aggregator Sync" }
      ],
      metric: { value: "Real-Time", label: "Kitchen KDS" }
    },
    {
      id: "manufacturing",
      num: "05",
      badge: "Industrial & Manufacturing",
      category: "manufacturing",
      accentColor: "#3B82F6",
      glowColor: "rgba(59, 130, 246, 0.25)",
      title: "Smart Factory ERP & Supply Chain Telemetry",
      desc: "IoT machine telemetry monitoring, predictive equipment maintenance, automated bill-of-materials (BOM), and raw material inventory forecasting.",
      image: "assets/images/showcase/manufacturing.webp",
      metricsList: [
        { value: "MQTT / Edge", label: "Telemetry" },
        { value: "Predictive", label: "Maintenance" },
        { value: "BOM / ERP", label: "Inventory" }
      ],
      metric: { value: "Real-Time", label: "IoT Telemetry" }
    },
    {
      id: "finance",
      num: "06",
      badge: "Finance & FinTech",
      category: "finance",
      accentColor: "#60A5FA",
      glowColor: "rgba(59, 130, 246, 0.25)",
      title: "High-Frequency Trading & Payment Gateways",
      desc: "Sub-50ms trading terminals, multi-currency ledger reconciliation, PCI-DSS ready checkout flows, and algorithmic fraud protection.",
      image: "assets/images/showcase/finance.webp",
      metricsList: [
        { value: "<100ms", label: "API Routing" },
        { value: "Audit-Trail", label: "Ledger Core" },
        { value: "PCI-Ready", label: "Checkout Security" }
      ],
      metric: { value: "<100ms", label: "Ledger Routing" }
    },
    {
      id: "startups",
      num: "07",
      badge: "Startups & SaaS",
      category: "startups",
      accentColor: "#3B82F6",
      glowColor: "rgba(59, 130, 246, 0.25)",
      title: "Rapid MVP & Scalable Multi-Tenant Platforms",
      desc: "Production-ready web apps shipped in milestone sprints with multi-tenant databases, Stripe subscription billing, and operational analytics.",
      image: "assets/images/showcase/startups.webp",
      metricsList: [
        { value: "2-4 Wks", label: "MVP Sprints" },
        { value: "Multi-Tenant", label: "SaaS Core" },
        { value: "Stripe-Ready", label: "Billing Engine" }
      ],
      metric: { value: "Agile", label: "Sprint Delivery" }
    },
    {
      id: "ecommerce",
      num: "08",
      badge: "E-Commerce & D2C",
      category: "ecommerce",
      accentColor: "#60A5FA",
      glowColor: "rgba(59, 130, 246, 0.25)",
      title: "Low-Latency Headless Commerce & Flash Sales",
      desc: "Fast headless storefronts built to improve checkout conversion rates, sync multi-warehouse inventory across marketplaces, and handle traffic spikes cleanly.",
      image: "assets/images/showcase/ecommerce.webp",
      metricsList: [
        { value: "<1.2s", label: "Edge Storefront" },
        { value: "SSR", label: "SEO Architecture" },
        { value: "Multi-Hub", label: "Stock Sync" }
      ],
      metric: { value: "<1.2s", label: "Edge Storefront" }
    }
  ],

  technologies: [
    {
      id: "react",
      name: "React",
      category: "frontend",
      tag: "UI Library",
      url: "https://react.dev",
      icon: `<svg width="24" height="24" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 100 100"><g clip-path="url(#react-clip)"><path fill="#61dafb" d="M50.307 58.816a8.816 8.816 0 1 0 0-17.632 8.816 8.816 0 0 0 0 17.632"/><path stroke="#61dafb" stroke-width="5" d="M50.307 68.063c26.126 0 47.306-8.087 47.306-18.063s-21.18-18.062-47.306-18.062C24.18 31.938 3 40.024 3 50s21.18 18.063 47.307 18.063Z"/><path stroke="#61dafb" stroke-width="5" d="M34.664 59.031C47.727 81.658 65.321 95.957 73.96 90.97c8.64-4.988 5.053-27.374-8.01-50C52.885 18.342 35.291 4.043 26.652 9.03s-5.052 27.374 8.011 50Z"/><path stroke="#61dafb" stroke-width="5" d="M34.664 40.969c-13.063 22.626-16.65 45.012-8.01 50 8.638 4.988 26.232-9.311 39.295-31.938s16.65-45.012 8.01-50c-8.638-4.988-26.232 9.311-39.295 31.938Z"/></g><defs><clipPath id="react-clip"><path fill="#fff" d="M0 0h100v100H0z"/></clipPath></defs></svg>`
    },
    {
      id: "nodejs",
      name: "Node.js",
      category: "backend",
      tag: "Runtime",
      url: "https://nodejs.org",
      icon: `<svg width="24" height="24" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 100 100"><path fill="url(#node-grad-a)" d="M52.311.644a4.74 4.74 0 0 0-4.715 0L8.674 23.249c-1.48.838-2.312 2.418-2.312 4.094v45.303c0 1.674.924 3.256 2.31 4.094l38.923 22.605a4.74 4.74 0 0 0 4.715 0l38.922-22.606c1.48-.837 2.311-2.419 2.311-4.094V27.343c0-1.675-.924-3.255-2.31-4.094z"/><path fill="url(#node-grad-b)" d="M91.326 23.25 52.219.643a6.3 6.3 0 0 0-1.202-.465L7.195 75.623c.363.445.801.823 1.295 1.117l39.107 22.605c1.109.65 2.403.837 3.605.464l41.14-75.722a2.9 2.9 0 0 0-1.016-.838"/><path fill="url(#node-grad-c)" d="M91.327 76.739c1.109-.651 1.941-1.768 2.31-2.977L50.834.085c-1.11-.186-2.312-.093-3.328.558L8.675 23.156l41.88 76.84a6.5 6.5 0 0 0 1.758-.56z"/><defs><linearGradient id="node-grad-a" x1="65.804" x2="30.258" y1="17.478" y2="89.541" gradientUnits="userSpaceOnUse"><stop stop-color="#3f873f"/><stop offset=".33" stop-color="#3f8b3d"/><stop offset=".637" stop-color="#3e9638"/><stop offset=".934" stop-color="#3da92e"/><stop offset="1" stop-color="#3dae2b"/></linearGradient><linearGradient id="node-grad-b" x1="44.039" x2="143.216" y1="55.285" y2="-17.541" gradientUnits="userSpaceOnUse"><stop offset=".138" stop-color="#3f873f"/><stop offset=".402" stop-color="#52a044"/><stop offset=".713" stop-color="#64b749"/><stop offset=".908" stop-color="#6abf4b"/></linearGradient><linearGradient id="node-grad-c" x1="4.937" x2="95" y1="49.98" y2="49.98" gradientUnits="userSpaceOnUse"><stop offset=".092" stop-color="#6abf4b"/><stop offset=".287" stop-color="#64b749"/><stop offset=".598" stop-color="#52a044"/><stop offset=".862" stop-color="#3f873f"/></linearGradient></defs></svg>`
    },
    {
      id: "python",
      name: "Python",
      category: "backend",
      tag: "AI & APIs",
      url: "https://www.python.org",
      icon: `<svg width="24" height="24" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 100 100"><g clip-path="url(#py-clip)"><path fill="url(#py-grad-b)" d="M49.866 0c-4.08.02-7.973.367-11.4.974C28.368 2.757 26.537 6.49 26.537 13.376v9.092h23.856v3.03h-32.81c-6.934 0-13.005 4.168-14.904 12.098-2.191 9.086-2.288 14.758 0 24.246 1.695 7.063 5.745 12.095 12.68 12.095h8.203v-10.9c0-7.875 6.812-14.82 14.903-14.82h23.83c6.633 0 11.928-5.463 11.928-12.123V13.377c0-6.466-5.455-11.323-11.928-12.402-4.1-.682-8.352-.993-12.43-.974M36.964 7.314c2.464 0 4.477 2.046 4.477 4.562 0 2.505-2.013 4.53-4.477 4.53-2.473 0-4.476-2.025-4.476-4.53-.001-2.516 2.003-4.562 4.476-4.562"/><path fill="url(#py-grad-c)" d="M77.198 25.498v10.594c0 8.212-6.964 15.125-14.903 15.125h-23.83c-6.527 0-11.928 5.587-11.928 12.124V86.06c0 6.464 5.621 10.268 11.928 12.122 7.551 2.219 14.793 2.621 23.83 0 6.005-1.74 11.927-5.24 11.927-12.122v-9.094H50.394v-3.031h35.758c6.933 0 9.519-4.836 11.93-12.095 2.491-7.473 2.383-14.66 0-24.246-1.714-6.903-4.986-12.097-11.93-12.097zm-13.403 57.53c2.474 0 4.477 2.026 4.477 4.533 0 2.514-2.004 4.56-4.477 4.56-2.464 0-4.476-2.046-4.476-4.56 0-2.507 2.012-4.533 4.476-4.533"/></g><defs><linearGradient id="py-grad-b" x1="-1.392" x2="53.633" y1="2.844" y2="49.769" gradientUnits="userSpaceOnUse"><stop stop-color="#5a9fd4"/><stop offset="1" stop-color="#306998"/></linearGradient><linearGradient id="py-grad-c" x1="74.335" x2="54.603" y1="78.937" y2="51.265" gradientUnits="userSpaceOnUse"><stop stop-color="#ffd43b"/><stop offset="1" stop-color="#ffe873"/></linearGradient><clipPath id="py-clip"><path fill="#fff" d="M0 0h100v100H0z"/></clipPath></defs></svg>`
    },
    {
      id: "nextjs",
      name: "Next.js",
      category: "frontend",
      tag: "React Framework",
      url: "https://nextjs.org",
      icon: `<svg width="24" height="24" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 100 100"><g clip-path="url(#next-clip)"><path fill="#fff" d="M50 99.999c27.614 0 50-22.386 50-50s-22.386-50-50-50-50 22.386-50 50 22.386 50 50 50"/><path fill="url(#next-grad-b)" d="M83.06 87.51 38.412 30H30v39.983h6.73V38.545L77.777 91.58a50 50 0 0 0 5.283-4.07"/><path fill="url(#next-grad-c)" d="M70.556 29.999h-6.667v40h6.667z"/></g><defs><linearGradient id="next-grad-b" x1="60.556" x2="80.278" y1="64.721" y2="89.166" gradientUnits="userSpaceOnUse"><stop/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><linearGradient id="next-grad-c" x1="67.222" x2="67.111" y1="29.999" y2="59.374" gradientUnits="userSpaceOnUse"><stop/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><clipPath id="next-clip"><path fill="#fff" d="M0 0h100v100H0z"/></clipPath></defs></svg>`
    },
    {
      id: "tailwind",
      name: "Tailwind CSS",
      category: "frontend",
      tag: "Design Systems",
      url: "https://tailwindcss.com",
      icon: `<svg width="24" height="24" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 100 100"><g clip-path="url(#tw-clip)"><path fill="#06b6d4" d="M50 20q-20 0-25 19.994 7.5-9.997 17.5-7.498c3.804.95 6.522 3.71 9.532 6.764 4.902 4.974 10.576 10.731 22.969 10.731q20 0 24.999-19.995-7.5 9.997-17.5 7.5c-3.803-.951-6.521-3.71-9.531-6.765C68.067 25.758 62.392 20 50 20M25 49.991q-20 0-25 19.995 7.5-9.998 17.5-7.498c3.803.952 6.522 3.71 9.532 6.763C31.933 74.225 37.608 79.984 50 79.984q20 0 25-19.995-7.5 9.997-17.5 7.498c-3.803-.95-6.522-3.71-9.532-6.763C43.066 55.75 37.393 49.991 25 49.991"/></g><defs><clipPath id="tw-clip"><path fill="#fff" d="M0 0h100v100H0z"/></clipPath></defs></svg>`
    },
    {
      id: "typescript",
      name: "TypeScript",
      category: "frontend",
      tag: "Type Safety",
      url: "https://www.typescriptlang.org",
      icon: `<svg width="24" height="24" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 100 100"><g clip-path="url(#ts-clip)"><path fill="#017acb" d="M0 0h100v100H0z"/><path fill="#fff" d="M48.016 37.031h4.797v8.282h-12.97v36.843l-.343.094c-.469.125-6.64.125-7.969-.016l-1.062-.093V45.312H17.5v-8.28l4.11-.048c2.25-.03 8.03-.03 12.843 0 4.813.032 10.906.047 13.563.047m36.61 41.219c-1.907 2.016-3.954 3.14-7.36 4.063-1.485.406-1.735.421-5.078.406-3.344-.016-3.61-.016-5.235-.438-4.203-1.078-7.594-3.187-9.906-6.172-.656-.843-1.734-2.593-1.734-2.812 0-.063.156-.203.359-.297s.625-.36.969-.562c.343-.204.968-.579 1.39-.797.422-.22 1.64-.938 2.703-1.579 1.063-.64 2.032-1.156 2.141-1.156.11 0 .313.219.469.485.937 1.578 3.125 3.593 4.672 4.28.953.407 3.062.86 4.078.86.937 0 2.656-.406 3.578-.828.984-.453 1.484-.906 2.078-1.812.406-.641.453-.813.438-2.032 0-1.125-.063-1.437-.375-1.953-.875-1.437-2.063-2.187-6.875-4.312-4.97-2.203-7.204-3.516-9.016-5.282-1.344-1.312-1.61-1.67-2.453-3.312-1.094-2.11-1.235-2.797-1.25-5.937-.016-2.204.031-2.922.265-3.672.329-1.125 1.391-3.297 1.875-3.844 1-1.172 1.36-1.531 2.063-2.11 2.125-1.75 5.438-2.906 8.61-3.015.359 0 1.546.062 2.656.14 3.187.266 5.359 1.047 7.453 2.72 1.578 1.25 3.968 4.187 3.734 4.577-.156.235-6.39 4.391-6.797 4.516-.25.078-.422-.016-.765-.422-2.125-2.547-2.985-3.094-5.047-3.219-1.469-.093-2.25.078-3.235.735-1.03.687-1.53 1.734-1.53 3.187.015 2.125.827 3.125 3.827 4.61 1.938.953 3.594 1.734 3.719 1.734.188 0 4.203 2 5.25 2.625 4.875 2.86 6.86 5.797 7.375 10.86.375 3.812-.703 7.296-3.047 9.765"/></g><defs><clipPath id="ts-clip"><path fill="#fff" d="M0 0h100v100H0z"/></clipPath></defs></svg>`
    },
    {
      id: "javascript",
      name: "JavaScript",
      category: "frontend",
      tag: "Web Language",
      url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
      icon: `<svg width="24" height="24" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 100 100"><g clip-path="url(#js-clip)"><path fill="#f7df1e" d="M100 0H0v100h100z"/><path fill="#000" d="M67.175 78.125c2.014 3.29 4.634 5.707 9.27 5.707 3.893 0 6.38-1.946 6.38-4.635 0-3.222-2.555-4.364-6.84-6.238l-2.35-1.008c-6.781-2.89-11.286-6.508-11.286-14.159 0-7.047 5.37-12.413 13.762-12.413 5.975 0 10.27 2.08 13.365 7.524l-7.317 4.699c-1.612-2.89-3.35-4.027-6.048-4.027-2.752 0-4.497 1.746-4.497 4.027 0 2.819 1.746 3.96 5.778 5.706l2.35 1.006c7.983 3.424 12.491 6.915 12.491 14.762 0 8.46-6.646 13.096-15.571 13.096-8.727 0-14.365-4.16-17.124-9.61zm-33.196.815c1.477 2.619 2.82 4.833 6.048 4.833 3.087 0 5.035-1.208 5.035-5.905V45.916h9.397v32.08c0 9.73-5.705 14.158-14.032 14.158-7.524 0-11.881-3.894-14.097-8.583z"/></g><defs><clipPath id="js-clip"><path fill="#fff" d="M0 0h100v100H0z"/></clipPath></defs></svg>`
    },
    {
      id: "html5-css3",
      name: "HTML5 / CSS3",
      category: "frontend",
      tag: "Web Foundations",
      url: "https://developer.mozilla.org/en-US/docs/Web/HTML",
      icon: `<svg width="24" height="24" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 100 100"><path fill="#e44d26" d="M14.021 90.034 6 0h88.187l-8.022 89.985L50.02 100"/><path fill="#f16529" d="M50.093 92.344V7.39h36.048l-6.88 76.811"/><path fill="#ebebeb" d="M22.383 18.4h27.71v11.036H34.488L35.51 40.74h14.584v11.01H25.397zm3.5 38.893h11.084l.778 8.823 12.348 3.306v11.521l-22.654-6.32"/><path fill="#fff" d="M77.706 18.4H50.044v11.036h26.64zm-2.018 22.34H50.044v11.035h13.612l-1.288 14.341-12.324 3.306v11.473l22.606-6.271"/></svg>`
    },
    {
      id: "postgresql",
      name: "PostgreSQL",
      category: "database",
      tag: "Relational DB",
      url: "https://www.postgresql.org",
      icon: `<svg width="24" height="24" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 100 100"><path fill="#000" d="M98.472 59.902c-.582-1.766-2.105-2.995-4.074-3.29-.929-.14-1.992-.08-3.251.18-2.194.454-3.821.627-5.009.66 4.483-7.59 8.129-16.246 10.227-24.393 3.394-13.175 1.58-19.177-.539-21.892C90.218 3.981 82.036.121 72.166.003c-5.267-.065-9.89.978-12.3 1.728-2.246-.398-4.66-.62-7.193-.66-4.749-.076-8.944.962-12.529 3.095a57 57 0 0 0-8.848-2.227C22.644.514 15.672 1.624 10.57 5.237c-6.175 4.375-9.038 11.975-8.509 22.59.168 3.37 2.048 13.625 5.009 23.35 1.701 5.59 3.515 10.232 5.392 13.798 2.661 5.058 5.51 8.035 8.706 9.105 1.792.599 5.048 1.018 8.472-1.842.434.527 1.013 1.05 1.782 1.537.976.618 2.17 1.122 3.361 1.42 4.296 1.078 8.319.808 11.752-.701.02.612.037 1.197.05 1.702.023.82.046 1.623.076 2.374.203 5.08.548 9.029 1.57 11.792.055.152.13.384.21.63.51 1.564 1.361 4.182 3.529 6.232C54.215 99.35 56.929 100 59.415 100c1.247 0 2.437-.164 3.48-.388 3.72-.8 7.944-2.017 11-6.38 2.889-4.125 4.293-10.337 4.547-20.126l.093-.793.06-.517.68.06.176.012c3.788.173 8.42-.633 11.265-1.958 2.248-1.046 9.452-4.86 7.756-10.008"/><path fill="#336791" d="M91.994 60.903c-11.264 2.33-12.038-1.494-12.038-1.494C91.848 41.713 96.82 19.251 92.53 13.753 80.825-1.243 60.564 5.85 60.226 6.033l-.109.02c-2.225-.463-4.716-.74-7.515-.785-5.096-.084-8.963 1.34-11.896 3.57 0 0-36.145-14.93-34.463 18.78.357 7.17 10.25 54.262 22.05 40.039 4.313-5.202 8.48-9.6 8.48-9.6 2.07 1.38 4.547 2.082 7.145 1.83l.202-.172c-.063.646-.034 1.277.08 2.025-3.04 3.406-2.146 4.004-8.223 5.258-6.149 1.271-2.537 3.533-.178 4.125 2.859.717 9.474 1.732 13.943-4.542l-.178.716c1.19.957 2.027 6.222 1.887 10.996-.14 4.773-.234 8.05.704 10.61.94 2.56 1.874 8.32 9.863 6.604 6.674-1.435 10.134-5.152 10.615-11.353.341-4.407 1.114-3.756 1.163-7.697l.62-1.865c.715-5.976.113-7.904 4.225-7.007l1 .088c3.027.138 6.988-.488 9.313-1.572 5.007-2.33 7.976-6.22 3.04-5.198"/><path fill="#fff" d="M42.821 30.825c-1.015-.142-1.934-.011-2.4.342a.88.88 0 0 0-.364.587c-.058.42.235.884.415 1.123.51.678 1.255 1.143 1.992 1.246q.16.022.319.022c1.229 0 2.347-.96 2.445-1.668.123-.887-1.161-1.479-2.407-1.652m33.627.028c-.097-.696-1.33-.894-2.502-.73-1.17.162-2.303.692-2.209 1.389.076.542 1.052 1.467 2.207 1.467q.146 0 .296-.02c.77-.108 1.337-.599 1.605-.882.41-.431.647-.912.603-1.224"/><path fill="#fff" d="M95.743 60.639c-.43-1.303-1.812-1.721-4.109-1.246-6.82 1.411-9.262.434-10.063-.158 5.3-8.098 9.66-17.886 12.013-27.018 1.114-4.326 1.73-8.343 1.78-11.618.056-3.594-.555-6.235-1.814-7.848-5.076-6.505-12.526-9.993-21.544-10.09-6.2-.069-11.437 1.522-12.453 1.97a31 31 0 0 0-7.008-.903c-4.654-.076-8.677 1.042-12.007 3.32a53.5 53.5 0 0 0-9.759-2.566c-7.905-1.277-14.187-.31-18.67 2.875-5.35 3.8-7.819 10.593-7.34 20.19.16 3.229 1.995 13.161 4.89 22.673 3.811 12.52 7.954 19.607 12.313 21.065.51.17 1.098.29 1.747.29 1.59 0 3.54-.719 5.568-3.164a201 201 0 0 1 7.674-8.707 12.34 12.34 0 0 0 5.52 1.489l.014.151q-.497.594-.973 1.206c-1.334 1.698-1.612 2.052-5.906 2.938-1.221.253-4.465.923-4.513 3.204-.052 2.491 3.835 3.538 4.277 3.648 1.543.388 3.03.579 4.448.579 3.447 0 6.482-1.136 8.906-3.335-.074 8.882.295 17.634 1.359 20.3.87 2.183 2.999 7.519 9.72 7.518.986 0 2.072-.115 3.266-.372 7.015-1.508 10.061-4.617 11.24-11.47.63-3.664 1.712-12.411 2.221-17.103 1.074.336 2.457.49 3.952.49 3.118 0 6.715-.665 8.972-1.715 2.534-1.18 7.108-4.077 6.279-6.593M79.038 28.933c-.024 1.385-.214 2.643-.415 3.956-.217 1.411-.442 2.87-.498 4.642-.056 1.725.16 3.517.367 5.251.42 3.502.85 7.107-.817 10.664q-.415-.739-.738-1.522c-.208-.504-.658-1.313-1.28-2.433-2.424-4.358-8.1-14.565-5.194-18.73.865-1.24 3.061-2.514 8.575-1.828M72.355 5.467c8.08.179 14.472 3.21 18.997 9.009 3.471 4.447-.35 24.686-11.415 42.145l-.336-.424-.14-.175c2.86-4.735 2.3-9.42 1.802-13.574-.204-1.704-.397-3.314-.348-4.827.05-1.602.262-2.977.467-4.306.25-1.638.506-3.333.436-5.332.053-.21.074-.457.046-.75-.18-1.917-2.361-7.652-6.808-12.842-2.432-2.839-5.98-6.016-10.822-8.159 2.083-.433 4.931-.836 8.12-.765M27.14 66.622c-2.234 2.694-3.777 2.177-4.285 2.008-3.306-1.106-7.143-8.114-10.526-19.227-2.927-9.615-4.637-19.285-4.773-21.996-.427-8.575 1.646-14.551 6.162-17.763 7.35-5.226 19.432-2.098 24.287-.511-.07.069-.142.133-.211.203-7.967 8.069-7.778 21.854-7.759 22.697 0 .325.027.785.064 1.418.137 2.319.392 6.634-.29 11.521-.633 4.541.763 8.986 3.83 12.195q.472.494.991.937a205 205 0 0 0-7.49 8.518m8.514-11.391c-2.471-2.587-3.594-6.184-3.08-9.872.72-5.162.454-9.658.311-12.073-.02-.338-.038-.635-.048-.868 1.164-1.035 6.558-3.933 10.404-3.05 1.755.404 2.825 1.603 3.27 3.664 2.301 10.674.304 15.122-1.3 18.697-.33.737-.643 1.433-.91 2.153l-.207.557c-.523 1.407-1.01 2.716-1.312 3.959-2.628-.008-5.184-1.134-7.128-3.168m.404 14.394c-.768-.192-1.458-.526-1.863-.803.339-.16.94-.377 1.984-.593 5.052-1.042 5.832-1.778 7.535-3.947.391-.498.834-1.061 1.447-1.748.914-1.026 1.332-.852 2.09-.537.613.254 1.211 1.026 1.454 1.875.114.401.243 1.163-.178 1.755-3.56 4.997-8.745 4.933-12.47 3.998m26.436 24.668c-6.18 1.328-8.368-1.834-9.81-5.448-.93-2.334-1.388-12.856-1.063-24.477a1.4 1.4 0 0 0-.06-.444 6 6 0 0 0-.173-.821c-.483-1.691-1.659-3.106-3.07-3.692-.56-.233-1.589-.66-2.825-.343.264-1.09.72-2.32 1.217-3.651l.208-.56c.234-.632.528-1.287.838-1.98 1.68-3.74 3.978-8.863 1.483-20.436-.935-4.335-4.056-6.452-8.789-5.96-2.836.294-5.432 1.442-6.727 2.1-.278.141-.532.278-.77.41.361-4.367 1.726-12.53 6.832-17.694C43 8.045 47.281 6.439 52.498 6.526c10.28.168 16.871 5.458 20.591 9.866 3.206 3.799 4.942 7.625 5.635 9.69-5.21-.532-8.753.499-10.55 3.074-3.907 5.601 2.138 16.473 5.044 21.698.533.957.993 1.785 1.137 2.136.946 2.3 2.171 3.835 3.065 4.955.275.343.54.677.743.967-1.578.457-4.412 1.51-4.154 6.779-.208 2.643-1.69 15.02-2.442 19.392-.994 5.776-3.114 7.928-9.074 9.21m25.795-29.6c-1.614.751-4.314 1.315-6.879 1.436-2.833.133-4.275-.319-4.615-.596-.159-3.283 1.06-3.626 2.35-3.99.202-.056.4-.112.59-.179q.179.146.391.287c2.277 1.507 6.339 1.67 12.073.483l.063-.013c-.774.726-2.097 1.699-3.974 2.572"/></svg>`
    },
    {
      id: "mongodb",
      name: "MongoDB",
      category: "database",
      tag: "NoSQL Database",
      url: "https://www.mongodb.com",
      icon: `<svg width="24" height="24" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 100 100"><path fill="#599636" d="m50.146.273 2.668 5.012c.6.925 1.25 1.744 2.016 2.506a70 70 0 0 1 6.262 7.08c4.521 5.938 7.57 12.531 9.749 19.662 1.306 4.356 2.015 8.824 2.069 13.343.218 13.508-4.413 25.107-13.75 34.747a40 40 0 0 1-4.905 4.194c-.925 0-1.363-.71-1.744-1.363a11.2 11.2 0 0 1-1.363-3.921c-.328-1.635-.543-3.269-.437-4.956v-.763c-.075-.162-.89-75.157-.566-75.541"/><path fill="#6cac48" d="M50.146.108c-.11-.22-.22-.054-.329.053.053 1.093-.328 2.068-.925 3-.656.924-1.524 1.634-2.396 2.396-4.844 4.194-8.656 9.259-11.709 14.924-4.062 7.624-6.156 15.796-6.75 24.398-.271 3.103.982 14.052 1.96 17.211 2.669 8.387 7.462 15.415 13.67 21.515 1.526 1.468 3.157 2.83 4.844 4.14.49 0 .544-.438.656-.763a15 15 0 0 0 .491-2.124l1.094-8.169z"/><path fill="#c2bfbf" d="M52.814 90.135c.11-1.25.71-2.287 1.362-3.321-.656-.272-1.143-.813-1.524-1.416-.33-.57-.601-1.173-.813-1.797-.762-2.287-.925-4.687-1.143-7.024V75.16c-.272.22-.329 2.069-.329 2.344a54 54 0 0 1-.98 7.353c-.163.98-.273 1.959-.876 2.83 0 .11 0 .22.053.382.981 2.887 1.25 5.827 1.416 8.824v1.094c0 1.306-.053 1.03 1.031 1.468.438.163.925.22 1.362.544.329 0 .382-.272.382-.49l-.163-1.797V92.7c-.053-.875.11-1.744.219-2.563z"/></svg>`
    },
    {
      id: "mysql",
      name: "MySQL",
      category: "database",
      tag: "Relational DB",
      url: "https://www.mysql.com",
      icon: `<svg width="24" height="24" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 100 100"><g fill="#00546b" clip-path="url(#mysql-clip)"><path d="M92.11 77.066c-5.44-.137-9.657.415-13.194 1.934-1.02.413-2.653.414-2.789 1.726.544.552.612 1.45 1.089 2.209.817 1.38 2.244 3.245 3.536 4.212 1.428 1.104 2.857 2.208 4.353 3.175 2.652 1.657 5.645 2.623 8.23 4.28 1.497.966 2.992 2.21 4.488 3.245.749.552 1.224 1.45 2.177 1.795v-.207c-.477-.622-.613-1.519-1.088-2.21-.68-.69-1.36-1.311-2.04-2.002-1.973-2.692-4.421-5.04-7.074-6.972-2.176-1.52-6.938-3.59-7.821-6.145 0 0-.069-.068-.136-.137 1.496-.138 3.264-.69 4.693-1.105 2.312-.622 4.42-.484 6.8-1.105 1.089-.276 2.177-.621 3.265-.967v-.62c-1.224-1.243-2.108-2.9-3.4-4.074-3.469-3.038-7.278-6.007-11.222-8.492-2.11-1.38-4.83-2.278-7.074-3.452-.816-.414-2.176-.621-2.652-1.312-1.225-1.518-1.905-3.52-2.789-5.315-1.972-3.798-3.877-8.009-5.577-12.013-1.224-2.692-1.972-5.385-3.469-7.87-7.005-11.737-14.622-18.848-26.32-25.82-2.517-1.45-5.51-2.072-8.706-2.83-1.7-.07-3.4-.208-5.1-.278-1.09-.483-2.178-1.794-3.13-2.416C13.284 1.815 3.286-3.57.43 3.541c-1.837 4.487 2.72 8.906 4.284 11.184 1.157 1.588 2.652 3.383 3.469 5.178.476 1.173.611 2.417 1.088 3.66 1.088 3.036 2.108 6.42 3.537 9.25.748 1.45 1.564 2.969 2.516 4.28.544.76 1.496 1.105 1.7 2.348-.951 1.38-1.02 3.452-1.564 5.178-2.449 7.801-1.496 17.466 1.972 23.196 1.088 1.726 3.673 5.524 7.142 4.074 3.06-1.243 2.38-5.178 3.264-8.63.205-.83.069-1.38.476-1.933v.138c.953 1.933 1.904 3.797 2.789 5.73 2.108 3.383 5.78 6.904 8.841 9.252 1.633 1.242 2.925 3.382 4.966 4.142v-.208h-.137c-.408-.621-1.02-.897-1.564-1.38-1.224-1.243-2.585-2.762-3.536-4.143-2.857-3.866-5.374-8.146-7.618-12.565-1.088-2.14-2.04-4.487-2.924-6.627-.409-.83-.409-2.072-1.089-2.485-1.02 1.518-2.516 2.83-3.264 4.694-1.292 2.968-1.428 6.627-1.904 10.424-.273.07-.137 0-.273.14-2.176-.554-2.924-2.832-3.74-4.765-2.041-4.901-2.381-12.772-.613-18.433.477-1.45 2.517-6.006 1.701-7.387-.408-1.312-1.769-2.071-2.517-3.107-.884-1.312-1.836-2.968-2.448-4.418-1.633-3.866-2.449-8.147-4.217-12.013-.816-1.795-2.244-3.659-3.4-5.316-1.293-1.864-2.721-3.176-3.741-5.385-.34-.759-.817-2.002-.272-2.83.136-.553.407-.76.952-.898.884-.76 3.4.207 4.284.621 2.517 1.035 4.625 2.003 6.734 3.452.952.69 1.972 2.003 3.196 2.348h1.429c2.176.483 4.624.138 6.665.759 3.605 1.173 6.87 2.9 9.794 4.764 8.91 5.73 16.255 13.876 21.22 23.61.816 1.588 1.156 3.039 1.904 4.695 1.429 3.383 3.197 6.835 4.625 10.149 1.428 3.244 2.788 6.559 4.829 9.251 1.02 1.45 5.1 2.21 6.937 2.969 1.36.62 3.47 1.174 4.693 1.933 2.312 1.449 4.625 3.107 6.801 4.694 1.089.829 4.489 2.555 4.693 3.935"/><path d="M22.737 17.072c-1.156 0-1.972.139-2.788.345v.138h.136c.544 1.105 1.496 1.865 2.176 2.831.544 1.104 1.02 2.21 1.565 3.314.067-.07.135-.138.135-.138.953-.69 1.429-1.795 1.429-3.452-.409-.483-.477-.966-.817-1.45-.407-.69-1.292-1.035-1.836-1.588"/></g><defs><clipPath id="mysql-clip"><path fill="#fff" d="M0 0h100v100H0z"/></clipPath></defs></svg>`
    },
    {
      id: "redis",
      name: "Redis",
      category: "database",
      tag: "In-Memory Cache",
      url: "https://redis.io",
      icon: `<svg width="24" height="24" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 100 100"><path fill="#912626" d="M96.082 72.765C90.745 75.547 63.1 86.913 57.215 89.982c-5.886 3.069-9.156 3.039-13.805.816-4.65-2.222-34.07-14.106-39.37-16.64C1.393 72.894 0 71.825 0 70.816V60.707s38.3-8.338 44.484-10.556c6.183-2.218 8.328-2.298 13.59-.371S94.8 57.385 100 59.29l-.002 9.964c0 1-1.2 2.096-3.916 3.511"/><path fill="#c6302b" d="M96.08 62.717c-5.336 2.78-32.98 14.148-38.866 17.216-5.885 3.07-9.155 3.039-13.804.816-4.65-2.22-34.068-14.106-39.367-16.638-5.3-2.533-5.41-4.277-.205-6.315S38.3 44.28 44.484 42.06c6.183-2.217 8.328-2.298 13.59-.37s32.742 12.865 37.941 14.77c5.202 1.906 5.401 3.476.065 6.257"/><path fill="#912626" d="M96.082 56.41C90.745 59.192 63.1 70.56 57.215 73.628c-5.886 3.068-9.156 3.038-13.805.815-4.65-2.221-34.07-14.106-39.37-16.64C1.393 56.539 0 55.472 0 54.462v-10.11s38.3-8.337 44.484-10.555c6.183-2.219 8.328-2.3 13.59-.372S94.8 41.03 100 42.934l-.002 9.966c0 .998-1.2 2.095-3.916 3.51"/><path fill="#c6302b" d="M96.08 46.362C90.744 49.143 63.1 60.51 57.214 63.58c-5.885 3.068-9.155 3.038-13.804.815-4.65-2.22-34.068-14.106-39.367-16.638-5.3-2.532-5.41-4.276-.205-6.315S38.3 27.923 44.484 25.705s8.328-2.298 13.59-.37 32.742 12.864 37.941 14.77c5.202 1.906 5.401 3.476.065 6.257"/><path fill="#912626" d="M96.082 39.449c-5.337 2.78-32.982 14.148-38.867 17.218-5.886 3.068-9.156 3.038-13.805.815C38.76 55.26 9.34 43.375 4.04 40.843 1.393 39.576 0 38.51 0 37.5V27.39s38.3-8.336 44.484-10.554c6.183-2.219 8.328-2.299 13.59-.371S94.8 24.068 100 25.973l-.002 9.965c0 .999-1.2 2.095-3.916 3.51"/><path fill="#c6302b" d="M96.08 29.4c-5.336 2.782-32.98 14.15-38.866 17.217-5.885 3.068-9.155 3.038-13.804.817-4.65-2.223-34.068-14.107-39.367-16.64-5.3-2.532-5.41-4.276-.205-6.315C9.043 22.441 38.3 10.963 44.484 8.745s8.328-2.299 13.59-.37c5.262 1.927 32.742 12.864 37.941 14.77 5.202 1.904 5.401 3.474.065 6.256"/><path fill="#fff" d="m62.22 19.567-8.598.893-1.924 4.631-3.109-5.168-9.928-.892 7.408-2.671-2.223-4.101 6.936 2.712 6.538-2.14-1.767 4.24zM51.184 42.035 35.14 35.38l22.992-3.53zM28.938 22.142c6.787 0 12.29 2.132 12.29 4.763s-5.503 4.764-12.29 4.764-12.289-2.133-12.289-4.764c0-2.63 5.502-4.763 12.29-4.763"/><path fill="#621b1c" d="m72.38 20.833 13.609 5.378-13.596 5.372z"/><path fill="#9a2928" d="m57.326 26.789 15.055-5.956.012 10.75-1.477.578z"/></svg>`
    },
    {
      id: "graphql",
      name: "GraphQL",
      category: "backend",
      tag: "API Query",
      url: "https://graphql.org",
      icon: `<svg width="24" height="24" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 100 100"><path fill="#e535ab" fill-rule="evenodd" d="m58.973 11.444 20.534 11.857a9 9 0 0 1 2.02-1.599c4.259-2.448 9.69-.994 12.165 3.265 2.448 4.259.994 9.69-3.265 12.164a9 9 0 0 1-2.371.944v23.722c.822.2 1.612.516 2.346.938 4.284 2.474 5.738 7.906 3.264 12.165-2.448 4.258-7.906 5.712-12.165 3.264a8.8 8.8 0 0 1-2.2-1.787L58.89 88.161a9 9 0 0 1 .45 2.805c0 4.896-3.979 8.9-8.9 8.9a8.89 8.89 0 0 1-8.901-8.9c0-.875.126-1.72.36-2.518L21.37 76.595a9 9 0 0 1-1.991 1.57c-4.285 2.447-9.717.993-12.165-3.265-2.448-4.26-.994-9.691 3.264-12.165a9 9 0 0 1 2.346-.938V38.075a9 9 0 0 1-2.371-.944c-4.26-2.448-5.713-7.905-3.264-12.164 2.448-4.26 7.905-5.713 12.164-3.265.743.43 1.42.966 2.01 1.589l20.54-11.86a9 9 0 0 1-.363-2.53C41.54 3.978 45.518 0 50.44 0s8.9 3.978 8.9 8.9c0 .885-.128 1.739-.368 2.544m-2.14 3.653 20.584 11.885a8.9 8.9 0 0 0 .846 6.885 8.85 8.85 0 0 0 5.56 4.188v23.75q-.174.044-.345.092L56.594 15.335q.122-.117.24-.238m-12.541.244L17.408 61.9a9 9 0 0 0-.35-.093V38.054a8.85 8.85 0 0 0 5.56-4.187 8.9 8.9 0 0 0 .842-6.898l20.578-11.881q.124.129.254.253m8.635 2.109L79.804 64a8.9 8.9 0 0 0-2.505 4.345H23.582a9 9 0 0 0-.94-2.346 9 9 0 0 0-1.564-1.987l26.883-46.56c.806.232 1.64.35 2.48.348.862 0 1.697-.122 2.486-.35m4.095 67.52 20.45-11.807a9 9 0 0 1-.164-.584H23.57q-.043.174-.092.344l20.55 11.865a8.87 8.87 0 0 1 6.412-2.722 8.88 8.88 0 0 1 6.582 2.904" clip-rule="evenodd"/></svg>`
    },
    {
      id: "rest-api",
      name: "REST API",
      category: "backend",
      tag: "Web Services",
      url: "https://restfulapi.net",
      icon: `<svg width="24" height="24" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 100 100"><path fill="#4dabcf" d="m42.978 20.317-16.703-8.429L7.933 21.04l17.163 8.615zm7.663 3.868 17.516 8.846-18.17 9.121-17.188-8.627zm23.397-12.172 17.997 9.025-16.097 8.08-17.551-8.854zm-7.746-3.888L50.089 0 34.06 8l16.697 8.417zM53.625 77.892V100l19.627-9.794-.018-22.118zm19.6-17.525-.022-21.884-19.579 9.733v21.893zm23.56-4.098v22.195l-16.742 8.352-.013-22.093zm0-7.762v-21.75l-16.773 8.34.013 21.927z"/><path fill="#4c75cf" d="m46.696 48.215-13.218-6.65V70.29S17.306 35.887 15.813 32.796c-.192-.4-.987-.836-1.19-.944-2.914-1.521-11.408-5.82-11.408-5.82v50.763l11.75 6.299V56.548s15.999 30.739 16.163 31.078c.168.335 1.764 3.57 3.484 4.71 2.281 1.514 12.076 7.403 12.076 7.403z"/></svg>`
    },
    {
      id: "docker",
      name: "Docker",
      category: "devops",
      tag: "Containers",
      url: "https://www.docker.com",
      icon: `<svg width="24" height="24" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 100 100"><g fill="#2496ed" clip-path="url(#docker-clip)"><path d="M99.014 41.088c-.271-.215-2.803-2.127-8.142-2.127-1.41.006-2.817.127-4.207.362-1.034-7.083-6.89-10.537-7.153-10.692l-1.433-.827-.943 1.361a19.2 19.2 0 0 0-2.55 5.96c-.955 4.043-.374 7.84 1.68 11.087-2.48 1.382-6.459 1.723-7.264 1.753H3.131a3.13 3.13 0 0 0-3.127 3.113A47.4 47.4 0 0 0 2.89 68.004c2.27 5.951 5.645 10.334 10.037 13.017 4.922 3.014 12.918 4.736 21.982 4.736a65.6 65.6 0 0 0 12.207-1.106 51 51 0 0 0 15.932-5.787 43.8 43.8 0 0 0 10.872-8.9c5.22-5.908 8.328-12.488 10.64-18.335h.922c5.714 0 9.227-2.286 11.165-4.203a12.2 12.2 0 0 0 2.945-4.361l.409-1.197z"/><path d="M9.236 46.036h8.827a.77.77 0 0 0 .771-.771v-7.863a.77.77 0 0 0-.766-.775H9.236a.77.77 0 0 0-.77.771v7.867c0 .426.345.77.77.77m12.164.001h8.828a.77.77 0 0 0 .77-.771v-7.863a.77.77 0 0 0-.766-.775H21.4a.775.775 0 0 0-.775.775v7.863c.003.426.349.77.775.77m12.35.001h8.827a.77.77 0 0 0 .77-.771v-7.863a.77.77 0 0 0-.766-.775h-8.832a.77.77 0 0 0-.77.771v7.867c0 .426.345.77.77.77m12.204.001h8.827a.775.775 0 0 0 .775-.771v-7.863a.775.775 0 0 0-.775-.775h-8.827a.77.77 0 0 0-.771.771v7.867c0 .426.345.77.77.77M21.4 34.724h8.828a.775.775 0 0 0 .77-.775v-7.862a.77.77 0 0 0-.77-.771H21.4a.775.775 0 0 0-.776.77v7.863a.78.78 0 0 0 .776.775m12.35 0h8.827a.775.775 0 0 0 .77-.775v-7.862a.77.77 0 0 0-.77-.771H33.75a.77.77 0 0 0-.771.77v7.863c0 .426.344.773.77.775m12.204 0h8.827a.78.78 0 0 0 .775-.775v-7.862a.775.775 0 0 0-.775-.771h-8.827a.77.77 0 0 0-.771.77v7.863c0 .426.344.773.77.775m.001-11.316h8.827a.775.775 0 0 0 .775-.77V14.77a.775.775 0 0 0-.775-.77h-8.827a.77.77 0 0 0-.771.77v7.868c0 .425.345.77.77.77m12.311 22.628h8.827a.775.775 0 0 0 .775-.771v-7.863a.775.775 0 0 0-.775-.775h-8.827a.77.77 0 0 0-.77.771v7.867c0 .426.345.77.77.77"/></g><defs><clipPath id="docker-clip"><path fill="#fff" d="M0 0h100v100H0z"/></clipPath></defs></svg>`
    },
    {
      id: "kubernetes",
      name: "Kubernetes",
      category: "devops",
      tag: "Orchestration",
      url: "https://kubernetes.io",
      icon: `<svg width="24" height="24" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><g fill="#486bb3"><path d="M56.484 55.098c.37.27.82.43 1.31.43 1.2 0 2.18-.95 2.23-2.13l.05-.03.75-13.26c-.9.11-1.8.26-2.7.46-4.93 1.12-9.2 3.55-12.54 6.83l10.87 7.71.03-.01zM55.034 74.528a2.218 2.218 0 00-2.58-1.69l-.02-.03-13.05 2.21a26.15 26.15 0 0010.51 13.15l5.06-12.22-.04-.05c.17-.42.23-.89.12-1.37zM50.694 65.118c.44-.12.85-.38 1.16-.76.75-.94.62-2.29-.28-3.07l.01-.05-9.93-8.88a26.07 26.07 0 00-3.7 16.48l12.73-3.67.01-.05zM60.334 69.018l3.66 1.76 3.66-1.75.9-3.95-2.53-3.16h-4.06l-2.54 3.16zM67.934 53.348c.02.46.18.91.49 1.29.75.94 2.1 1.11 3.06.41l.04.02 10.8-7.66c-4.08-3.99-9.4-6.6-15.15-7.3l.75 13.24h.01zM75.514 72.778c-.17-.03-.34-.05-.51-.04-.29.01-.58.09-.85.22a2.23 2.23 0 00-1.08 2.89l-.02.02 5.11 12.34c4.93-3.14 8.61-7.83 10.54-13.24l-13.16-2.23-.03.04zM65.954 79.318a2.246 2.246 0 00-2.04-1.17c-.77.03-1.5.46-1.89 1.18h-.01l-6.42 11.6a26.16 26.16 0 0014.27.73c.88-.2 1.74-.44 2.57-.72l-6.43-11.63h-.05z"/><path d="M124.544 76.788l-10.44-45.33a8.012 8.012 0 00-4.37-5.43l-42.24-20.18a8.157 8.157 0 00-3.92-.78 8.15 8.15 0 00-3.1.78l-42.24 20.18a8.055 8.055 0 00-4.37 5.43l-10.41 45.34a7.92 7.92 0 001.1 6.14c.14.22.3.43.46.64l29.24 36.35a8.087 8.087 0 006.32 3.01l46.89-.01c2.46 0 4.78-1.11 6.32-3.01l29.23-36.36a7.981 7.981 0 001.53-6.77zm-16.07-.55c-.31 1.35-1.76 2.17-3.26 1.85-.01 0-.03 0-.04-.01-.02 0-.03-.01-.05-.02-.21-.05-.47-.09-.65-.14-.86-.23-1.49-.58-2.27-.88-1.67-.6-3.06-1.1-4.41-1.3-.69-.05-1.04.27-1.42.52-.18-.04-.75-.14-1.08-.19-2.42 7.61-7.58 14.21-14.57 18.33.12.29.33.91.42 1.02-.16.43-.4.83-.19 1.49.49 1.27 1.28 2.52 2.24 4.01.46.69.94 1.22 1.36 2.02.1.19.23.48.33.68.65 1.39.17 2.99-1.08 3.59-1.26.61-2.82-.03-3.5-1.43-.1-.2-.23-.46-.31-.65-.36-.82-.48-1.52-.73-2.32-.57-1.68-1.05-3.07-1.73-4.25-.39-.57-.86-.64-1.29-.78-.08-.14-.38-.69-.54-.97-1.4.53-2.84.97-4.34 1.31-6.56 1.49-13.13.89-18.99-1.37l-.57 1.04c-.43.11-.84.23-1.09.53-.92 1.1-1.29 2.86-1.96 4.54-.25.79-.37 1.5-.73 2.32-.08.19-.22.45-.31.64v.01l-.01.01c-.67 1.39-2.23 2.03-3.49 1.43-1.25-.6-1.72-2.2-1.08-3.59.1-.2.22-.49.32-.68.42-.79.89-1.33 1.36-2.02.96-1.5 1.8-2.84 2.29-4.11.12-.42-.06-1-.22-1.43l.46-1.1c-6.73-3.99-12.04-10.34-14.58-18.21l-1.1.19c-.3-.17-.89-.56-1.45-.51-1.35.2-2.74.7-4.41 1.3-.78.3-1.4.64-2.27.87-.18.05-.44.1-.65.15-.02 0-.03.01-.05.02-.01 0-.03 0-.04.01-1.5.32-2.95-.5-3.26-1.85-.31-1.35.65-2.72 2.14-3.08.01 0 .03-.01.04-.01.01 0 .01 0 .02-.01.21-.05.48-.12.68-.16.88-.17 1.6-.13 2.43-.19 1.77-.19 3.23-.34 4.53-.75.41-.17.81-.74 1.09-1.1l1.06-.31c-1.19-8.22.82-16.28 5.16-22.81l-.81-.72c-.05-.32-.12-1.04-.51-1.46-.99-.93-2.25-1.71-3.76-2.64-.72-.42-1.38-.69-2.1-1.23-.15-.11-.36-.29-.52-.42-.01-.01-.03-.02-.04-.03-1.21-.97-1.49-2.64-.62-3.73.49-.61 1.24-.92 2.01-.89.6.02 1.23.24 1.76.66.17.14.41.32.56.45.68.58 1.09 1.16 1.66 1.77 1.25 1.27 2.28 2.32 3.41 3.08.59.35 1.05.21 1.5.15.15.11.63.46.91.65 4.3-4.57 9.96-7.95 16.52-9.44 1.53-.35 3.05-.58 4.57-.7l.06-1.07c.34-.33.71-.79.82-1.31.11-1.36-.07-2.82-.28-4.59-.12-.82-.31-1.51-.35-2.4-.01-.18 0-.44.01-.65 0-.02-.01-.05-.01-.07 0-1.55 1.13-2.81 2.53-2.81s2.53 1.26 2.53 2.81c0 .22.01.52.01.72-.03.89-.23 1.58-.35 2.4-.21 1.76-.4 3.23-.29 4.59.1.68.5.95.83 1.26.01.18.04.79.06 1.13 8.04.71 15.5 4.39 20.99 10.14l.96-.69c.33.02 1.04.12 1.53-.17 1.13-.76 2.16-1.82 3.41-3.08.57-.61.99-1.18 1.67-1.77.15-.13.39-.31.56-.45 1.21-.97 2.9-.86 3.77.23s.59 2.76-.62 3.73c-.17.14-.39.33-.56.45-.72.53-1.38.8-2.1 1.23-1.51.93-2.77 1.71-3.76 2.64-.47.5-.43.98-.48 1.43-.14.13-.63.57-.9.8a32.75 32.75 0 014.74 10.95c.92 3.99 1.06 7.97.53 11.8l1.02.3c.18.26.56.89 1.09 1.1 1.3.41 2.76.56 4.53.75.83.07 1.55.03 2.43.19.21.04.52.12.73.17 1.5.37 2.45 1.74 2.14 3.09z"/><path d="M86.274 52.358l-9.88 8.84.01.03c-.34.3-.6.7-.71 1.18-.27 1.17.44 2.33 1.58 2.65l.01.05 12.79 3.68c.27-2.76.11-5.62-.55-8.48-.66-2.89-1.77-5.56-3.25-7.95z"/></g></svg>`
    },
    {
      id: "scikit-learn",
      name: "scikit-learn",
      category: "ai-ml",
      tag: "Machine Learning",
      url: "https://scikit-learn.org",
      icon: `<svg width="24" height="24" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 100 100"><path fill="#f89939" d="M76.704 68.852c12.21-12.204 14.242-29.97 4.53-39.672-9.71-9.703-27.476-7.672-39.687 4.531s-8.68 35.531-4.531 39.672c3.352 3.351 27.477 7.672 39.688-4.531"/><path fill="#3499cd" d="M26.594 51.219C19.508 44.14 9.196 42.96 3.563 48.586-2.07 54.219-.89 64.523 6.196 71.602c7.086 7.085 20.625 5.03 23.03 2.632 1.946-1.945 4.462-15.937-2.632-23.015"/><path fill="#fff" d="M96.735 66.938q-.68.001-.68-.828c0-.414.274-1.32.813-2.703q1.185-3.036 1.187-4.36 0-.798-.469-1.328a1.5 1.5 0 0 0-1.171-.531q-1.032-.002-2.368.968-1.334.971-3.593 3.5c.218-1.093.687-2.593 1.39-4.5l-3.367.649q-1.148 2.484-1.664 4.477c-.172.648-.297 1.32-.383 2-1.055 1.023-1.742 1.64-2.039 1.867a1.58 1.58 0 0 1-.953.336.88.88 0 0 1-.727-.344c-.18-.227-.265-.54-.265-.922q0-.62.234-1.43c.235-.808.5-1.554 1.04-3.047l1.28-3.53-1.257.054c-1.14 2.172-2.477 3.344-4.008 3.508.414-1.078.625-1.907.625-2.485q0-1.101-1.078-1.101c-.852 0-1.516.398-1.992 1.203q-.727 1.207-.727 2.273c0 1.067.398 1.211 1.188 1.563a18 18 0 0 1-1.72 2.14c-.741.735-1.32 1.297-1.742 1.664-.43.383-.828.57-1.187.57q-.844-.002-.844-1.187c0-.789.313-2.148.938-4.18l1.219-4.046h-.774l-2.82 1.562c-.461-1.054-1.266-1.586-2.414-1.586-.914 0-1.961.39-3.149 1.164a9.3 9.3 0 0 0-2.922 3.04 7.7 7.7 0 0 0-1.078 3.03c-1.062 1.063-1.86 1.75-2.39 2.071a3.37 3.37 0 0 1-1.742.492q-2.332 0-2.883-2.695 6.08-1.782 6.078-4.64c0-.72-.258-1.298-.774-1.743-.515-.445-1.203-.664-2.054-.664q-2.474 0-4.5 2.367c-1.227 1.43-1.89 3.016-2.008 4.758-1.117 1.102-1.961 1.828-2.508 2.18-.562.36-1.094.539-1.586.539q-.738 0-1.172-.703c-.297-.47-.445-1.102-.445-1.907q.002-.536.11-1.976 2.763-2.998 4.062-5.633 1.299-2.639 1.297-5.453 0-.995-.258-1.578-.258-.585-.656-.586a.8.8 0 0 0-.25.055l-3.508 1.296c-1.195 2.282-2.219 4.774-3.055 7.485-.836 2.703-1.258 5.023-1.258 6.953 0 1.289.297 2.312.907 3.078.601.766 1.398 1.148 2.382 1.148.86 0 1.758-.273 2.704-.82.945-.547 2.038-1.398 3.296-2.547 1.258-1.148 0-.015 0-.015.149.867.508 1.593 1.07 2.187.774.797 1.782 1.203 3.032 1.203 1.125 0 2.148-.273 3.078-.82.899-.524 1.906-1.344 3.031-2.43q.14 1.218.805 2.117.855 1.139 2.063 1.141c.804 0 1.632-.312 2.413-.937.782-.625 1.626-1.602 2.547-2.915q-.126 3.853 2.055 3.852c.578 0 1.188-.21 1.82-.633.633-.422 1.688-1.336 3.165-2.734q1.919-1.899 2.82-3.563a7.7 7.7 0 0 0 2.234-.734q-2.085 3.272-2.086 5.219c0 .703.196 1.289.578 1.758.383.468.86.71 1.422.71 1.227 0 2.969-1.101 5.219-3.28 0 .171-.016.335-.016.507 0 .61.055 1.531.149 2.773l3.055-.718q.002-1.24.039-1.977c.046-.656.14-1.375.273-2.156q.129-.692.633-1.313l.773-.898c.282-.328.555-.625.797-.883q.435-.456.773-.773c.258-.227.485-.414.68-.54.211-.124.383-.195.508-.195q.342 0 .344.446c0 .297-.219.984-.649 2.07q-1.218 3.036-1.218 4.516c0 .726.187 1.304.57 1.742.375.43.875.648 1.492.648 1.516 0 3.344-1.125 5.469-3.367v-1.586c-1.508 1.774-2.594 2.664-3.266 2.664zM45.75 60.46c.625-3.054 1.265-5.422 1.913-7.117s1.149-2.547 1.485-2.547c.156 0 .289.102.39.313.102.203.149.484.149.82 0 1.164-.36 2.547-1.094 4.164a17 17 0 0 1-2.843 4.367m9.21-.765c.555-.93 1.133-1.391 1.743-1.391.64 0 .968.445.968 1.328 0 1.79-1.18 3.008-3.539 3.672q-.001-2.227.828-3.61m13.657 4.57c-.813 1.57-1.688 2.351-2.602 2.351-.375 0-.687-.156-.93-.46q-.365-.46-.367-1.211c0-1.313.414-2.758 1.235-4.32q1.232-2.344 2.617-2.344c.383 0 .695.14.922.437.226.29.343.695.343 1.21 0 1.33-.406 2.774-1.218 4.345z"/><path fill="#000" d="M58.953 50.687c.118.164.172.375.172.625q0 .373-.21.688c-.141.21-.344.382-.618.5-.265.117-.57.18-.906.18-.563 0-.984-.118-1.281-.352q-.446-.35-.563-1.04l.727-.117c.039.29.156.516.336.664q.279.235.78.235.506-.002.75-.203a.6.6 0 0 0 .243-.485.44.44 0 0 0-.219-.39c-.101-.063-.351-.149-.75-.25-.539-.133-.906-.25-1.117-.352a1 1 0 0 1-.469-.414 1.15 1.15 0 0 1-.164-.578c0-.195.047-.367.133-.531s.211-.297.36-.407c.117-.086.265-.156.46-.21q.294-.084.633-.086.504-.002.89.148c.259.094.446.227.571.398.125.164.203.391.25.672l-.719.094a.8.8 0 0 0-.28-.523q-.233-.188-.665-.188-.506 0-.719.164c-.14.11-.218.242-.218.39q.001.141.086.259a.7.7 0 0 0 .28.195q.108.035.65.188.77.209 1.085.335c.203.086.367.22.485.383zm3.493 1.125a1 1 0 0 1-.72.266q-.539-.002-.866-.391c-.22-.258-.336-.687-.336-1.266 0-.578.117-.992.343-1.25.227-.257.532-.398.899-.398.242 0 .453.07.625.219.172.148.289.367.36.656l.71-.11c-.086-.437-.273-.773-.57-1.007q-.446-.352-1.149-.352c-.375 0-.71.086-1.03.266a1.58 1.58 0 0 0-.704.789q-.234.526-.234 1.226 0 1.081.539 1.657.541.576 1.422.578.703 0 1.195-.422c.32-.281.523-.672.602-1.164l-.72-.094c-.054.367-.171.633-.366.813zm1.71.766h.735v-4.313h-.735zm0-5.117h.735v-.844h-.735zm5.258.796h-.945l-1.734 1.758v-3.398H66v5.953h.735v-1.711l.515-.492 1.43 2.203h.906l-1.82-2.711zm.75-.796h.735v-.844h-.735zm0 5.117h.735v-4.313h-.735zm3.446-.657c-.133.016-.243.032-.32.032q-.167.002-.25-.055a.36.36 0 0 1-.126-.14c-.023-.063-.039-.196-.039-.4v-2.523h.735v-.57h-.735v-1.508l-.726.438v1.07h-.54v.57h.54v2.485q.001.657.086.86.094.21.304.327.222.127.617.125c.165 0 .344-.023.555-.062l-.11-.649z"/></svg>`
    },
    {
      id: "tensorflow",
      name: "TensorFlow",
      category: "ai-ml",
      tag: "Deep Learning",
      url: "https://www.tensorflow.org",
      icon: `<svg width="24" height="24" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 100 100"><path fill="#ff6f00" d="m48.086 100-17.063-9.906V31.68L5.32 46.53l.063-22.125L48.086 0zM51.922 0v100l17.062-9.906V61.96l12.883 7.445-.078-19.242-12.805-7.312V31.68L94.68 46.53l-.063-22.125z"/></svg>`
    },
    {
      id: "pytorch",
      name: "PyTorch",
      category: "ai-ml",
      tag: "Neural Networks",
      url: "https://pytorch.org",
      icon: `<svg width="24" height="24" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 100 100"><path fill="#EE4C2C" d="m75.5 31.799-6.6 6.6c10.8 10.8 10.8 28.2 0 38.8-10.8 10.8-28.2 10.8-38.8 0-10.8-10.8-10.8-28.2 0-38.8l17.1-17.1 2.4-2.4v-12.9l-25.8 25.8c-14.4 14.4-14.4 37.6 0 52s37.6 14.4 51.7 0c14.4-14.5 14.4-37.6 0-52"/><path fill="#EE4C2C" d="M62.6 30.198a4.8 4.8 0 1 0 0-9.6 4.8 4.8 0 0 0 0 9.6"/></svg>`
    },
    {
      id: "zapier",
      name: "Zapier",
      category: "enterprise",
      tag: "Automation",
      url: "https://zapier.com",
      icon: `<svg width="24" height="24" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 100 100"><path fill="#ff4f00" d="M77.083 66.667H22.917v12.5h54.166z"/><path fill="#ff4f00" d="M50 20v60M20 50h60" stroke="#ff4f00" stroke-width="12" stroke-linecap="round"/></svg>`
    },
    {
      id: "salesforce",
      name: "Salesforce",
      category: "enterprise",
      tag: "CRM & Cloud",
      url: "https://www.salesforce.com",
      icon: `<svg width="24" height="24" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 100 100"><path fill="#00a1e0" d="M41.414 24.564c3.11-3.235 7.43-5.243 12.219-5.243 6.36 0 11.906 3.547 14.86 8.813a20.55 20.55 0 0 1 8.398-1.79c11.468 0 20.765 9.384 20.765 20.946 0 11.57-9.297 20.953-20.766 20.953a21 21 0 0 1-4.093-.406c-2.602 4.64-7.563 7.773-13.25 7.773-2.383 0-4.633-.546-6.64-1.53-2.641 6.202-8.782 10.554-15.946 10.554-7.461 0-13.813-4.719-16.25-11.336a16 16 0 0 1-3.305.344c-8.883 0-16.078-7.274-16.078-16.243a16.26 16.26 0 0 1 8.04-14.07 18.5 18.5 0 0 1-1.54-7.43c0-10.32 8.375-18.687 18.71-18.687 6.063-.008 11.462 2.883 14.876 7.352"/></svg>`
    },
    {
      id: "sap",
      name: "SAP",
      category: "enterprise",
      tag: "ERP Solutions",
      url: "https://www.sap.com",
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="#008FD3"><path d="M0 4.5h12l12 15H0V4.5zm3.75 3.75v7.5h3.75c1.035 0 1.875-.84 1.875-1.875v-3.75c0-1.035-.84-1.875-1.875-1.875H3.75zm1.875 1.875h1.875v3.75H5.625v-3.75zm6.562-1.875v7.5h1.875v-7.5h-1.875zm3.75 0v7.5h3.75c1.035 0 1.875-.84 1.875-1.875v-3.75c0-1.035-.84-1.875-1.875-1.875h-3.75zm1.875 1.875h1.875v3.75h-1.875v-3.75z"/></svg>`
    },
    {
      id: "apple",
      name: "iOS (Apple)",
      category: "mobile",
      tag: "Native Mobile",
      url: "https://developer.apple.com",
      icon: `<svg width="24" height="24" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" fill="#FFFFFF"><path d="M97.905 67.885c.174 18.8 16.494 25.057 16.674 25.137-.138.44-2.607 8.916-8.597 17.669-5.178 7.568-10.553 15.108-19.018 15.266-8.318.152-10.993-4.934-20.504-4.934-9.508 0-12.479 4.776-20.354 5.086-8.172.31-14.395-8.185-19.616-15.724C15.822 94.961 7.669 66.8 18.616 47.791c5.438-9.44 15.158-15.417 25.707-15.571 8.024-.153 15.598 5.398 20.503 5.398 4.902 0 14.106-6.676 23.782-5.696 4.051.169 15.421 1.636 22.722 12.324-.587.365-13.566 7.921-13.425 23.639M82.272 21.719c4.338-5.251 7.258-12.563 6.462-19.836-6.254.251-13.816 4.167-18.301 9.416-4.02 4.647-7.54 12.087-6.591 19.216 6.971.54 14.091-3.542 18.43-8.796"/></svg>`
    },
    {
      id: "android",
      name: "Android",
      category: "mobile",
      tag: "Kotlin & Java",
      url: "https://developer.android.com",
      icon: `<svg width="24" height="24" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 100 100"><path fill="#3ddb85" d="M73.013 64.093a4.17 4.17 0 0 1-4.164-4.166 4.17 4.17 0 0 1 4.164-4.163 4.17 4.17 0 0 1 4.164 4.163 4.17 4.17 0 0 1-4.164 4.166m-46.026 0a4.17 4.17 0 0 1-4.163-4.166 4.17 4.17 0 0 1 4.163-4.163 4.17 4.17 0 0 1 4.164 4.163 4.17 4.17 0 0 1-4.164 4.166m47.52-25.083 8.321-14.414a1.733 1.733 0 0 0-1.947-2.537 1.73 1.73 0 0 0-1.052.806L71.404 37.46C64.96 34.52 57.723 32.88 50 32.88s-14.96 1.639-21.403 4.58l-8.426-14.596a1.733 1.733 0 0 0-3.172.418c-.119.443-.057.915.173 1.313l8.322 14.414C11.204 46.782 1.43 61.249 0 78.34h100c-1.431-17.09-11.205-31.559-25.494-39.33"/></svg>`
    },
    {
      id: "aws",
      name: "AWS (Amazon Web Services)",
      category: "cloud",
      tag: "Cloud Infrastructure",
      url: "https://aws.amazon.com",
      icon: `<svg width="24" height="24" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 100 100"><g clip-path="url(#aws-clip)"><path fill="#fff" d="M28.181 41.718c0 1.23.133 2.228.366 2.96.266.732.599 1.53 1.064 2.395.167.266.233.532.233.765 0 .332-.2.665-.632.998l-2.095 1.396c-.3.2-.599.3-.865.3-.332 0-.665-.166-.997-.466a10.3 10.3 0 0 1-1.198-1.563 26 26 0 0 1-1.03-1.962q-3.893 4.59-9.779 4.59c-2.794 0-5.022-.799-6.652-2.395S4.135 45.01 4.135 42.35c0-2.827.998-5.122 3.027-6.851s4.722-2.595 8.148-2.595c1.13 0 2.295.1 3.525.267 1.231.166 2.495.432 3.825.731v-2.428c0-2.527-.532-4.29-1.563-5.321-1.064-1.031-2.86-1.53-5.421-1.53-1.164 0-2.361.133-3.592.432-1.23.3-2.428.666-3.592 1.131a10 10 0 0 1-1.164.433c-.233.066-.4.1-.532.1-.466 0-.699-.333-.699-1.032v-1.63c0-.531.067-.93.233-1.163s.466-.466.931-.699q1.746-.898 4.191-1.497c1.63-.432 3.36-.631 5.188-.631 3.958 0 6.852.898 8.714 2.694 1.83 1.796 2.76 4.523 2.76 8.181v10.776zm-13.503 5.055c1.098 0 2.229-.2 3.426-.598 1.197-.4 2.261-1.131 3.16-2.129.532-.632.93-1.33 1.13-2.128s.333-1.763.333-2.894v-1.397a28 28 0 0 0-3.06-.565 25 25 0 0 0-3.126-.2c-2.229 0-3.858.433-4.956 1.33-1.098.899-1.63 2.163-1.63 3.825 0 1.564.4 2.728 1.23 3.526.8.831 1.963 1.23 3.493 1.23m26.707 3.592c-.599 0-.998-.1-1.264-.332-.266-.2-.499-.665-.698-1.297l-7.816-25.71c-.2-.665-.3-1.097-.3-1.33 0-.532.267-.831.799-.831h3.26c.631 0 1.063.1 1.296.332.266.2.466.666.666 1.297l5.587 22.018 5.188-22.018c.167-.665.366-1.097.632-1.297s.732-.332 1.33-.332h2.661c.632 0 1.065.1 1.33.332.267.2.5.666.633 1.297l5.255 22.284 5.753-22.284c.2-.665.433-1.097.665-1.297.267-.2.699-.332 1.298-.332h3.093c.532 0 .831.266.831.831 0 .166-.033.333-.066.532-.034.2-.1.466-.233.832L63.27 48.769q-.3.998-.699 1.297c-.266.2-.698.333-1.264.333h-2.86c-.632 0-1.064-.1-1.33-.333-.267-.233-.5-.665-.632-1.33L51.33 27.284l-5.122 21.419c-.167.665-.366 1.097-.632 1.33s-.732.332-1.33.332zm42.738.898c-1.73 0-3.46-.2-5.122-.598-1.663-.4-2.96-.832-3.825-1.33-.532-.3-.898-.633-1.03-.932-.134-.3-.2-.632-.2-.931v-1.696c0-.699.266-1.031.765-1.031q.3 0 .598.1c.2.066.5.199.832.332a18 18 0 0 0 3.658 1.164c1.33.266 2.628.4 3.958.4 2.095 0 3.725-.367 4.856-1.098s1.73-1.796 1.73-3.16c0-.931-.3-1.696-.899-2.328-.598-.632-1.73-1.197-3.359-1.73l-4.822-1.496c-2.428-.765-4.224-1.896-5.322-3.393-1.097-1.463-1.663-3.093-1.663-4.822q0-2.096.898-3.692a8.55 8.55 0 0 1 2.395-2.727c.998-.765 2.128-1.33 3.459-1.73S83.757 20 85.22 20c.732 0 1.497.033 2.229.133.765.1 1.463.233 2.162.366.665.166 1.297.332 1.895.532q.899.3 1.397.599c.466.266.798.532.998.831q.3.399.3 1.098v1.563c0 .698-.267 1.064-.766 1.064-.266 0-.698-.133-1.264-.399q-2.843-1.297-6.385-1.297c-1.896 0-3.393.3-4.424.931-1.03.632-1.563 1.597-1.563 2.96 0 .931.333 1.73.998 2.362s1.896 1.264 3.658 1.829l4.723 1.497c2.395.764 4.124 1.829 5.155 3.192s1.53 2.927 1.53 4.657c0 1.43-.3 2.727-.864 3.858-.6 1.13-1.397 2.128-2.428 2.926-1.031.832-2.262 1.43-3.692 1.863-1.497.466-3.06.698-4.756.698"/><path fill="#f90" fill-rule="evenodd" d="M90.409 67.427C79.466 75.51 63.569 79.8 49.899 79.8c-19.157 0-36.418-7.085-49.456-18.858-1.03-.932-.1-2.195 1.131-1.464 14.102 8.182 31.496 13.138 49.49 13.138 12.139 0 25.476-2.528 37.748-7.716 1.83-.832 3.393 1.197 1.597 2.527" clip-rule="evenodd"/><path fill="#f90" fill-rule="evenodd" d="M94.965 62.239c-1.397-1.796-9.246-.865-12.804-.433-1.065.134-1.231-.798-.267-1.496 6.253-4.39 16.53-3.127 17.727-1.663 1.198 1.497-.332 11.774-6.186 16.696-.898.765-1.762.366-1.363-.632 1.33-3.293 4.29-10.71 2.893-12.472" clip-rule="evenodd"/></g><defs><clipPath id="aws-clip"><path fill="#fff" d="M0 0h100v100H0z"/></clipPath></defs></svg>`
    },
    {
      id: "vercel",
      name: "Vercel",
      category: "cloud",
      tag: "Cloud Deployment",
      url: "https://vercel.com",
      icon: `<svg width="24" height="24" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 100 100"><path fill="#fff" fill-rule="evenodd" d="M100 93.957 50 7 0 93.957z" clip-rule="evenodd"/></svg>`
    },
    {
      id: "github",
      name: "GitHub",
      category: "devops",
      tag: "Code & CI/CD",
      url: "https://github.com",
      icon: `<svg width="24" height="24" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><g fill="#FFFFFF"><path fill-rule="evenodd" clip-rule="evenodd" d="M64 5.103c-33.347 0-60.388 27.035-60.388 60.388 0 26.682 17.303 49.317 41.297 57.303 3.017.56 4.125-1.31 4.125-2.905 0-1.44-.056-6.197-.082-11.243-16.8 3.653-20.345-7.125-20.345-7.125-2.747-6.98-6.705-8.836-6.705-8.836-5.48-3.748.413-3.67.413-3.67 6.063.425 9.257 6.223 9.257 6.223 5.386 9.23 14.127 6.562 17.573 5.02.542-3.903 2.107-6.568 3.834-8.076-13.413-1.525-27.514-6.704-27.514-29.843 0-6.593 2.36-11.98 6.223-16.21-.628-1.52-2.695-7.662.584-15.98 0 0 5.07-1.623 16.61 6.19C53.7 35 58.867 34.327 64 34.304c5.13.023 10.3.694 15.127 2.033 11.526-7.813 16.59-6.19 16.59-6.19 3.287 8.317 1.22 14.46.593 15.98 3.872 4.23 6.215 9.617 6.215 16.21 0 23.194-14.127 28.3-27.574 29.796 2.167 1.874 4.097 5.55 4.097 11.183 0 8.08-.07 14.583-.07 16.572 0 1.607 1.088 3.49 4.148 2.897 23.98-7.994 41.263-30.622 41.263-57.294C124.388 32.14 97.35 5.104 64 5.104z"/><path d="M26.484 91.806c-.133.3-.605.39-1.035.185-.44-.196-.685-.605-.543-.906.13-.31.603-.395 1.04-.188.44.197.69.61.537.91zm2.446 2.729c-.287.267-.85.143-1.232-.28-.396-.42-.47-.983-.177-1.254.298-.266.844-.14 1.24.28.394.426.472.984.17 1.255zM31.312 98.012c-.37.258-.976.017-1.35-.52-.37-.538-.37-1.183.01-1.44.373-.258.97-.025 1.35.507.368.545.368 1.19-.01 1.452zm3.261 3.361c-.33.365-1.036.267-1.552-.23-.527-.487-.674-1.18-.343-1.544.336-.366 1.045-.264 1.564.23.527.486.686 1.18.333 1.543zm4.5 1.951c-.147.473-.825.688-1.51.486-.683-.207-1.13-.76-.99-1.238.14-.477.823-.7 1.512-.485.683.206 1.13.756.988 1.237zm4.943.361c.017.498-.563.91-1.28.92-.723.017-1.308-.387-1.315-.877 0-.503.568-.91 1.29-.924.717-.013 1.306.387 1.306.88zm4.598-.782c.086.485-.413.984-1.126 1.117-.7.13-1.35-.172-1.44-.653-.086-.498.422-.997 1.122-1.126.714-.123 1.354.17 1.444.663zm0 0"/></g></svg>`
    }
  ],

  services: [
    {
      "id": "data-analytics",
      "division": "Division 01",
      "icon": "<svg width=\"30\" height=\"30\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 3v18h18\"/><path d=\"m19 9-5 5-4-4-3 3\"/></svg>",
      "title": "Data Analytics & Business Intelligence",
      "subtitle": "Unified cloud data setup, automated ETL pipelines, and clear executive reporting dashboards.",
      "description": "We build clean data warehouses, automated ETL pipelines, and interactive dashboards that turn scattered business records into clear, reliable reporting.",
      "tags": ["Python & SQL", "Snowflake / BigQuery", "dbt & Airflow", "Executive Dashboards", "ClickHouse", "PostgreSQL"],
      "badge": "Data Setup",
      "timeline": "Milestone-Based Sprints",
      "bestFor": "Enterprises, B2B SaaS & Growth Brands seeking a clean, unified reporting hub.",
      "overview": "We unify scattered business databases into automated ETL pipelines and fast executive dashboards."
    },
    {
      "id": "ai-automation",
      "division": "Division 02",
      "icon": "<svg width=\"30\" height=\"30\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m9 12 2 2 4-4\"/></svg>",
      "title": "AI & Intelligent Automation",
      "subtitle": "Practical AI copilots, private RAG knowledge search, and automated business workflows.",
      "description": "We build custom AI assistants, structured document extraction pipelines, and workflow automations connecting language models securely with your business tools.",
      "tags": ["AI Copilots", "Private RAG", "LangChain & Python", "Document Parsing", "FastAPI", "Vector Search"],
      "badge": "AI Workflows",
      "timeline": "Milestone-Based Sprints",
      "bestFor": "Businesses seeking to reduce repetitive manual tasks with practical, schema-validated AI workflows.",
      "overview": "We integrate private RAG pipelines and schema-validated AI workflows tailored to your business data."
    },
    {
      "id": "software-web",
      "division": "Division 03",
      "icon": "<svg width=\"30\" height=\"30\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect width=\"20\" height=\"14\" x=\"2\" y=\"3\" rx=\"2\"/><line x1=\"8\" x2=\"16\" y1=\"21\" y2=\"21\"/><line x1=\"12\" x2=\"12\" y1=\"17\" y2=\"21\"/><polyline points=\"7 8 10 10 7 12\"/><line x1=\"13\" x2=\"17\" y1=\"12\" x2=\"17\" y2=\"12\"/></svg>",
      "title": "Software & Custom Web Development",
      "subtitle": "We develop scalable web applications, business portals, ERP systems, CRM solutions, and mobile apps tailored to your business needs.",
      "description": "We develop scalable web applications, business portals, ERP systems, CRM solutions, and high-converting modern websites tailored to your exact business needs.",
      "tags": ["React 19 / Next.js", "Node.js", "Enterprise Portals", "Custom ERP / CRM", "TypeScript", "Tailwind CSS"],
      "badge": "Full-Stack",
      "timeline": "Milestone-Based Sprints",
      "bestFor": "Businesses, Startups & Enterprises needing reliable, secure, and scalable custom web applications.",
      "overview": "Our software development services encompass everything from corporate web portals to complex institutional ERP systems."
    },
    {
      "id": "cloud-devops",
      "division": "Division 04",
      "icon": "<svg width=\"30\" height=\"30\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z\"/><polyline points=\"12 12 12 16 14 14\"/></svg>",
      "title": "Cloud & DevOps Engineering",
      "subtitle": "Scalable cloud setup, automated CI/CD deployment pipelines, container orchestration, and server reliability.",
      "description": "We design scalable cloud setup, automated CI/CD pipelines, and server reliability workflows that reduce manual server maintenance and keep deployments smooth.",
      "tags": ["AWS / GCP Cloud", "Docker & Kubernetes", "Terraform IaC", "GitHub Actions CI/CD", "Cost Optimization", "Server Reliability"],
      "badge": "Cloud Setup",
      "timeline": "Milestone-Based Sprints",
      "bestFor": "Growing platforms needing scalable cloud setup, automated CI/CD deployments, and dependable server reliability.",
      "overview": "We build scalable cloud setup, automated CI/CD pipelines, and reliable server infrastructure tailored to your applications."
    },
    {
      "id": "cybersecurity-defense",
      "division": "Division 05",
      "icon": "<svg width=\"30\" height=\"30\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z\"/><path d=\"m9 12 2 2 4-4\"/></svg>",
      "title": "Cybersecurity & Digital Defense",
      "subtitle": "Shield digital applications, server infrastructure, and customer records with zero-trust architecture, penetration testing, and security audits.",
      "description": "We engineer advanced cybersecurity frameworks and resilient cloud defense systems, combining proactive threat detection, penetration testing, and zero-trust architectures.",
      "tags": ["OWASP Top 10", "Penetration Testing", "Cloudflare WAF", "Zero-Trust IAM", "SSL/TLS 1.3", "Vulnerability Audits"],
      "badge": "Zero-Trust",
      "timeline": "Milestone-Based Sprints",
      "bestFor": "Enterprises, FinTechs & SaaS platforms requiring rigorous data protection and compliance readiness.",
      "overview": "We test your systems, fix vulnerabilities, configure automated firewalls, and ensure your customer data is safe."
    }
  ],
  projects: [
    {
      id: "guardian-angel",
      title: "Guardian Angel — Intelligent Personal Safety Ecosystem",
      category: "ai-automation",
      categoryLabel: "AI + IoT + Mobile Safety",
      thumbnail: "assets/images/showcase/guardian-angel.webp",
      summary: "Personal safety mobile application prototype unifying emergency SOS countdowns, trusted safety circles, voice triggers, journey check-ins, and future Bluetooth wearable hardware.",
      metrics: [
        { value: "React 19", label: "Frontend Stack" },
        { value: "Capacitor", label: "Mobile Runtime" },
        { value: "Prototype", label: "Project Status" }
      ],
      techStack: ["React 19", "Vite 7", "Capacitor", "React Context API", "SafetyContext.jsx", "Android", "Bluetooth IoT (Roadmap)"],
      caseStudy: {
        client: "Personal Safety & Connected Mobility Prototype (Android / IoT Roadmap)",
        challenge: "Traditional personal safety apps rely solely on manual SOS button presses without context on the user's active journey, trusted contacts, configurable safety scenarios, or incident history.",
        solution: "Built a unified safety ecosystem with a Smart Safety Dashboard (risk score & status), Emergency SOS with cancellation countdown, Trusted Safety Circle management, voice trigger phrases, journey check-ins, and a roadmap for a Bluetooth Smart Band with physical SOS and fall detection.",
        keyFeatures: [
          "Smart Safety Dashboard displaying live safety status, risk score interface, and monitoring overview",
          "Emergency SOS workflow with configurable countdown and accidental-activation cancellation",
          "Trusted Safety Circle for organizing emergency contacts and automated alert routing",
          "Voice Safety triggers, configurable safety scenarios, and structured incident history",
          "Dark/light theme support and multilingual direction (English, Hindi, Marathi)"
        ],
        results: "Working mobile application prototype (React 19 + Vite 7 + Capacitor) with AI risk scoring, sensor fusion, offline queued alerts, and BLE wearable integration on the active roadmap."
      }
    },
    {
      id: "ruvi",
      title: "RUVI — Personal Intelligence & Action Platform",
      category: "ai-automation",
      categoryLabel: "AI Agents & Workflow Automation",
      thumbnail: "assets/images/showcase/ruvi.webp",
      summary: "Modular personal intelligence platform unifying opportunity discovery, email/calendar tracking, research, and approval-based workflow execution via n8n, FastAPI, PostgreSQL, and OpenRouter.",
      metrics: [
        { value: "9 Modules", label: "System Design" },
        { value: "n8n + API", label: "Orchestration" },
        { value: "In Dev", label: "Project Status" }
      ],
      techStack: ["n8n", "FastAPI", "PostgreSQL", "OpenRouter", "Python", "Google Apps Script"],
      caseStudy: {
        client: "Personal Intelligence & Automated Workflow System",
        challenge: "Managing emails, calendars, internships, hackathons, scholarships, research notes, and deadlines across disconnected tools creates constant manual overhead and missed opportunities.",
        solution: "Architected a modular system (ME, CAREER, GROWTH, RADAR, Research, Time, Inbox, Documents, Watchtower) where n8n orchestrates external ingestion, OpenRouter handles classification and extraction, FastAPI enforces domain logic, and PostgreSQL stores persistent personal context.",
        keyFeatures: [
          "Opportunity Discovery Engine scanning internships, hackathons, fellowships, scholarships, conferences, and jobs",
          "Clear separation between n8n workflow orchestration and FastAPI domain APIs",
          "Persistent PostgreSQL context layer for profile memory, applications, and reminders",
          "Approval-based action workflows for outreach, scheduling, and document tracking"
        ],
        results: "Modular platform under active development with core orchestration, schema architecture, and opportunity-classification pipelines defined."
      }
    },
    {
      id: "qubit",
      title: "Qubit — Digital Engineering Agency Platform",
      category: "web-platform",
      categoryLabel: "Web Architecture & Agency UI",
      thumbnail: "assets/images/showcase/qubit.webp",
      summary: "Multi-page digital engineering agency website (distinct from QubitHRS) featuring service showcases, industry views, interactive portfolio filtering, theme switching, and GitHub Pages automation.",
      liveUrl: "https://github.com/Rush1618/Qubit",
      metrics: [
        { value: "Multi-Page", label: "Web Architecture" },
        { value: "Node.js", label: "Local Server" },
        { value: "GitHub", label: "Open Repository" }
      ],
      techStack: ["HTML5", "CSS3", "JavaScript", "Node.js", "GitHub Actions", "GitHub Pages"],
      caseStudy: {
        client: "Qubit Agency Web Platform (Origin: DeTech Studio -> Qubit, separate from QubitHRS)",
        challenge: "A digital engineering brand needs a structured multi-page web architecture with interactive filtering, motion, and automated deployment while keeping factual capabilities distinct from template placeholders.",
        solution: "Engineered a responsive multi-page site covering services, industries, portfolio filtering, company info, and contact workflows, backed by a lightweight Node.js server and GitHub Actions Pages deployment.",
        keyFeatures: [
          "Dedicated multi-page architecture for services, industries, portfolio, about, and contact",
          "Interactive portfolio category filtering, smooth animations, and theme switcher",
          "Lightweight Node.js development server paired with GitHub Pages CI/CD workflow",
          "Clean frontend separation of HTML, CSS, and modular JavaScript"
        ],
        results: "Published website repository on GitHub (Rush1618/Qubit) serving as a structured multi-page web engineering codebase."
      }
    },
    {
      id: "argus-vision",
      title: "Argus Vision — ESP32-S3 TinyML Visual Defect Detection",
      category: "embedded-iot",
      categoryLabel: "Embedded AI & TinyML",
      thumbnail: "assets/images/showcase/argus-vision.webp",
      summary: "Low-cost embedded computer vision system exploring on-device TinyML defect classification on ESP32-S3 and camera modules without cloud inference or expensive industrial hardware.",
      metrics: [
        { value: "ESP32-S3", label: "Edge Target" },
        { value: "TinyML", label: "On-Device AI" },
        { value: "Prototype", label: "Project Status" }
      ],
      techStack: ["ESP32-S3", "ESP32-CAM", "TinyML", "Computer Vision", "Embedded C/C++", "OLED Display"],
      caseStudy: {
        client: "Low-Cost Embedded Visual Inspection Research (~₹1,500–₹2,000 Target BOM)",
        challenge: "Traditional industrial visual inspection relies on costly cameras, dedicated PCs, or cloud round-trips, placing automated quality checks out of reach for small workshops and educational labs.",
        solution: "Designed an edge-AI inspection pipeline using an ESP32-S3 and OV2640/ESP32-CAM module to capture images, run quantized TinyML defect classification locally, and output status to a 1.3-inch OLED and serial logs.",
        keyFeatures: [
          "On-device image capture and preprocessing on ESP32-S3 microcontroller hardware",
          "Lightweight quantized TinyML classification model for normal vs. defective parts",
          "Local status reporting via 1.3-inch OLED display, audio feedback, and serial logging",
          "Zero cloud dependency for low-latency, offline-capable inspection"
        ],
        results: "Hardware architecture, component BOM, and TinyML dataset-to-deployment workflow established for affordable edge visual inspection."
      }
    },
    {
      id: "exam-engine",
      title: "Exam Engine — Structured Assessment & Testing Platform",
      category: "web-platform",
      categoryLabel: "Web Application & Assessment",
      thumbnail: "assets/images/showcase/exam-engine.webp",
      summary: "Timed online examination and assessment delivery engine built for structured question banks, deterministic scoring, session state management, and clean candidate workflows.",
      metrics: [
        { value: "Timed", label: "Session Control" },
        { value: "Automated", label: "Score Engine" },
        { value: "Active", label: "Engineering Build" }
      ],
      techStack: ["JavaScript", "Node.js", "HTML5", "CSS3", "Assessment Logic"],
      caseStudy: {
        client: "Web-Based Examination & Evaluation Tooling",
        challenge: "Ad-hoc quiz forms lack strict session timing, structured question navigation, and deterministic result calculation needed for formal practice and screening tests.",
        solution: "Built a dedicated examination engine separating question bank data, timed test execution, response tracking, and automated evaluation into a fast, distraction-free web interface.",
        keyFeatures: [
          "Structured question bank rendering with clean navigation and response state tracking",
          "Countdown session timer with automatic submission on expiry",
          "Deterministic client/server scoring logic and instant result breakdown",
          "Responsive layout engineered for distraction-free test taking"
        ],
        results: "Core assessment workflow implemented with modular question rendering, timing controls, and automated evaluation."
      }
    },
    {
      id: "personal-event-tracker",
      title: "Personal Event Tracker — Milestone & Schedule Organizer",
      category: "web-platform",
      categoryLabel: "Productivity & Web Utility",
      thumbnail: "assets/images/showcase/personal-event-tracker.webp",
      summary: "Lightweight web utility for tracking personal events, deadlines, countdowns, and recurring milestones without the clutter of enterprise calendar suites.",
      metrics: [
        { value: "Zero-Bloat", label: "UX Focus" },
        { value: "Instant", label: "Client State" },
        { value: "Utility", label: "Project Type" }
      ],
      techStack: ["JavaScript", "HTML5", "CSS3", "Web Storage API"],
      caseStudy: {
        client: "Personal Productivity & Milestone Tracking Web App",
        challenge: "Full calendar suites bury high-priority personal milestones and upcoming deadlines under meeting invites and complex scheduling views.",
        solution: "Created a focused event tracker that surfaces upcoming dates, category tags, and countdown visibility in a fast, persistent browser-based interface.",
        keyFeatures: [
          "Create, categorize, and manage personal events and key deadlines",
          "Immediate timeline and countdown visibility for upcoming commitments",
          "Lightweight client-side persistence with fast load and zero account friction"
        ],
        results: "Clean, responsive personal scheduling utility focused on clarity and fast daily check-ins."
      }
    },
    {
      id: "prompt-pirates",
      title: "Prompt Pirates — Structured AI Prompt Engineering Toolkit",
      category: "ai-automation",
      categoryLabel: "AI Tooling & Prompt Ops",
      thumbnail: "assets/images/showcase/prompt-pirates.webp",
      summary: "Prompt engineering workspace for structuring, organizing, testing, and reusing multi-step LLM prompts with consistent variables and output formats.",
      metrics: [
        { value: "Modular", label: "Prompt Library" },
        { value: "LLM Ops", label: "Workflow Focus" },
        { value: "Active", label: "AI Tooling" }
      ],
      techStack: ["JavaScript", "LLM Prompt Engineering", "HTML5", "CSS3"],
      caseStudy: {
        client: "AI Workflow & Prompt Management Toolkit",
        challenge: "Effective prompts are routinely lost across chat histories or rewritten from scratch, leading to inconsistent model behavior across engineering and content tasks.",
        solution: "Developed a structured prompt library and testing interface for categorizing reusable templates, parameter placeholders, and task-specific system instructions.",
        keyFeatures: [
          "Categorized repository of reusable prompt templates for coding, research, and automation",
          "Parameterized prompt structure for repeatable inputs and predictable outputs",
          "Fast search and copy workflows designed for daily AI-assisted engineering"
        ],
        results: "Streamlined prompt reuse and iteration across daily LLM workflows."
      }
    }
  ],

  testimonials: [],

  faqs: [
    {
      q: "What is your typical project timeline?",
      a: "Timelines are determined based on the specific architectural scope and features required. We structure all engineering into clear, milestone-driven sprints with a transparent deliverable calendar established prior to kickoff."
    },
    {
      q: "How does the payment and contract structure work?",
      a: "We work on a transparent milestone model: typically 50% upfront to reserve the sprint and 50% upon final sign-off and deployment (or 33% / 33% / 34% for larger projects). Invoices and contracts are provided."
    },
    {
      q: "Does our organization receive 100% full intellectual property (IP) and source code ownership?",
      a: "Yes, 100%! Upon final payment, all source code, design assets, GitHub repositories, and database schemas are completely transferred to your ownership with zero vendor lock-in."
    },
    {
      q: "What happens if we need bug fixes, updates, or scaling after launch?",
      a: "Projects include a scoped post-launch bugfix support window as defined in the SOW (typically 14 to 30 days). Ongoing maintenance, new features, or retainer hours are available as separate support packages."
    },
    {
      q: "Can you work with our existing codebase or API?",
      a: "Yes. Our engineers routinely audit, refactor, and scale existing codebases (React, Next.js, Node.js, Python, Go), and integrate REST, GraphQL, and microservice APIs cleanly with zero operational downtime."
    }
  ]
};

// Export to window for vanilla JS modularity & module for test environments
if (typeof window !== 'undefined') {
  window.PORTFOLIO_DATA = PORTFOLIO_DATA;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = PORTFOLIO_DATA;
}





