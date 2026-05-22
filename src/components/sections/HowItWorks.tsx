import Reveal from "./Reveal";
import { Sparkles, Cpu, Layers, Send } from "lucide-react";

const STEPS = [
  {
    n: "01",
    label: "STEP ONE",
    badgeSub: "INPUT",
    title: "Prompt & Intent Parsing",
    desc: "Natural language inputs, style seeds, and spatial layer controls are semantically parsed for artistic weight and layout intent.",
    badgeColor: "bg-gradient-to-br from-primary to-[#7a6bb5] text-white",
    pointerColor: "border-t-[#7a6bb5]",
    icon: <Sparkles className="w-12 h-12 md:w-16 md:h-16 text-primary drop-shadow-[0_0_15px_rgba(122,107,181,0.5)]" />,
    pointerDir: "down",
    cardPointer: "right",
    themeText: "text-primary",
    themeBg: "bg-primary",
    gradStart: "#60519b",
    gradEnd: "#7a6bb5",
    hoverStroke: "group-hover:stroke-primary/40",
    hoverGlow: "group-hover:drop-shadow-[0_12px_32px_rgba(96,81,155,0.25)]",
    // Cutout: Top-Left (110x110)
    svgPath: "M 110,20 C 110,9 119,0 130,0 H 280 C 291,0 300,9 300,20 V 280 C 300,291 291,300 280,300 H 20 C 9,300 0,291 0,280 V 130 C 0,119 9,110 20,110 H 90 C 101,110 110,101 110,90 V 20 Z",
    textPos: "absolute top-[42%] left-[8%] right-[8%] bottom-[8%]",
    iconPos: "absolute top-[2%] right-[2%] w-[33.3%] h-[33.3%] flex items-center justify-center"
  },
  {
    n: "02",
    label: "STEP TWO",
    badgeSub: "MAPPING",
    title: "Latent Space Mapping",
    desc: "Intent vectors are mapped to high-dimensional latent space, aligning lightning variables, style coordinates, and depth grids.",
    badgeColor: "bg-gradient-to-br from-cyan-500 to-blue-600 text-white",
    pointerColor: "border-t-blue-600",
    icon: <Cpu className="w-12 h-12 md:w-16 md:h-16 text-cyan-400 drop-shadow-[0_0_15px_rgba(6,182,212,0.5)]" />,
    pointerDir: "down",
    cardPointer: "down",
    themeText: "text-cyan-400",
    themeBg: "bg-cyan-400",
    gradStart: "#06b6d4",
    gradEnd: "#2563eb",
    hoverStroke: "group-hover:stroke-cyan-500/40",
    hoverGlow: "group-hover:drop-shadow-[0_12px_32px_rgba(6,182,212,0.25)]",
    // Cutout: Top-Right (110x110) -> x from 190 to 300
    svgPath: "M 20,0 H 170 C 181,0 190,9 190,20 V 90 C 190,101 199,110 210,110 H 280 C 291,110 300,119 300,130 V 280 C 300,291 291,300 280,300 H 20 C 9,300 0,291 0,280 V 20 C 0,9 9,0 20,0 Z",
    textPos: "absolute top-[42%] left-[8%] right-[8%] bottom-[8%]",
    iconPos: "absolute top-[2%] left-[2%] w-[33.3%] h-[33.3%] flex items-center justify-center"
  },
  {
    n: "03",
    label: "STEP THREE",
    badgeSub: "SYNTHESIS",
    title: "Neural Layer Synthesis",
    desc: "Proprietary diffusion blocks execute parallel denoising runs, progressively resolving textures, layers, and 8K visual clarity.",
    badgeColor: "bg-gradient-to-br from-[#2EE59D] to-[#20ba7e] text-white",
    pointerColor: "border-b-[#20ba7e]",
    icon: <Layers className="w-12 h-12 md:w-16 md:h-16 text-[#2EE59D] drop-shadow-[0_0_15px_rgba(46,229,157,0.5)]" />,
    pointerDir: "up",
    cardPointer: "left",
    themeText: "text-[#2EE59D]",
    themeBg: "bg-[#2EE59D]",
    gradStart: "#2EE59D",
    gradEnd: "#20ba7e",
    hoverStroke: "group-hover:stroke-[#2EE59D]/40",
    hoverGlow: "group-hover:drop-shadow-[0_12px_32px_rgba(46,229,157,0.25)]",
    // Cutout: Bottom-Right (110x110) -> x from 190 to 300, y from 190 to 300
    svgPath: "M 20,0 H 280 C 291,0 300,9 300,20 V 170 C 300,181 291,190 280,190 H 210 C 199,190 190,199 190,210 V 280 C 190,291 181,300 170,300 H 20 C 9,300 0,291 0,280 V 20 C 0,9 9,0 20,0 Z",
    textPos: "absolute top-[8%] left-[8%] right-[8%] bottom-[42%]",
    iconPos: "absolute bottom-[2%] left-[2%] w-[33.3%] h-[33.3%] flex items-center justify-center"
  },
  {
    n: "04",
    label: "STEP FOUR",
    badgeSub: "DELIVERY",
    title: "High-Speed Delivery",
    desc: "Completed neural packages compile instantly, dispatching high-fidelity studio assets via ultra-low-latency developer APIs.",
    badgeColor: "bg-gradient-to-br from-purple-600 to-pink-500 text-white",
    pointerColor: "border-b-pink-500",
    icon: <Send className="w-12 h-12 md:w-16 md:h-16 text-pink-400 drop-shadow-[0_0_15px_rgba(236,72,153,0.5)]" />,
    pointerDir: "up",
    cardPointer: "up",
    themeText: "text-pink-400",
    themeBg: "bg-pink-400",
    gradStart: "#9333ea",
    gradEnd: "#ec4899",
    hoverStroke: "group-hover:stroke-pink-500/40",
    hoverGlow: "group-hover:drop-shadow-[0_12px_32px_rgba(236,72,153,0.25)]",
    // Cutout: Bottom-Left (110x110) -> x from 0 to 110, y from 190 to 300
    svgPath: "M 20,0 H 280 C 291,0 300,9 300,20 V 280 C 300,291 291,300 280,300 H 130 C 119,300 110,291 110,280 V 210 C 110,199 101,190 90,190 H 20 C 9,190 0,181 0,170 V 20 C 0,9 9,0 20,0 Z",
    textPos: "absolute top-[8%] left-[8%] right-[8%] bottom-[42%]",
    iconPos: "absolute bottom-[2%] right-[2%] w-[33.3%] h-[33.3%] flex items-center justify-center"
  }
];

