import { useEffect, useRef, useState } from "react";
import { Star, ArrowLeft, ArrowRight, Play } from "lucide-react";
import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";

// Register MotionPathPlugin
gsap.registerPlugin(MotionPathPlugin);

function Testimonials() {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  const orbitRef = useRef(null);
  const timelinesRef = useRef({ ring: null, imgs: null });

  const testimonials = [
    {
      name: "Sarah Jenkins",
      role: "VP of Product at Linear",
      avatar: "https://i.pravatar.cc/150?img=32",
      quote: "BrightTech doubled our design output and cut development bottlenecks in half. Essential partner.",
      rating: 5
    },
    {
      name: "Alex Rivera",
      role: "CTO at Vercel",
      avatar: "https://i.pravatar.cc/150?img=12",
      quote: "Their engineering standards are flawless. The CI/CD transitions were perfectly executed.",
      rating: 5
    },
    {
      name: "Emily Zhao",
      role: "Head of Growth at Notion",
      avatar: "https://i.pravatar.cc/150?img=47",
      quote: "Exceptional design execution and rapid iterations. They operate like an elite in-house team.",
      rating: 5
    },
    {
      name: "Marcus Aurelius",
      role: "Founder at Rome Analytics",
      avatar: "https://i.pravatar.cc/150?img=68",
      quote: "Highly structured engineering sprints and zero-downtime deployment. Absolute professionals.",
      rating: 5
    },
    {
      name: "David K.",
      role: "Director of UX at Retool",
      avatar: "https://i.pravatar.cc/150?img=33",
      quote: "The team translated our wireframes into production-grade React components in record time.",
      rating: 5
    },
    {
      name: "Elena Rostova",
      role: "Lead Engineer at Figma",
      avatar: "https://i.pravatar.cc/150?img=49",
      quote: "Beautiful, pixel-perfect frontend layouts. Their attention to detail is stellar.",
      rating: 5
    },
    {
      name: "Jameson Miller",
      role: "Founder at Stripe Flow",
      avatar: "https://i.pravatar.cc/150?img=11",
      quote: "Helped us scale our enterprise dashboards with outstanding speed and reliability.",
      rating: 5
    },
    {
      name: "Sofia Rodriguez",
      role: "Product Manager at Clerk",
      avatar: "https://i.pravatar.cc/150?img=29",
      quote: "The AI agent integration they designed has saved our support team 40 hours a week.",
      rating: 5
    },
    {
      name: "Liam O'Connor",
      role: "VP of DevRel at Supabase",
      avatar: "https://i.pravatar.cc/150?img=15",
      quote: "Flawless API orchestration and vector database setup. Highly recommended.",
      rating: 5
    },
    {
      name: "Tariq Mahmood",
      role: "CEO at ScaleAI",
      avatar: "https://i.pravatar.cc/150?img=53",
      quote: "Incredible speed and deep technical knowledge in cloud infra and containerization.",
      rating: 5
    },
    {
      name: "Clara Oswald",
      role: "Product Designer at Pitch",
      avatar: "https://i.pravatar.cc/150?img=35",
      quote: "Stunning aesthetic intuition and smooth micro-animations. A joy to work with.",
      rating: 5
    },
    {
      name: "Nico Bellic",
      role: "SecOps at Liberty Core",
      avatar: "https://i.pravatar.cc/150?img=59",
      quote: "Their security audit identified and patched three critical container exploits before launch.",
      rating: 5
    },
    {
      name: "Yuki Tanaka",
      role: "Engineering Lead at Mercari",
      avatar: "https://i.pravatar.cc/150?img=42",
      quote: "Seamless cloud database migration. The zero-downtime transition was perfectly handled.",
      rating: 5
    },
    {
      name: "Oliver Smith",
      role: "Founder at DevKit",
      avatar: "https://i.pravatar.cc/150?img=60",
      quote: "Turned our startup idea into a fully-functional MVP in just six weeks. Brilliant team.",
      rating: 5
    }
  ];

  // Use 24 avatars to ensure a dense visible semi-circle arch
  const duplicatedTestimonials = [...testimonials, ...testimonials].slice(0, 24);

  useEffect(() => {
    // Viewport entry observer
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);

    // Injected style for clean layers
    const style = document.createElement("style");
    style.innerHTML = `
      .orbit-ring{
        position:relative;
        width:100%;
        height:100%;
      }

      .avatar-node{
        position:absolute;
        left:50%;
        top:50%;
        will-change: transform;
      }

      .avatar-wrapper{
        position:relative;
        width:72px;
        height:72px;
        border-radius:999px;
        border:4px solid white;
        background: rgba(255, 255, 255, 0.85);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        box-shadow:0 10px 30px rgba(0,0,0,.08);
        cursor:pointer;
        transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s ease;
      }

      .avatar-wrapper:hover{
        border-color: #f97316;
        box-shadow: 0 15px 35px rgba(249, 115, 22, 0.18);
        z-index: 50;
      }

      .avatar-img{
        width:100%;
        height:100%;
        border-radius:999px;
        object-fit:cover;
      }

      @keyframes floatY{
        0%, 100%{ transform: translateY(0px); }
        50%{ transform: translateY(-6px); }
      }

      .animate-float-y{
        animation: floatY 4s ease-in-out infinite;
      }
    `;
    document.head.appendChild(style);

    // GSAP Rotations: Animate each avatar independently along the static ellipse path
    const nodes = document.querySelectorAll(".avatar-node");
    const rx = 450; // Radius X
    const ry = 300; // Radius Y

    const tweens = Array.from(nodes).map((node) => {
      const startAngle = parseFloat(node.getAttribute("data-start-angle")) || 0;
      const state = { angle: startAngle };

      const updatePosition = () => {
        // Normalize angle to [0, 360)
        const angle = ((state.angle % 360) + 360) % 360;
        const rad = (angle * Math.PI) / 180;
        const x = rx * Math.cos(rad);
        const y = ry * Math.sin(rad);

        // Opacity logic to show only top semi-circle (180 to 360 degrees)
        let opacity = 0;
        if (angle >= 180 && angle <= 360) {
          if (angle < 210) {
            opacity = (angle - 180) / 30; // Fade in on the left
          } else if (angle > 330) {
            opacity = (360 - angle) / 30; // Fade out on the right
          } else {
            opacity = 1; // Fully visible in the arch
          }
        }

        gsap.set(node, {
          xPercent: -50,
          yPercent: -50,
          x: x,
          y: y,
          opacity: opacity,
          visibility: opacity === 0 ? "hidden" : "visible",
          force3D: true
        });
      };

      // Set initial position
      updatePosition();

      return gsap.to(state, {
        angle: startAngle + 360,
        duration: 35,
        repeat: -1,
        ease: "none",
        onUpdate: updatePosition
      });
    });

    timelinesRef.current = { ring: null, imgs: tweens };

    return () => {
      observer.disconnect();
      document.head.removeChild(style);
      tweens.forEach((t) => t.kill());
    };
  }, []);

  // Parallax Mouse Movement
  const handleMouseMove = (e) => {
    if (!orbitRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(orbitRef.current, {
      x: x * 0.05,
      y: y * 0.05,
      duration: 0.8,
      ease: "power2.out"
    });
  };

  const handleMouseLeave = () => {
    if (!orbitRef.current) return;
    gsap.to(orbitRef.current, {
      x: 0,
      y: 0,
      duration: 0.8,
      ease: "power2.out"
    });
  };

  const handleAvatarHover = (idx) => {
    setHoveredIdx(idx);
    if (timelinesRef.current.imgs) {
      timelinesRef.current.imgs.forEach((t) => t.pause());
    }
  };

  const handleAvatarLeave = () => {
    setHoveredIdx(null);
    if (timelinesRef.current.imgs) {
      timelinesRef.current.imgs.forEach((t) => t.play());
    }
  };

  return (
    <section
      ref={sectionRef}
      className={`bg-white py-24 transition-all duration-1000 ease-out border-t border-slate-100 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
        }`}
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* SECTION HEADING */}
        <div className="text-center mb-16">
          <span className="bg-orange-100 border border-orange-200 text-orange-600 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 shadow-sm">
            Testimonials
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-display font-extrabold text-slate-900 leading-tight">
            What Our Clients Say
          </h2>
          <p className="mt-3 text-slate-500 max-w-xl mx-auto text-sm sm:text-base font-medium">
            Trusted by over 100+ forward-thinking teams globally. See how we deliver speed and engineering excellence.
          </p>
        </div>

        {/* TOP AREA CARD */}
        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative h-[460px] overflow-hidden bg-[#fafaf9] rounded-[40px] border border-slate-200/50 shadow-sm mb-8"
        >
          {/* Subtle Glow Orb Behind Text */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-orange-200/25 rounded-full blur-[100px] pointer-events-none" />

          {/* Depth of Field Blur Zones */}
          <div className="absolute left-0 bottom-0 w-48 h-32 bg-gradient-to-tr from-white/95 to-transparent backdrop-blur-[3px] pointer-events-none z-20"></div>
          <div className="absolute right-0 bottom-0 w-48 h-32 bg-gradient-to-tl from-white/95 to-transparent backdrop-blur-[3px] pointer-events-none z-20"></div>

          {/* Stationary Orbit Track Path (Fixed Railway Track) */}
          <div
            className="absolute left-1/2 top-[380px] -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] border border-dashed border-slate-200/60 rounded-full pointer-events-none z-10"
            style={{ clipPath: "inset(0 0 50% 0)" }}
          ></div>

          {/* Parallax Orbit Ring Layer (Stationary Container) */}
          <div ref={orbitRef} className="absolute inset-0 w-full h-full z-10">
            {/* Centered Orbit Wrapper (Stationary Container) */}
            <div className="absolute left-1/2 top-[380px] -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] pointer-events-none">
              <div className="orbit-ring relative w-full h-full pointer-events-auto">
                {duplicatedTestimonials.map((item, i) => {
                  const angle = i * (360 / duplicatedTestimonials.length);
                  return (
                    <div
                      key={i}
                      className="avatar-node"
                      data-start-angle={angle}
                    >
                      <div
                        className="animate-float-y"
                        style={{
                          animationDelay: `${i * 0.25}s`,
                        }}
                      >
                        <div
                          className="avatar-wrapper flex items-center justify-center hover:scale-115"
                          onMouseEnter={() => handleAvatarHover(i)}
                          onMouseLeave={handleAvatarLeave}
                        >
                          <img
                            src={item.avatar}
                            alt={item.name}
                            className="avatar-img"
                          />

                          {/* Tooltip Card */}
                          {hoveredIdx === i && (
                            <div className="absolute bottom-full mb-4 left-1/2 -translate-x-1/2 bg-white border border-slate-100 rounded-2xl p-4 shadow-xl z-50 w-64 text-left pointer-events-none transition-all duration-300 transform scale-100 origin-bottom">
                              <div className="flex items-center gap-1 mb-1">
                                {[...Array(item.rating)].map((_, starIdx) => (
                                  <Star
                                    key={starIdx}
                                    size={10}
                                    fill="#f97316"
                                    className="text-orange-500 stroke-none"
                                  />
                                ))}
                              </div>
                              <h4 className="font-bold text-slate-900 text-xs">
                                {item.name}
                              </h4>
                              <p className="text-[9px] text-slate-400 font-semibold uppercase tracking-wider">
                                {item.role}
                              </p>
                              <p className="text-[11px] text-slate-600 mt-1.5 leading-relaxed">
                                "{item.quote}"
                              </p>
                              {/* Tooltip arrow */}
                              <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-white"></div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>



          {/* Invisible Center Exclusion Zone to protect the text block */}
          <div className="absolute left-1/2 top-[230px] -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] rounded-full border border-transparent pointer-events-none z-20" />

          {/* Center Card Content (Fixed) */}
          <div className="absolute left-1/2 top-[230px] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-20 px-4 text-center pointer-events-none">
            <h2 className="text-2xl md:text-3xl lg:text-[36px] font-extrabold text-slate-900 leading-none tracking-tight font-display">
              100+ clients getting
            </h2>

            <h3 className="text-xl md:text-2xl lg:text-[24px] italic font-light text-slate-900 mt-2 md:mt-3 font-sans">
              better design, faster.
            </h3>

            <button className="mt-6 bg-white hover:bg-slate-50 border border-slate-200/80 shadow-md px-5 py-2.5 rounded-full text-xs font-semibold text-slate-800 inline-flex items-center gap-3 transition-all duration-300 hover:scale-105 pointer-events-auto cursor-pointer">
              <span>Book a 15-min intro call</span>
              <span className="h-2.5 w-px bg-slate-300"></span>
              <span className="flex items-center gap-1.5 text-[10px] text-slate-500 font-medium">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                Available now
              </span>
            </button>
          </div>
        </div>

        {/* BENTO GRID (Clean SaaS White Style) */}
        <div className="bg-[#fafaf9] rounded-[40px] pt-6 pb-4 px-6 border border-slate-200/50 shadow-sm">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* LEFT */}
            <div className="space-y-6">
              <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition duration-300">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex text-orange-500 gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={16} fill="currentColor" className="stroke-none" />
                      ))}
                    </div>
                    <p className="text-xs text-slate-500 mt-2 font-medium">
                      Based on 110+ reviews
                    </p>
                  </div>
                  <h3 className="font-display font-extrabold text-3xl text-slate-900">
                    4.8
                  </h3>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition duration-300 group">
                <img
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=1200"
                  alt=""
                  className="w-full h-[340px] object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <button className="absolute bottom-6 left-6 bg-white hover:bg-slate-50 text-slate-800 px-5 py-3 rounded-full flex items-center gap-2.5 shadow-lg font-bold text-xs transition duration-300 cursor-pointer">
                  <Play size={12} fill="orange" className="text-orange-500" />
                  Watch Testimonial
                </button>
              </div>
            </div>

            {/* CENTER */}
            <div className="space-y-6">
              <div className="bg-orange-500 rounded-3xl p-6 text-white h-[190px] flex flex-col justify-between shadow-sm relative overflow-hidden group hover:shadow-md transition duration-300">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl" />
                <span className="bg-white/20 border border-white/10 px-4 py-1.5 rounded-full text-xs font-bold w-fit">
                  Achievements
                </span>
                <div>
                  <h3 className="text-4xl font-display font-black leading-none">
                    2,1 → 4,3
                  </h3>
                  <p className="mt-2 text-xs font-medium text-orange-50 leading-relaxed">
                    Improved project efficiency within a single quarter.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition duration-300 flex flex-col justify-between">
                <p className="text-base leading-relaxed text-slate-700 font-medium">
                  "I actually look forward to using the platform every day — it's intuitive, collaborative and helps me stay focused."
                </p>
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center gap-3">
                    <img
                      src="https://i.pravatar.cc/100?img=10"
                      alt=""
                      className="w-12 h-12 rounded-full border border-slate-100"
                    />
                    <div>
                      <h4 className="font-bold text-slate-900">Tomas Barton</h4>
                      <p className="text-xs text-slate-400 font-semibold">
                        Product Designer
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="w-10 h-10 rounded-full border border-slate-200 hover:bg-slate-50 text-slate-600 flex items-center justify-center transition cursor-pointer">
                      <ArrowLeft size={16} />
                    </button>
                    <button className="w-10 h-10 rounded-full border border-slate-200 hover:bg-slate-50 text-slate-600 flex items-center justify-center transition cursor-pointer">
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT */}
            <div className="h-full flex flex-col">
              <div className="bg-slate-900 rounded-3xl p-6 flex-1 lg:h-full min-h-[190px] text-white flex flex-col justify-between relative overflow-hidden shadow-sm hover:shadow-md transition duration-300 group">
                <span className="bg-orange-500 px-4 py-1.5 rounded-full text-xs font-bold w-fit">
                  Numbers
                </span>
                <div className="my-auto py-4">
                  <h3 className="text-5xl md:text-6xl font-display font-black text-white">
                    43.3%
                  </h3>
                  <p className="text-slate-300 mt-4 text-sm leading-relaxed">
                    Average performance boost reported by teams after integration.
                  </p>
                </div>
                <div className="absolute -top-10 -right-10 w-48 h-48 border-[12px] border-orange-500/20 rounded-full group-hover:scale-105 transition-transform duration-700"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
