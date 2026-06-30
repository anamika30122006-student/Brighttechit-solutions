import { useState } from "react";
import { Sparkles, ArrowRight } from "lucide-react";

const getIcon = (name) => {
  switch (name) {
    case "Vite Engine":
      return (
        <svg viewBox="0 0 410 404" className="w-8 h-8 flex-shrink-0" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="vite-a" x1="19.3%" y1="13.9%" x2="57.7%" y2="83.8%">
              <stop offset="0%" stopColor="#BD34FE"/>
              <stop offset="100%" stopColor="#41D1FF"/>
            </linearGradient>
            <linearGradient id="vite-b" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#FFD757"/>
              <stop offset="100%" stopColor="#FF5D01"/>
            </linearGradient>
          </defs>
          <path d="M389.2 60.1c-2.2 0-4.3 1.1-5.5 3L186.2 390.6c-1.6 2.7-5.5 2.7-7.1 0L10.3 71.9c-1.5-2.5-.7-5.8 1.8-7.3l18.4-10.7c2.5-1.5 5.8-.7 7.3 1.8L182.7 301c1.6 2.7 5.5 2.7 7.1 0L331 46.1c1.5-2.5 4.8-3.3 7.3-1.8l47.1 27.5c2.3 1.3 3.8 3.8 3.8 6.5v19.4c0 2.2-1.1 4.3-3 5.5z" fill="url(#vite-a)"/>
          <path d="M224.2 13.9c-2.3-4-7.9-4.2-10.4-.4l-191 289c-2 3 0 7.1 3.7 7.2l201.2 5c2.4.1 4.4-1.6 4.7-4l24-177.3c.3-2.4-.9-4.7-3-5.8z" fill="url(#vite-b)"/>
        </svg>
      );
    case "React 19 & Next.js":
    case "React Native":
      return (
        <svg viewBox="-11.5 -10.23174 23 20.46348" className="w-8 h-8 flex-shrink-0 animate-[spin_20s_linear_infinite]" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="0" cy="0" r="2.05" fill="#61dafb"/>
          <g stroke="#61dafb" strokeWidth="1.2" fill="none">
            <ellipse rx="11" ry="4.2"/>
            <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
            <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
          </g>
        </svg>
      );
    case "Node.js & Fastify":
      return (
        <svg viewBox="0 0 32 32" className="w-8 h-8 flex-shrink-0" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M16 2L4 9v14l12 7 12-7V9L16 2zm10.5 19.8L16 27.9l-10.5-6.1V10.2L16 4.1l10.5 6.1v11.6z" fill="#339933"/>
          <path d="M16 8l8 4.6v9.2L16 26.5l-8-4.6V12.6L16 8z" fill="#66CC33"/>
        </svg>
      );
    case "Tailwind CSS v4":
      return (
        <svg viewBox="0 0 24 24" className="w-8 h-8 flex-shrink-0" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.002 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C7.666 17.818 9.027 19 12.002 19c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" fill="#38BDF8"/>
        </svg>
      );
    case "Flutter Framework":
      return (
        <svg viewBox="0 0 24 24" className="w-8 h-8 flex-shrink-0" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M13.55 2.15 4.54 11.15l3.23 3.23 12.23-12.23z" fill="#02569B"/>
          <path d="M13.55 10.16 9 14.71l4.55 4.54h6.45L15.45 14.7l4.55-4.54z" fill="#0175C2"/>
          <path d="M13.55 19.25l-2.27 2.27 2.27 2.27h6.45l-4.55-4.54z" fill="#0175C2"/>
          <path d="M13.55 19.25 15.82 17l4.17 4.17H13.55z" fill="#13B9FD"/>
        </svg>
      );
    case "Firebase Suites":
      return (
        <svg viewBox="0 0 115 160" className="w-8 h-8 flex-shrink-0" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M14.8 119.5L61.2 16.5C62.7 13.2 67.3 13.2 68.8 16.5L115.2 119.5L62.7 149.2C61.2 150.1 58.8 150.1 57.3 149.2L14.8 119.5Z" fill="#FFCA28"/>
          <path d="M14.8 119.5L61.2 16.5C62.7 13.2 67.3 13.2 68.8 16.5L78.1 36.8L14.8 119.5Z" fill="#F57C00"/>
          <path d="M14.8 119.5L1.6 44.5C0.8 39.9 5.8 36.8 9.5 39.6L68.8 84L14.8 119.5Z" fill="#FF8F00"/>
          <path d="M14.8 119.5L115.2 119.5L68.8 84L14.8 119.5Z" fill="#FFA000"/>
          <path d="M113.6 119.5L100.4 44.5C99.6 39.9 94.6 36.8 90.9 39.6L68.8 84L113.6 119.5Z" fill="#FFCA28"/>
        </svg>
      );
    case "Swift & Kotlin Modules":
      return (
        <div className="flex gap-1.5 flex-shrink-0 items-center">
          <svg viewBox="0 0 128 128" className="w-7 h-7" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M117.8 85.3C105.3 103.8 81.3 118 49.3 118c-30.8 0-41.3-10.5-41.3-10.5S32 103.8 45.5 90c-26.8-2-41-17.5-41-17.5s20 6.5 35-1.5c-35-15.5-35.5-49.5-35.5-49.5S17 32 30 33.5C21.8 17.5 39.3 2 39.3 2S40 18 53.5 28C65.5 19.3 84.5 8.5 107.5 8.5c-20 18.5-23.5 31-23.5 31s17.5-3.5 29.8 1.8c-28.8 8.8-33 30.2-33 30.2s19.8-12 37-9.5c-15.5 10.2-18 24.2-18 24.2s11-7.2 20.5-12c-4 12-1 20 1.5 22.5s-2-.5 4-.6" fill="#F05138"/>
          </svg>
          <svg viewBox="0 0 24 24" className="w-7 h-7" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="kotlin-a" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0095D5"/>
                <stop offset="50%" stopColor="#3C873A"/>
                <stop offset="100%" stopColor="#F88909"/>
              </linearGradient>
            </defs>
            <path d="M24 0H0v24h24L12 12z" fill="url(#kotlin-a)"/>
          </svg>
        </div>
      );
    case "Python & FastAPI":
      return (
        <svg viewBox="0 0 448 512" className="w-8 h-8 flex-shrink-0" xmlns="http://www.w3.org/2000/svg">
          <path d="M439.8 200.5c-7.7-30.9-22.3-54.2-53.4-54.2h-40.1v47.4c0 36.8-31.2 67.8-68.6 67.8H172.7c-29.2 0-53.4 25-53.4 54.3v101.8c0 29 25.2 46 53.4 54.3 33.8 9.9 66.3 11.7 106.8 0 26.9-7.8 53.4-23.5 53.4-54.3v-40.7H226.2v-53.4h160.2c31.1 0 53.4-22.7 53.4-53.4v-69.7zm-143.5 178c-11.7 0-21.3-9.6-21.3-21.3s9.6-21.3 21.3-21.3 21.3 9.6 21.3 21.3-9.6 21.3-21.3 21.3z" fill="#FFE873"/>
          <path d="M8.2 311.5c7.7 30.9 22.3 54.2 53.4 54.2h40.1v-47.4c0-36.8 31.2-67.8 68.6-67.8h105c29.2 0 53.4-25 53.4-54.3V94.4c0-29-25.2-46-53.4-54.3C248.3 30.2 215.8 28.5 175.3 38.5c-26.9 7.8-53.4 23.5-53.4 54.3v40.7h106.8v53.4H27.2c-31.1 0-53.4 22.7-53.4 53.4v69.7zm143.5-178c11.7 0 21.3 9.6 21.3 21.3s-9.6 21.3-21.3 21.3-21.3-9.6-21.3-21.3 9.6-21.3 21.3-21.3z" fill="#3776AB"/>
        </svg>
      );
    case "Pinecone DB":
      return (
        <svg viewBox="0 0 24 24" className="w-8 h-8 flex-shrink-0" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2L9 7H15L12 2Z" fill="#10B981"/>
          <path d="M12 22L9 17H15L12 22Z" fill="#10B981"/>
          <path d="M6 12L9 7V17L6 12Z" fill="#059669"/>
          <path d="M18 12L15 7V17L18 12Z" fill="#059669"/>
          <path d="M12 7L9 12L12 17L15 12L12 7Z" fill="#34D399"/>
        </svg>
      );
    case "LangChain Agents":
      return (
        <svg viewBox="0 0 64 64" className="w-8 h-8 flex-shrink-0" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M30 4C20 4 12 12 12 22C12 25 13 28 15 31L10 40C9 42 10 45 12 46C14 47 17 46 18 44L21 39C24 41 27 42 30 42C40 42 48 34 48 24C48 14 40 4 30 4Z" fill="#34D399"/>
          <path d="M30 12C26 12 22 15 22 20C22 21 23 22 24 22C25 22 26 21 26 20C26 18 28 16 30 16C31 16 32 17 32 18C32 19 31 20 30 21C27 23 25 26 25 30C25 31 26 32 27 32C28 32 29 31 29 30C29 28 30 27 32 25C34 23 36 21 36 18C36 15 33 12 30 12Z" fill="#FFF"/>
          <circle cx="26" cy="18" r="3" fill="#1F2937"/>
          <path d="M38 28C38 28 44 28 46 24C48 20 44 20 44 20C44 20 50 24 48 30C46 36 38 34 38 34" fill="#FBBF24"/>
          <path d="M20 42C20 42 16 50 16 54C16 58 20 58 20 58" fill="#F59E0B"/>
        </svg>
      );
    case "Claude & GPT Integrations":
      return (
        <svg viewBox="0 0 24 24" className="w-8 h-8 flex-shrink-0" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 0c-.34 6.16-5.84 11.66-12 12 6.16.34 11.66 5.84 12 12 .34-6.16 5.84-11.66 12-12-6.16-.34-11.66-5.84-12-12z" fill="#D97706"/>
        </svg>
      );
    case "Terraform IaC":
      return (
        <svg viewBox="0 0 24 24" className="w-8 h-8 flex-shrink-0" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="6.2" width="5.4" height="5.4" fill="#844FBA" rx="0.5"/>
          <rect x="6.2" y="0" width="5.4" height="5.4" fill="#5C4EE5" rx="0.5"/>
          <rect x="6.2" y="6.2" width="5.4" height="5.4" fill="#844FBA" rx="0.5"/>
          <rect x="6.2" y="12.4" width="5.4" height="5.4" fill="#844FBA" rx="0.5"/>
          <rect x="12.4" y="6.2" width="5.4" height="5.4" fill="#5C4EE5" rx="0.5"/>
        </svg>
      );
    case "Docker Containerization":
      return (
        <svg viewBox="0 0 24 24" className="w-8 h-8 flex-shrink-0" fill="#2496ED" xmlns="http://www.w3.org/2000/svg">
          <path d="M13.983 8.878h-2.48c-.025 0-.044.02-.044.045v2.43c0 .025.02.045.045.045h2.48c.025 0 .045-.02.045-.045v-2.43c0-.025-.02-.045-.045-.045M13.983 5.86h-2.48c-.025 0-.044.02-.044.045v2.43c0 .025.02.045.045.045h2.48c.025 0 .045-.02.045-.045V5.905c0-.025-.02-.045-.045-.045M11.13 8.878H8.65c-.025 0-.045.02-.045.045v2.43c0 .025.02.045.045.045h2.48c.025 0 .044-.02.044-.045v-2.43c0-.025-.02-.045-.045-.045M11.13 5.86H8.65c-.025 0-.045.02-.045.045v2.43c0 .025.02.045.045.045h2.48c.025 0 .044-.02.044-.045V5.905c0-.025-.02-.045-.045-.045M8.288 8.878h-2.48c-.025 0-.045.02-.045.045v2.43c0 .025.02.045.045.045h2.48c.025 0 .045-.02.045-.045v-2.43c0-.025-.02-.045-.045-.045M8.288 5.86h-2.48c-.025 0-.045.02-.045.045v2.43c0 .025.02.045.045.045h2.48c.025 0 .045-.02.045-.045V5.905c0-.025-.02-.045-.045-.045M5.44 8.878H2.96c-.025 0-.045.02-.045.045v2.43c0 .025.02.045.045.045h2.48c.025 0 .045-.02.045-.045v-2.43c0-.025-.02-.045-.045-.045M16.83 8.878h-2.48c-.025 0-.045.02-.045.045v2.43c0 .025.02.045.045.045h2.48c.025 0 .045-.02.045-.045v-2.43c0-.025-.02-.045-.045-.045M22.38 12.3c-.45-.3-.95-.45-1.5-.45H20c-.07 0-.14.015-.2.045C19.34 9.67 17.3 8.02 15 8.02H2.33c-.1 0-.18.08-.18.18v6.7c0 .1.08.18.18.18h16.25c.1 0 .18-.08.18-.18.52-2 1.95-3.66 4.04-4.63-.07-.37-.22-.72-.42-.99" fill="#2496ED"/>
        </svg>
      );
    case "Kubernetes EKS":
      return (
        <svg viewBox="0 0 24 24" className="w-8 h-8 flex-shrink-0" fill="#326CE5" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 0L1.7 4.1L3.9 16.5L12 24L20.1 16.5L22.3 4.1L12 0ZM12 4.1C13.8 4.1 15.5 4.8 16.8 6.1C18.1 7.4 18.8 9.1 18.8 10.9C18.8 12.7 18.1 14.4 16.8 15.7C15.5 17 13.8 17.7 12 17.7C10.2 17.7 8.5 17 7.2 15.7C5.9 14.4 5.2 12.7 5.2 10.9C5.2 9.1 5.9 7.4 7.2 6.1C8.5 4.8 10.2 4.1 12 4.1ZM12 6.1V10.9H7.2C7.2 9.6 7.7 8.4 8.6 7.5C9.5 6.6 10.7 6.1 12 6.1ZM12 10.9V15.7C10.7 15.7 9.5 15.2 8.6 14.3C7.7 13.4 7.2 12.2 7.2 10.9H12ZM12 10.9H16.8C16.8 12.2 16.3 13.4 15.4 14.3C14.5 15.2 13.3 15.7 12 15.7V10.9ZM12 10.9V6.1C13.3 6.1 14.5 6.6 15.4 7.5C16.3 8.4 16.8 9.6 16.8 10.9H12Z"/>
        </svg>
      );
    case "GitHub CI/CD Pipelines":
      return (
        <svg viewBox="0 0 24 24" className="w-8 h-8 flex-shrink-0" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
        </svg>
      );
    default:
      return null;
  }
};

