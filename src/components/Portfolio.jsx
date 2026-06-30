import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, TrendingUp, Cpu, Globe, Smartphone } from "lucide-react";

function Portfolio() {
  const featuredProjects = [
    {
      id: 1,
      title: "Nova CRM Ecosystem",
      category: "Web Engineering",
      icon: Globe,
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600&h=400",
      desc: "A custom client relationship suite optimized for multi-currency transactions and fast indexing.",
      tools: ["React", "Fastify", "PostgreSQL", "Docker"],
      metrics: "34% lead response increase",
    },
    {
      id: 2,
      title: "Zenith NLP Agent",
      category: "Artificial Intelligence",
      icon: Cpu,
      image: "https://media.istockphoto.com/id/2149059417/photo/llm-ai-large-language-model-concept-businessman-working-on-laptop-with-llm-icons-on-virtual.webp?a=1&b=1&s=612x612&w=0&k=20&c=N4C1DfXBfMNSkQE9R_meQAx7THI-GqwBTTjvFoZ_5QY=",
      desc: "Autonomous retrieval-augmented chatbot integrated with internal Slack directories and wiki portals.",
      tools: ["Python", "FastAPI", "Pinecone DB", "LangChain"],
      metrics: "82% IT ticket reduction",
    },
    {
      id: 3,
      title: "Pulse Fitness App",
      category: "Mobile Apps",
      icon: Smartphone,
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=600&h=400",
      desc: "Cross-platform workout companion app featuring biometric synchronization and location mapping.",
      tools: ["React Native", "Firebase", "Node.js", "MongoDB"],
      metrics: "120k+ Google Play downloads",
    },
  ];

  return (
    <section className="py-24 bg-[#09090b] text-white relative overflow-hidden border-t border-b border-slate-900" id="portfolio">
      {/* Background Visual Elements */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 grid-pattern-dark opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="hero-badge bg-orange-950/80 border border-orange-500/30 text-orange-400 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-orange-500" /> Featured Showcase
          </span>

          <h2 className="mt-6 text-4xl md:text-5xl font-display font-extrabold text-white leading-tight">
            Proof In Performance. <br />
            <span className="text-gradient-orange">Our Elite Work.</span>
          </h2>

          <p className="mt-4 text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
            We don't just compile clean code. We build custom high-performance digital engines that drive business growth.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project) => {
            const ProjectIcon = project.icon;
            return (
              <div
                key={project.id}
                className="glow-card glassmorphism-dark rounded-[32px] overflow-hidden group flex flex-col justify-between hover:translate-y-[-6px] transition-all duration-300 border border-slate-800/60 shadow-2xl bg-slate-950/40"
              >
                <div>
                  {/* Image Container with Hover zoom */}
                  <div className="relative overflow-hidden aspect-video w-full rounded-t-[30px]">
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent z-10 opacity-60" />
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    
                    {/* Floating Category Badge */}
                    <span className="absolute top-4 left-4 z-20 bg-slate-950/90 backdrop-blur-md border border-slate-800/80 text-slate-200 text-[10px] font-bold tracking-wider uppercase px-3 py-1.5 rounded-full inline-flex items-center gap-1.5">
                      <ProjectIcon className="h-3 w-3 text-orange-500" /> {project.category}
                    </span>
                  </div>

                  {/* Card Content */}
                  <div className="p-8">
                    <h3 className="text-2xl font-display font-bold text-white group-hover:text-primary transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="mt-3.5 text-slate-400 text-sm leading-relaxed min-h-[72px]">
                      {project.desc}
                    </p>
                  </div>
                </div>

                <div className="px-8 pb-8">
                  {/* Metrics block */}
                  <div className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-orange-500/10 to-transparent border border-orange-500/10 flex items-center gap-3">
                    <div className="h-8 w-8 rounded-lg bg-orange-500/20 flex items-center justify-center text-orange-400 shrink-0">
                      <TrendingUp className="h-4.5 w-4.5" />
                    </div>
                    <span className="text-xs font-bold text-orange-300 leading-tight">
                      {project.metrics}
                    </span>
                  </div>

                  {/* Tech stack & Action link */}
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tools.map((tool) => (
                        <span
                          key={tool}
                          className="text-[10px] font-extrabold bg-slate-900 border border-slate-800/80 text-slate-400 px-3 py-1 rounded-full uppercase tracking-wider"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>

                    <div className="pt-2 border-t border-slate-900 flex justify-between items-center">
                      <Link
                        to="/portfolio"
                        className="text-xs font-extrabold text-orange-400 hover:text-orange-300 tracking-wider uppercase inline-flex items-center gap-1.5 transition-colors group/link"
                      >
                        Explore Project 
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* View All CTA */}
        <div className="mt-16 text-center">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 bg-slate-900 hover:bg-primary border border-slate-800 hover:border-transparent text-white px-8 py-3.5 rounded-full font-bold transition shadow-lg hover:shadow-primary/30 group duration-300 relative overflow-hidden"
          >
            Explore Full Portfolio
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Portfolio;