export default function HowItWorks() {
  return (
    <section id="how" className="relative py-32 px-6 bg-[#08000F] text-foreground overflow-hidden">
      
      {/* Background Radial Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(96,81,155,0.06)_0%,transparent_70%)] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-5xl">
        
        {/* Header Block */}
        <div className="text-center mb-20">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-accent mb-6">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
              SYSTEM PIPELINE
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4 leading-none">
              Cinematic <span className="italic font-light text-white/60">Synthesis Pipeline.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="max-w-md mx-auto text-xs sm:text-sm text-muted-foreground">
              Engineered with proprietary latent diffusion systems and parallel NVIDIA clusters to parse ideas into studio-grade outputs.
            </p>
          </Reveal>
        </div>

        {/* 2x2 Quadrant Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12 max-w-[760px] mx-auto items-center justify-center">
          {STEPS.map((step, idx) => {
            const isStepOne = idx === 0;
            const isStepTwo = idx === 1;
            const isStepThree = idx === 2;
            const isStepFour = idx === 3;

            return (
              <Reveal key={idx} delay={idx * 0.1}>
                <div className="relative w-full max-w-[350px] aspect-square mx-auto select-none group">
                  
                  {/* Dynamic style block for fluid card and connection arrow hover transitions */}
                  <style dangerouslySetInnerHTML={{__html: `
                    .step-card-path-${idx} {
                      fill: #212330;
                      transition: fill 0.5s ease;
                    }
                    .group:hover .step-card-path-${idx} {
                      fill: url(#hover-grad-${idx}) !important;
                    }
                    .step-pointer-${idx} {
                      transition: border-color 0.5s ease;
                    }
                    .group:hover .step-pointer-${idx} {
                      border-left-color: ${step.gradStart} !important;
                      border-top-color: ${step.gradStart} !important;
                      border-right-color: ${step.gradStart} !important;
                      border-bottom-color: ${step.gradStart} !important;
                    }
                  `}} />

                  {/* Background Custom L-Shape SVG Container (Crisp glass-card fill with hover glows) */}
                  <div className={`absolute inset-0 w-full h-full filter drop-shadow-[0_12px_32px_rgba(0,0,0,0.5)] ${step.hoverGlow} pointer-events-none transition-all duration-500`}>
                    <svg viewBox="0 0 300 300" className={`w-full h-full transition-colors duration-500 stroke-white/[0.08] ${step.hoverStroke}`} strokeWidth="1.5">
                      <defs>
                        <linearGradient id={`hover-grad-${idx}`} x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor={step.gradStart} stopOpacity={0.16} />
                          <stop offset="100%" stopColor={step.gradEnd} stopOpacity={0.16} />
                        </linearGradient>
                      </defs>
                      <path d={step.svgPath} className={`step-card-path-${idx}`} />
                    </svg>
                  </div>

                  {/* 1. Step Badge */}
                  <div 
                    className={`absolute w-[38%] h-[38%] rounded-[22%] p-5 flex flex-col justify-between ${step.badgeColor} shadow-[0_15px_30px_rgba(0,0,0,0.5)] border-t border-white/20 z-20 transition-all duration-500 group-hover:scale-110 group-hover:shadow-[0_20px_40px_rgba(0,0,0,0.7)] ${
                      isStepOne ? "top-0 left-0" :
                      isStepTwo ? "top-0 right-0" :
                      isStepThree ? "bottom-0 right-0" :
                      "bottom-0 left-0"
                    }`}
                  >
                    <span className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tighter leading-none drop-shadow-md">{step.n}</span>
                    <span className="text-[9px] sm:text-[11px] uppercase tracking-widest font-black opacity-95 leading-none">{step.badgeSub}</span>
                    
                    {/* Tiny speech bubble pointer attached to block */}
                    {step.pointerDir === "down" && (
                      <div className={`absolute bottom-[-5px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-t-[5px] ${step.pointerColor}`} />
                    )}
                    {step.pointerDir === "up" && (
                      <div className={`absolute top-[-5px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-b-[5px] ${step.pointerColor}`} />
                    )}
                  </div>

                  {/* 2. Icon Area placed inside Cutout area */}
                  <div className={`${step.iconPos} z-10`}>
                    <div className="flex items-center justify-center p-3 rounded-2xl transition-all duration-700 group-hover:scale-110 group-hover:rotate-12 bg-white/[0.04] border border-white/10 shadow-[inset_0_0_20px_rgba(255,255,255,0.02)] backdrop-blur-sm">
                      {step.icon}
                    </div>
                  </div>

                  {/* 3. Text Block Content */}
                  <div className={`${step.textPos} flex flex-col justify-center z-10 text-left px-2`}>
                    <div className="flex items-center gap-2 mb-2">
                      {/* Round plus icon */}
                      <div className={`w-4 h-4 rounded-full ${step.themeBg} flex items-center justify-center text-[10px] font-black text-background leading-none shadow-sm`}>+</div>
                      <h3 className={`text-[10px] font-black uppercase tracking-widest ${step.themeText}`}>{step.label}</h3>
                    </div>
                    
                    {/* Title */}
                    <h4 className="text-[14px] font-extrabold text-white mb-2 leading-tight transition-colors duration-300 drop-shadow-sm">
                      {step.title}
                    </h4>

                    {/* Description Text */}
                    <p className="text-[10px] sm:text-[11px] text-white/50 leading-[1.6] font-medium pr-2">
                      {step.desc}
                    </p>
                  </div>

                  {/* 4. Tiny Decorative Outer Pointer (emulating connection points merging into the card) */}
                  {step.cardPointer === "right" && (
                    <div className={`absolute right-[-5px] top-[50%] -translate-y-1/2 w-0 h-0 border-t-[5px] border-t-transparent border-b-[5px] border-b-transparent border-l-[5px] border-l-[#212330] step-pointer-${idx}`} />
                  )}
                  {step.cardPointer === "down" && (
                    <div className={`absolute bottom-[-5px] left-[50%] -translate-x-1/2 w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-t-[5px] border-t-[#212330] step-pointer-${idx}`} />
                  )}
                  {step.cardPointer === "left" && (
                    <div className={`absolute left-[-5px] top-[50%] -translate-y-1/2 w-0 h-0 border-t-[5px] border-t-transparent border-b-[5px] border-b-transparent border-r-[5px] border-r-[#212330] step-pointer-${idx}`} />
                  )}
                  {step.cardPointer === "up" && (
                    <div className={`absolute top-[-5px] left-[50%] -translate-x-1/2 w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-b-[5px] border-b-[#212330] step-pointer-${idx}`} />
                  )}

                </div>
              </Reveal>
            );
          })}
        </div>

      </div>
    </section>
  );
}


