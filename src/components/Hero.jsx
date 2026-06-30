import heroVideo from "../assets/videos/hero-animation.mp4";
import { useEffect } from "react";
import gsap from "gsap";

function Hero() {
  useEffect(() => {
    const tl = gsap.timeline();

    tl.fromTo(
      ".hero-badge",
      {
        y: 10,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
      }
    )
      .fromTo(
        ".hero-title",
        {
          y: 100,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power4.out",
        }
      )
      .fromTo(
        ".hero-text",
        {
          y: 40,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
        }
      )
      .fromTo(
        ".hero-btn",
        {
          y: 30,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          stagger: 0.2,
          duration: 0.8,
        }
      );
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src={heroVideo} type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-white/35"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 min-h-screen flex items-center pt-24 md:pt-32 pb-16">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center w-full">
          {/* Left Column - Content */}
          <div className="lg:col-span-7 max-w-2xl">
            <span className="hero-badge border border-orange-300 bg-orange-50/20 backdrop-blur-sm rounded-full px-4 py-2 text-orange-500 text-xs md:text-sm font-bold tracking-wider">
              EMPOWERING THE FUTURE OF TECHNOLOGY
            </span>

            <h1 className="hero-title mt-6 text-4xl md:text-5xl lg:text-[62px] font-extrabold text-slate-900 leading-[1.08] tracking-tight font-display">
              Your <span className="text-gradient-orange font-black">Imagination</span>.
              <br />
              Now Engineered
              <br />
              Into <span className="font-serif italic font-light text-primary">Reality</span>
            </h1>

            <p className="hero-text mt-6 text-sm md:text-base text-slate-600 max-w-xl leading-relaxed">
              Turn your business vision into powerful IT solutions with ease.
              From custom software and web development to cloud services and IT
              support, we help you build, scale, and succeed.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button className="hero-btn bg-orange-500 hover:bg-orange-600 hover:scale-105 transition-all duration-300 text-white px-7 py-3.5 rounded-full text-xs md:text-sm font-semibold cursor-pointer shadow-lg shadow-orange-500/20">
                Get Started
              </button>

              <button className="hero-btn border border-slate-300 bg-white/70 hover:bg-white transition-all duration-300 px-7 py-3.5 rounded-full text-xs md:text-sm font-semibold cursor-pointer">
                Watch Video
              </button>
            </div>
          </div>

          {/* Right Column - Picture Animations */}
          <div className="hidden lg:block lg:col-span-5 relative h-[450px] w-full max-w-lg mx-auto">
            {/* Background card - Dashboard */}
            <div className="absolute top-4 left-4 w-[260px] aspect-[4/3] rounded-[28px] border-[5px] border-white shadow-2xl overflow-hidden animate-float bg-slate-100">
              <img
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600&h=400"
                alt="Dashboard UI"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Foreground card - Code & Graphs */}
            <div className="absolute bottom-6 right-4 w-[260px] aspect-[4/3] rounded-[28px] border-[5px] border-white shadow-2xl overflow-hidden animate-float-delayed bg-slate-100">
              <img
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600&h=400"
                alt="Analytics UI"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Center floating glass statistics badge */}
            <div className="absolute top-[40%] left-[28%] -translate-y-1/2 w-[180px] p-4.5 rounded-3xl bg-white/80 backdrop-blur-md border border-white/40 shadow-2xl flex flex-col gap-2.5 z-10 animate-float-fast hover:scale-105 transition-all duration-300 cursor-pointer">
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Systems Active</span>
              </div>
              <div className="text-xl font-black text-slate-800 font-display leading-none">
                +43.3%
              </div>
              <div className="text-[9px] font-semibold text-slate-400 leading-tight">
                Average efficiency boost after microservice migration.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
