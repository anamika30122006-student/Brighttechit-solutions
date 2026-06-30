import { useEffect, useState } from "react";
import { Phone, Mail, ArrowUp } from "lucide-react";
import gsap from "gsap";
import logo from "../assets/logo.png";

function GlobalWidgets() {
  const [showPreloader, setShowPreloader] = useState(() => {
    return sessionStorage.getItem("preloader_played") !== "true";
  });
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    // Play preloader animation if not played yet in this session
    if (showPreloader) {
      // Temporarily disable scroll during preloader
      document.body.style.overflow = "hidden";

      const tl = gsap.timeline({
        onComplete: () => {
          sessionStorage.setItem("preloader_played", "true");
          setShowPreloader(false);
          document.body.style.overflow = "";
        },
      });

      // 1. Logo fades in and scales up with custom back elastic bounce
      tl.to(".preloader-logo-wrapper", {
        opacity: 1,
        scale: 1,
        duration: 0.9,
        ease: "back.out(1.8)",
      });

      // 2. Loading bar wrapper and text fade in and move slightly
      tl.to(
        [".preloader-bar-wrap", ".preloader-text"],
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: "power2.out"
        },
        "-=0.5"
      );

      // 3. Progress bar animates to full width
      tl.to(
        ".preloader-bar",
        {
          scaleX: 1,
          duration: 1.4,
          ease: "power3.inOut",
        },
        "-=0.2"
      );

      // 4. Content elements fade out together
      tl.to(
        [".preloader-logo-wrapper", ".preloader-bar-wrap", ".preloader-text"],
        {
          y: -30,
          opacity: 0,
          duration: 0.5,
          ease: "power2.in",
        },
        "+=0.1"
      );

      // 5. Background overlay slides up out of the viewport
      tl.to(
        ".preloader-container",
        {
          yPercent: -100,
          duration: 0.9,
          ease: "power4.inOut",
        },
        "-=0.1"
      );
    }
  }, [showPreloader]);

  useEffect(() => {
    // Scroll listener for top arrow visibility
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);

    // Apply padding-bottom and custom preloader animations to document head
    const style = document.createElement("style");
    style.id = "global-widgets-custom-styles";
    style.innerHTML = `
      @media (max-width: 767px) {
        body {
          padding-bottom: 64px !important;
        }
      }
      .preloader-logo-card {
        position: relative;
        overflow: hidden;
      }
      .preloader-logo-card::after {
        content: '';
        position: absolute;
        top: -50%;
        left: -150%;
        width: 200%;
        height: 200%;
        background: linear-gradient(
          to right,
          rgba(255, 255, 255, 0) 0%,
          rgba(255, 255, 255, 0.4) 50%,
          rgba(255, 255, 255, 0) 100%
        );
        transform: rotate(30deg);
        animation: preloader-shine 2.2s infinite ease-in-out;
      }
      @keyframes preloader-shine {
        0% { left: -150%; }
        50% { left: 150%; }
        100% { left: 150%; }
      }
      .preloader-pulse-glow {
        animation: preloader-glow 2.5s infinite ease-in-out;
      }
      @keyframes preloader-glow {
        0%, 100% {
          transform: scale(1);
          box-shadow: 0 10px 25px -5px rgba(249, 115, 22, 0.15), 0 8px 10px -6px rgba(249, 115, 22, 0.15);
        }
        50% {
          transform: scale(1.04);
          box-shadow: 0 25px 40px -5px rgba(249, 115, 22, 0.35), 0 16px 20px -6px rgba(249, 115, 22, 0.35);
        }
      }
    `;
    document.head.appendChild(style);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      const el = document.getElementById("global-widgets-custom-styles");
      if (el) el.remove();
    };
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* 1. GSAP Premium Preloader */}
      {showPreloader && (
        <div className="fixed inset-0 bg-slate-950 z-[99999] flex flex-col items-center justify-center preloader-container">
          <div className="flex flex-col items-center text-center max-w-sm px-6">
            <div className="opacity-0 scale-75 preloader-logo-wrapper mb-8">
              <div className="bg-white p-5 rounded-3xl shadow-2xl preloader-logo-card preloader-pulse-glow">
                <img
                  src={logo}
                  alt="Logo"
                  className="h-16 w-auto object-contain"
                />
              </div>
            </div>
            <div className="h-[3.5px] w-48 bg-slate-900 rounded-full overflow-hidden preloader-bar-wrap opacity-0 translate-y-3">
              <div className="h-full w-full bg-gradient-to-r from-orange-500 via-pink-500 to-primary origin-left scale-x-0 preloader-bar shadow-[0_0_12px_rgba(249,115,22,0.5)]" />
            </div>
            <p className="text-slate-400 text-xs font-bold tracking-widest uppercase mt-6 opacity-0 preloader-text font-display translate-y-3">
              BrightTech Solutions
            </p>
          </div>
        </div>
      )}

      {/* 2. Coordinated Action Bar (Fixed Bottom - Mobile Only) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-slate-900 border-t border-slate-800 flex h-16 text-white font-sans text-xs select-none md:hidden">
        <a
          href="tel:+919876543210"
          className="flex-1 flex flex-col items-center justify-center gap-1 bg-[#f97316] hover:bg-[#ea580c] transition-colors duration-300 cursor-pointer"
        >
          <Phone className="h-4 w-4 md:h-5 md:w-5 text-white" />
          <span className="font-bold tracking-wider uppercase text-[10px]">Call</span>
        </a>
        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noreferrer"
          className="flex-1 flex flex-col items-center justify-center gap-1 bg-[#10b981] hover:bg-[#059669] transition-colors duration-300 cursor-pointer"
        >
          <svg className="h-4 w-4 md:h-5 md:w-5 fill-current text-white" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.967C16.528 2.011 14.075.993 11.45.993c-5.437 0-9.862 4.371-9.865 9.799-.001 1.77.466 3.498 1.354 5.03L1.922 21.847l6.233-1.637-.024-.03-.004.004zM16.58 13.56c-.303-.151-1.793-.88-2.073-.982-.28-.103-.483-.151-.686.151-.204.302-.79.982-.968 1.189-.178.208-.356.233-.66.082-.303-.151-1.28-.47-2.438-1.5-.902-.803-1.51-1.794-1.687-2.096-.178-.302-.019-.465.132-.616.136-.135.303-.353.454-.528.151-.176.202-.302.302-.503.102-.202.051-.378-.025-.529-.076-.151-.686-1.649-.94-2.253-.247-.597-.5-.516-.686-.525-.178-.008-.38-.01-.582-.01-.202 0-.53.075-.807.378-.278.302-1.06 1.031-1.06 2.516s1.079 2.918 1.23 3.12c.152.201 2.122 3.208 5.14 4.503.718.308 1.278.492 1.714.631.721.23 1.376.198 1.894.121.578-.087 1.793-.73 2.047-1.436.254-.705.254-1.309.178-1.436-.076-.127-.28-.202-.584-.352z" />
          </svg>
          <span className="font-bold tracking-wider uppercase text-[10px]">WhatsApp</span>
        </a>
        <a
          href="mailto:info@brighttech.com"
          className="flex-1 flex flex-col items-center justify-center gap-1 bg-[#0ea5e9] hover:bg-[#0284c7] transition-colors duration-300 cursor-pointer"
        >
          <Mail className="h-4 w-4 md:h-5 md:w-5 text-white" />
          <span className="font-bold tracking-wider uppercase text-[10px]">Email</span>
        </a>
      </div>

      {/* 3. Floating Scroll-To-Top Button */}
      {showScrollTop && (
        <button
          onClick={handleScrollTop}
          className="fixed bottom-20 right-6 z-45 w-12 h-12 bg-slate-900 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-orange-500 border border-slate-800 transition-all duration-300 hover:scale-110 cursor-pointer"
          aria-label="Scroll to Top"
        >
          <ArrowUp className="h-5 w-5 stroke-current" />
        </button>
      )}
    </>
  );
}

export default GlobalWidgets;