function Technologies() {
  const tabs = [
    {
      id: "web",
      name: "Web Development",
      title: "Interactive Web Product Engineering",
      desc: "Compile lightning-fast web applications using Rust-based compilation tools, React rendering engines, and robust node structures.",
      tools: [
        { name: "Vite Engine", desc: "Sub-millisecond hot module replacement and bundle optimization." },
        { name: "React 19 & Next.js", desc: "Server components rendering and SEO optimization architectures." },
        { name: "Node.js & Fastify", desc: "Ultra-low latency API gateways and event routers." },
        { name: "Tailwind CSS v4", desc: "Utility-first stylesheets built for instant browser load speeds." },
      ],
    },
    {
      id: "mobile",
      name: "App Development",
      title: "Cross-Platform Mobile Engineering",
      desc: "Develop scalable mobile layouts with native integrations, leveraging single-codebase development for quick launch speeds.",
      tools: [
        { name: "React Native", desc: "Share up to 90% logic between Android and iOS configurations." },
        { name: "Flutter Framework", desc: "Pixel-perfect custom canvas rendering and UI widgets." },
        { name: "Firebase Suites", desc: "Instant offline syncing, cloud functions, and crash analytics." },
        { name: "Swift & Kotlin Modules", desc: "Native platform hooks for low-level device sensors." },
      ],
    },
    {
      id: "ai",
      name: "AI & Machine Learning",
      title: "Context-Aware Intelligent Agents",
      desc: "Structure autonomous retrieval-augmented systems that fetch information from corporate databases.",
      tools: [
        { name: "Python & FastAPI", desc: "Robust data orchestration endpoints and computational systems." },
        { name: "Pinecone DB", desc: "Miliseconds-level semantic retrieval inside vector databases." },
        { name: "LangChain Agents", desc: "Multi-agent orchestration loops and memory models." },
        { name: "Claude & GPT Integrations", desc: "State-of-the-art reasoning APIs embedded securely." },
      ],
    },
    {
      id: "cloud",
      name: "Cloud & DevOps",
      title: "Resilient Automated Deployments",
      desc: "Secure your scaling limits. Deploy automatic cloud clusters, security gates, and load balancers.",
      tools: [
        { name: "Terraform IaC", desc: "Codify infrastructure variables with audit capabilities." },
        { name: "Docker Containerization", desc: "Immutable runtime environments ensuring uniform builds." },
        { name: "Kubernetes EKS", desc: "Dynamic cluster scaling, telemetry, and automated recovery." },
        { name: "GitHub CI/CD Pipelines", desc: "Automate code compilation, regression tests, and pushes." },
      ],
    },
  ];

  const [activeTab, setActiveTab] = useState("web");
  const selected = tabs.find((t) => t.id === activeTab);

  return (
    <section className="py-24 bg-[#fbfbf9]/60 relative overflow-hidden" id="tech">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="hero-badge bg-orange-100 border border-orange-300 text-orange-600 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-primary" /> Technology Showcase
          </span>

          <h2 className="mt-6 text-4xl md:text-5xl font-display font-extrabold text-slate-900 leading-tight">
            Our Elite Tech <span className="text-gradient-orange">Capabilities.</span>
          </h2>

          <p className="mt-4 text-slate-500 max-w-xl mx-auto text-sm sm:text-base">
            We leverage state-of-the-art frameworks to build responsive, scalable, and secure digital architectures.
          </p>
        </div>

        {/* Tab selector bar */}
        <div className="flex flex-wrap justify-center gap-3 mt-10">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-full text-xs font-bold transition duration-300 cursor-pointer ${
                activeTab === tab.id
                  ? "bg-slate-900 text-white shadow-lg"
                  : "bg-white hover:bg-slate-50 border border-slate-100 text-slate-600"
              }`}
            >
              {tab.name}
            </button>
          ))}
        </div>

        {/* Tab display card */}
        <div className="mt-16 bg-white/40 backdrop-blur-md rounded-[32px] p-8 md:p-12 border border-white/60 shadow-xl relative overflow-hidden animate-in fade-in duration-300">
          <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Context summary */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs text-primary font-bold uppercase tracking-wider">
                Active Category
              </span>
              <h3 className="text-3xl md:text-4xl font-display font-extrabold text-slate-900 leading-tight">
                {selected.title}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                {selected.desc}
              </p>
              <div className="pt-4">
                <a
                  href="/services"
                  className="inline-flex items-center gap-1 text-sm font-bold text-slate-900 hover:text-primary group transition-colors duration-300"
                >
                  Configure Stack with Estimator{" "}
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>

            {/* Tools list */}
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
              {selected.tools.map((tool, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-white/50 backdrop-blur-sm border border-white/70 hover:border-orange-500/35 hover:bg-white/75 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex items-start gap-4"
                >
                  <div className="p-2.5 rounded-xl bg-white/80 shadow-sm border border-slate-100 group-hover:scale-110 transition-transform duration-300 flex items-center justify-center">
                    {getIcon(tool.name)}
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-slate-900 text-base group-hover:text-primary transition-colors">
                      {tool.name}
                    </h4>
                    <p className="text-slate-500 text-xs mt-2 leading-relaxed">
                      {tool.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Technologies;