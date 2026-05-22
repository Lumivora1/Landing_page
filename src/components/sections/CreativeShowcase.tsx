import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reveal from "./Reveal";

gsap.registerPlugin(ScrollTrigger);

const showcaseItems = [
  {
    id: 1,
    title: "Brand Identity Genesis",
    category: "Multimodal Output",
    img: "/Multimodal Intelligence/Brand Identy.png",
  },
  {
    id: 2,
    title: "Neural Architecture",
    category: "Concept Art",
    img: "/Multimodal Intelligence/17.png",
  },
  {
    id: 3,
    title: "Cinematic Product Shot",
    category: "Marketing Asset",
    img: "/Multimodal Intelligence/18.png",
  },
];

export default function CreativeShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".showcase-card");
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 80, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const featured = showcaseItems[0];
  const side = showcaseItems.slice(1);

  return (
    <section ref={containerRef} id="showcase" className="relative py-32 px-6 bg-[#08000F] text-foreground overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-14">
          <Reveal>
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary/70 mb-3 block">
              MOST POPULAR
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
              Creative <span className="italic font-light text-white/60">Showcase.</span>
            </h2>
          </Reveal>
        </div>

        {/* Cards Layout: Featured left + 2 stacked right */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          
          {/* ─── Featured Large Card (Left) ─── */}
          <div className="md:col-span-5 showcase-card group relative overflow-hidden rounded-[2rem] cursor-pointer min-h-[480px] md:min-h-[560px] border border-white/5">
            <img
              src={featured.img}
              alt={featured.title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-7">
              <h3 className="text-3xl md:text-4xl font-extrabold text-white leading-tight mb-2 tracking-tight">
                {featured.title}
              </h3>
              <p className="text-sm text-white/50 font-medium max-w-[280px] leading-relaxed">
                {featured.category} — Explore the infinite possibilities of generative visual systems.
              </p>
            </div>

            {/* Hover border glow */}
            <div className="absolute inset-0 border-2 border-white/0 group-hover:border-primary/30 rounded-[2rem] transition-colors duration-500 pointer-events-none" />
          </div>

          {/* ─── Right Column: 2 Stacked Cards ─── */}
          <div className="md:col-span-7 flex flex-col gap-5">
            {side.map((item) => (
              <div
                key={item.id}
                className="showcase-card group relative overflow-hidden rounded-[2rem] cursor-pointer flex-1 min-h-[230px] md:min-h-[268px] border border-white/5"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 flex items-end justify-between">
                  <div>
                    <h3 className="text-2xl font-extrabold text-white tracking-tight leading-tight mb-1">
                      {item.title}
                    </h3>
                    <span className="text-xs text-white/40 font-medium uppercase tracking-widest">
                      {item.category}
                    </span>
                  </div>

                  {/* Arrow icon */}
                  <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white/60 group-hover:bg-primary/30 group-hover:text-white transition-all duration-300 shrink-0 ml-4">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M7 17L17 7M17 7H7M17 7V17" />
                    </svg>
                  </div>
                </div>

                {/* Hover border glow */}
                <div className="absolute inset-0 border-2 border-white/0 group-hover:border-primary/30 rounded-[2rem] transition-colors duration-500 pointer-events-none" />
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
