import Reveal from "./Reveal";

const features = [
  { 
    title: "Generative Visual Engine", 
    icon: "/Multimodal Intelligence/Generative Visual Engine_icon.png", 
    desc: "Creates images and visual concepts from prompts, generating design variations automatically.",
    image: "/Multimodal Intelligence/Generative Visual Engine.png"
  },
  { 
    title: "Multimodal Intelligence", 
    icon: "/Multimodal Intelligence/Multimodal Intelligence (2).png", 
    desc: "Processes text, ideas, and structured inputs to accurately convert concepts into visual outputs.",
    image: "/Multimodal Intelligence/Multimodal Intelligence.png"
  },
  { 
    title: "Design Automation", 
    icon: "/Multimodal Intelligence/Design Automation_icon.png", 
    desc: "Generates branding and marketing assets while supporting rapid creative prototyping.",
    image: "/Multimodal Intelligence/Design Automation.png"
  },
  { 
    title: "AI Image Enhancement", 
    icon: "/Multimodal Intelligence/AI Image Enhancement (2).png", 
    desc: "Enhances existing visuals, improving overall image quality and composition automatically.",
    image: "/Multimodal Intelligence/AI Image Enhancement.png"
  },
  { 
    title: "Enterprise AI APIs", 
    icon: "/Multimodal Intelligence/Enterprise AI APIs (2).png", 
    desc: "Deploy raw inference power directly into standard application pipelines.",
    image: "/Multimodal Intelligence/Enterprise AI APIs.png"
  },
  { 
    title: "3D Asset Pipeline", 
    icon: "/Multimodal Intelligence/3D Asset Pipeline icon.png", 
    desc: "Generate production-ready digital wireframes and spatial assets from simple 2D inputs.",
    image: "/Multimodal Intelligence/3D Asset Pipeline (3).png"
  }
];

export default function Features() {
  return (
    <section id="features" className="relative py-32 px-6 bg-[#20222F] text-foreground overflow-hidden z-10">
      {/* Background glow elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-primary/5 blur-[150px] pointer-events-none rounded-[100%]" />
      
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-primary mb-6">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
              Platform Capabilities
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
              The Creative <span className="italic font-light text-white/60">Infrastructure.</span>
            </h2>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className="bg-secondary/40 backdrop-blur-sm border border-white/5 rounded-[2.5rem] p-4 group hover:bg-secondary/60 transition-colors cursor-pointer relative overflow-hidden shadow-lg hover:border-white/10">
                {/* Top Badge (only on first item) */}
                {i === 0 && (
                  <div className="absolute top-8 left-8 z-10 bg-primary/20 w-8 h-8 flex items-center justify-center rounded-full backdrop-blur-md shadow-[0_0_10px_var(--color-primary)]">
                    <span className="text-white text-[10px]">✨</span>
                  </div>
                )}
                
                {/* Image Area */}
                <div className="w-full aspect-[3/4] rounded-[2rem] overflow-hidden mb-6 relative bg-black/40 shadow-inner">
                  <img 
                    src={f.image} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90" 
                    alt={f.title} 
                  />
                  {/* Subtle inner shadow/gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />
                  <div className="absolute inset-0 shadow-[inset_0_0_20px_rgba(0,0,0,0.5)] rounded-[2rem]" />
                </div>

                {/* Text Area */}
                <div className="flex items-center justify-between px-3 pb-3">
                  <div className="pr-4">
                    <h3 className="text-white font-semibold text-[17px] tracking-tight leading-tight mb-1">{f.title}</h3>
                    <p className="text-white/40 text-[11px] leading-snug line-clamp-2">{f.desc}</p>
                  </div>
                  <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center shrink-0 group-hover:border-white group-hover:bg-[#a855f7] group-hover:shadow-[0_0_20px_rgba(168,85,247,0.7)] transition-all duration-300 overflow-hidden">
                    <img src={f.icon} alt={f.title + " icon"} className="w-7 h-7 object-contain transition-all duration-300 group-hover:brightness-0 group-hover:invert" />
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
