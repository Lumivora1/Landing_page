import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reveal from "./Reveal";
import { Edit3, BrainCircuit, Layers, ImageIcon } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function TechnicalDiagram() {
  const containerRef = useRef<HTMLDivElement>(null);
  const radarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Fade in text blocks
      const texts = gsap.utils.toArray<HTMLElement>(".diagram-text");
      texts.forEach((text) => {
        gsap.fromTo(
          text,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 70%",
            },
          }
        );
      });

      // Animate rings initial entrance
      const rings = gsap.utils.toArray<HTMLElement>(".diagram-ring");
      gsap.fromTo(
        rings,
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          stagger: 0.15,
          duration: 1.2,
          ease: "back.out(1.2)",
          scrollTrigger: {
            trigger: radarRef.current,
            start: "top 80%",
          },
        }
      );

      // Animate nodes initial pop in
      const nodes = gsap.utils.toArray<HTMLElement>(".diagram-node");
      gsap.fromTo(
        nodes,
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          stagger: 0.1,
          delay: 0.8,
          duration: 0.5,
          ease: "back.out(2)",
          scrollTrigger: {
            trigger: radarRef.current,
            start: "top 80%",
          },
        }
      );

      // 1. Counter-Rotating Infinite Engine with Self-Uprighting Nodes
      // Ring 1 (Outer ring)
      gsap.to(".ring-1", {
        rotation: 360,
        duration: 80,
        repeat: -1,
        ease: "none",
      });

      // Ring 2
      gsap.to(".ring-2", {
        rotation: -360,
        duration: 70,
        repeat: -1,
        ease: "none",
      });

      // Ring 3 (Holds the BrainCircuit node)
      gsap.to(".ring-3", {
        rotation: 360,
        duration: 45,
        repeat: -1,
        ease: "none",
      });
      // Keep Ring 3 nodes perfectly upright while orbiting
      gsap.to(".ring-3-node", {
        rotation: -360,
        duration: 45,
        repeat: -1,
        ease: "none",
      });

      // Ring 4 (Holds Edit3 and Layers nodes)
      gsap.to(".ring-4", {
        rotation: -360,
        duration: 35,
        repeat: -1,
        ease: "none",
      });
      // Keep Ring 4 nodes perfectly upright while orbiting
      gsap.to(".ring-4-node", {
        rotation: 360,
        duration: 35,
        repeat: -1,
        ease: "none",
      });

      // Ring 5 (Inner Ring, holds ImageIcon node)
      gsap.to(".ring-5", {
        rotation: 360,
        duration: 25,
        repeat: -1,
        ease: "none",
      });
      // Keep Ring 5 nodes perfectly upright while orbiting
      gsap.to(".ring-5-node", {
        rotation: -360,
        duration: 25,
        repeat: -1,
        ease: "none",
      });

      // 2. Rotating Radar Sweep Line with trail
      gsap.to(".radar-sweep", {
        rotation: 360,
        duration: 6,
        repeat: -1,
        ease: "none",
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="architecture" className="relative py-20 px-6 bg-[#08000F] text-foreground overflow-hidden">
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-accent mb-6">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
              Creative intelligence workflow
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white">
              The System <span className="italic font-light text-white/60">Architecture.</span>
            </h2>
          </Reveal>
        </div>

        {/* Mobile text blocks */}
        <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-8 mb-16">
          <div className="glass-strong p-6 rounded-2xl border border-white/5 diagram-text">
            <h3 className="text-primary font-bold tracking-widest text-xs uppercase mb-2">01. Input Parsing</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">Extracts semantic meaning from multi-format prompts including text, reference images, and brand guidelines.</p>
          </div>
          <div className="glass-strong p-6 rounded-2xl border border-white/5 diagram-text">
            <h3 className="text-accent font-bold tracking-widest text-xs uppercase mb-2">02. Intelligence Engine</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">Orchestrates the creative logic, combining layout constraints with requested stylistic nuances.</p>
          </div>
          <div className="glass-strong p-6 rounded-2xl border border-white/5 diagram-text">
            <h3 className="text-success font-bold tracking-widest text-xs uppercase mb-2">03. Multimodal Pipeline</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">High-performance diffusion networks process the foundational visuals across parallel rendering paths.</p>
          </div>
          <div className="glass-strong p-6 rounded-2xl border border-white/5 diagram-text">
            <h3 className="text-warning font-bold tracking-widest text-xs uppercase mb-2">04. Asset Output</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">Delivers production-ready creative assets scaled, denoised, and organized automatically.</p>
          </div>
        </div>

        {/* Desktop Layout Area */}
        <div className="relative w-full max-w-[950px] mx-auto min-h-[400px] lg:min-h-[600px] flex items-center justify-center">
          
          {/* Desktop Corner Texts wrapped in premium glassmorphic boxes */}
          <div className="hidden lg:block absolute top-0 left-0 lg:left-4 w-64 text-left diagram-text z-20 glass-strong p-5 rounded-2xl border border-white/5 shadow-lg hover:border-primary/30 transition-all duration-300">
            <h3 className="text-primary font-bold tracking-widest text-xs uppercase mb-2 flex items-center gap-2">
              <Edit3 size={14} /> Input Parsing
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Extracts semantic meaning from multi-format prompts including text, reference images, and brand guidelines.
            </p>
          </div>

          <div className="hidden lg:block absolute top-0 right-0 lg:right-4 w-64 text-left diagram-text z-20 glass-strong p-5 rounded-2xl border border-white/5 shadow-lg hover:border-accent/30 transition-all duration-300">
            <h3 className="text-accent font-bold tracking-widest text-xs uppercase mb-2 flex items-center gap-2">
              <BrainCircuit size={14} /> Intelligence Engine
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Orchestrates the creative logic, combining layout constraints with requested stylistic nuances.
            </p>
          </div>

          <div className="hidden lg:block absolute bottom-0 left-0 lg:left-4 w-64 text-left diagram-text z-20 glass-strong p-5 rounded-2xl border border-white/5 shadow-lg hover:border-success/30 transition-all duration-300">
            <h3 className="text-success font-bold tracking-widest text-xs uppercase mb-2 flex items-center gap-2">
              <Layers size={14} /> Multimodal Pipeline
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              High-performance diffusion networks process the foundational visuals across parallel rendering paths.
            </p>
          </div>

          <div className="hidden lg:block absolute bottom-0 right-0 lg:right-4 w-64 text-left diagram-text z-20 glass-strong p-5 rounded-2xl border border-white/5 shadow-lg hover:border-warning/30 transition-all duration-300">
            <h3 className="text-warning font-bold tracking-widest text-xs uppercase mb-2 flex items-center gap-2">
              <ImageIcon size={14} /> Asset Output
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Delivers production-ready creative assets scaled, denoised, and organized automatically.
            </p>
          </div>

          {/* Central Radar / Circles Component */}
          <div className="relative w-full max-w-[350px] lg:max-w-[500px] aspect-square flex items-center justify-center">
            
            {/* The Rotating Radar Container */}
            <div ref={radarRef} className="absolute inset-0 flex items-center justify-center">
              
              {/* Outer Ring (Ring 1) - Slowly orbiting */}
              <div className="diagram-ring ring-1 absolute w-full h-full rounded-full border border-white/5 bg-white/[0.01] shadow-[0_0_50px_rgba(0,0,0,0.5)] flex items-center justify-center">
                {/* Connecting path visualization */}
                <div className="absolute top-0 -left-10 w-20 h-px bg-primary/20 rotate-45 transform origin-right" />
              </div>
              
              {/* Ring 2 - Reverse Orbiting */}
              <div className="diagram-ring ring-2 absolute w-[80%] h-[80%] rounded-full border border-dashed border-white/10 bg-secondary/5 shadow-[0_10px_30px_rgba(0,0,0,0.4)] flex items-center justify-center" />
              
              {/* Ring 3 - Holds the BrainCircuit node */}
              <div className="diagram-ring ring-3 absolute w-[60%] h-[60%] rounded-full border border-white/20 bg-secondary/20 backdrop-blur-sm shadow-[0_10px_30px_rgba(0,0,0,0.5)] flex items-center justify-center">
                {/* Node on Ring 3 (Equipped with self-uprighting className ring-3-node) */}
                <div className="diagram-node ring-3-node absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-secondary border-2 border-accent flex items-center justify-center shadow-[0_0_15px_var(--color-accent)] z-30">
                  <BrainCircuit size={18} className="text-accent" />
                </div>
              </div>
              
              {/* Ring 4 - Counter-orbiting, holds Edit3 and Layers nodes */}
              <div className="diagram-ring ring-4 absolute w-[40%] h-[40%] rounded-full border border-primary/20 bg-primary/5 shadow-[0_10px_30px_rgba(0,0,0,0.6)] flex items-center justify-center">
                {/* Nodes on Ring 4 (Equipped with ring-4-node for self-uprighting) */}
                <div className="diagram-node ring-4-node absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 w-13 h-13 rounded-full bg-secondary border-2 border-primary flex items-center justify-center shadow-[0_0_15px_var(--color-primary)] z-30">
                  <Edit3 size={20} className="text-primary" />
                </div>
                <div className="diagram-node ring-4-node absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 w-13 h-13 rounded-full bg-secondary border-2 border-success flex items-center justify-center shadow-[0_0_15px_var(--color-success)] z-30">
                  <Layers size={20} className="text-success" />
                </div>
              </div>
              
              {/* Ring 5 (Inner Core) - Holds ImageIcon node */}
              <div className="diagram-ring ring-5 absolute w-[20%] h-[20%] rounded-full border border-white/20 bg-secondary/80 flex items-center justify-center shadow-[0_10px_30px_rgba(0,0,0,0.8)] z-10">
                {/* Node on Ring 5 (Equipped with ring-5-node for self-uprighting) */}
                <div className="diagram-node ring-5-node absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-11 h-11 rounded-full bg-secondary border-2 border-warning flex items-center justify-center shadow-[0_0_15px_var(--color-warning)] z-30">
                  <ImageIcon size={18} className="text-warning" />
                </div>
              </div>
              
              {/* The Absolute Center Node (Static core) */}
              <div className="diagram-node absolute w-12 h-12 rounded-full bg-primary shadow-[0_0_45px_rgba(79,124,255,0.7)] flex items-center justify-center z-40 border-4 border-white/10">
                <div className="w-2.5 h-2.5 rounded-full bg-white animate-pulse" />
              </div>

              {/* 3. Infinite Radar Scanning Laser Sweep Overlay */}
              <div className="radar-sweep absolute inset-0 rounded-full pointer-events-none opacity-30 bg-[conic-gradient(from_0deg,rgba(79,124,255,0.25)_0deg,transparent_90deg)] z-20" />

            </div>

            {/* Static Crosshairs (Do not rotate) */}
            <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none" />
            <div className="absolute h-full w-px bg-gradient-to-b from-transparent via-white/25 to-transparent pointer-events-none" />
            
            {/* Outer Target Markers */}
            <div className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 border-primary bg-background" />
            <div className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 border-accent bg-background" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 border-success bg-background" />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-4 h-4 rounded-full border-2 border-warning bg-background" />
          </div>
        </div>

      </div>
    </section>
  );
}
