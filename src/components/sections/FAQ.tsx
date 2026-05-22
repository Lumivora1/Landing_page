import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

interface PushpinProps {
  color: string;
}


function Pushpin({ color }: PushpinProps) {
  return (
    <svg
      width="28"
      height="36"
      viewBox="0 0 28 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="filter drop-shadow-[0_6px_6px_rgba(0,0,0,0.5)]"
    >
      {/* Needle / Metal pin */}
      <line x1="14" y1="18" x2="14" y2="34" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
      
      {/* Base of Pin Head (Glass cylinder) */}
      <rect x="6" y="14" width="16" height="4" rx="1.5" fill={color} />
      
      {/* Neck */}
      <rect x="9" y="7" width="10" height="7" rx="1" fill={color} opacity="0.9" />
      
      {/* Top Cap */}
      <rect x="5" y="2" width="18" height="5" rx="2" fill={color} />
      
      {/* Highlight Shine (Gives a glassy, realistic look) */}
      <rect x="8" y="4" width="3" height="12" rx="0.5" fill="#ffffff" opacity="0.45" />
    </svg>
  );
}

const faqs = [
  {
    index: "01",
    q: "What does Lumivora actually do?",
    a: "Lumivora acts as a generative creative intelligence layer. It uses multimodal AI to process text, ideas, and structured inputs to generate, enhance, and transform visual assets automatically.",
    pinColor: "#3b82f6", // Blue
    pinRotation: 6,
    cardRotation: "lg:rotate-[-2deg]",
    accentClass: "text-blue-400/80",
    borderHoverClass: "hover:border-blue-500/30",
    glowClass: "group-hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]",
    bgGradient: "from-blue-500/5",
  },
  {
    index: "02",
    q: "What is the Creative Enhancement System?",
    a: "It is an automated design feature that takes your existing visual assets or rough concepts and intelligently improves their quality, composition, and resolution for production.",
    pinColor: "#10b981", // Emerald
    pinRotation: -4,
    cardRotation: "lg:rotate-[1.5deg]",
    accentClass: "text-emerald-400/80",
    borderHoverClass: "hover:border-emerald-500/30",
    glowClass: "group-hover:shadow-[0_0_30px_rgba(16,185,129,0.15)]",
    bgGradient: "from-emerald-500/5",
  },
  {
    index: "03",
    q: "Can I use it for branding and marketing?",
    a: "Absolutely. Our Design Automation pipeline allows you to generate brand-aligned marketing assets and supports rapid creative prototyping at enterprise scale.",
    pinColor: "#ef4444", // Red/Orange
    pinRotation: 8,
    cardRotation: "lg:rotate-[-1.5deg]",
    accentClass: "text-red-400/80",
    borderHoverClass: "hover:border-red-500/30",
    glowClass: "group-hover:shadow-[0_0_30px_rgba(239,68,68,0.15)]",
    bgGradient: "from-red-500/5",
  },
  {
    index: "04",
    q: "Is there a setup time for the visual engine?",
    a: "The platform is ready immediately via our cloud interface. For deep multimodal integration into your proprietary workflows, our API provides robust and immediate access.",
    pinColor: "#fbbf24", // Yellow/Amber
    pinRotation: -5,
    cardRotation: "lg:rotate-[2deg]",
    accentClass: "text-amber-400/80",
    borderHoverClass: "hover:border-amber-500/30",
    glowClass: "group-hover:shadow-[0_0_30px_rgba(251,191,36,0.15)]",
    bgGradient: "from-amber-500/5",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="relative py-32 bg-[#0c0a14] text-[#E6EDF7] overflow-hidden border-t border-white/5 select-none flex flex-col justify-center items-center w-full">
      
      {/* Huge Background Heading ("Frequently") */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 text-[14vw] font-black uppercase tracking-[0.1em] text-white/[0.015] select-none pointer-events-none leading-none z-0 whitespace-nowrap text-center">
        Frequently
      </div>

      {/* Space-like Ambient Background Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-primary/10 blur-[180px] rounded-full pointer-events-none z-0" />
      <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-accent/5 blur-[120px] rounded-full pointer-events-none z-0" />

      <div className="relative z-10 mx-auto max-w-6xl w-full px-6 flex flex-col items-center">
        
        {/* Title & Subtitle */}
        <div className="text-center mb-20 px-6">
          <SectionHeading
            eyebrow="FAQ"
            title={<>Visual Intelligence  <span className="italic font-light text-white/60">Guide</span></>}
            description="Quick way to understand your immediate needs"
            align="center"
          />
        </div>

        {/* Tilted FAQ Pinned Notes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 items-stretch w-full mt-4">
          {faqs.map((faq, i) => {
            return (
              <Reveal key={faq.index} delay={i * 0.15}>
                <div 
                  className={`group relative flex flex-col justify-start p-8 pt-14 rounded-3xl bg-[#13141f]/70 border border-white/5 backdrop-blur-md transition-all duration-500 ${faq.cardRotation} hover:rotate-0 hover:-translate-y-3 cursor-default h-full shadow-[0_12px_28px_rgba(0,0,0,0.4)] hover:shadow-[0_20px_45px_rgba(0,0,0,0.6)] ${faq.borderHoverClass} ${faq.glowClass}`}
                >
                  {/* Subtle Accent Glow inside the card */}
                  <div className={`absolute inset-0 rounded-3xl bg-gradient-to-b ${faq.bgGradient} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

                  {/* 3D Pushpin */}
                  <div className="absolute top-[-16px] left-1/2 -translate-x-1/2 pointer-events-none z-25">
                    <div 
                      className="transition-transform duration-500 group-hover:scale-110 group-hover:rotate-0 origin-bottom" 
                      style={{ transform: `rotate(${faq.pinRotation}deg)` }}
                    >
                      <Pushpin color={faq.pinColor} />
                    </div>
                  </div>

                  {/* Index Number */}
                  <span className={`text-5xl font-black absolute top-6 left-6 font-sans select-none tracking-wider opacity-10 ${faq.accentClass}`}>
                    {faq.index}
                  </span>

                  {/* FAQ Content */}
                  <div className="relative z-10 flex flex-col h-full mt-2">
                    <h3 className="text-lg font-bold text-white mb-4 tracking-tight leading-snug group-hover:text-white/95 transition-colors duration-300">
                      {faq.q}
                    </h3>
                    <p className="text-sm text-muted-foreground/80 leading-relaxed font-normal">
                      {faq.a}
                    </p>
                  </div>

                </div>
              </Reveal>
            );
          })}
        </div>

      </div>
    </section>
  );
}

