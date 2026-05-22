import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="relative min-h-screen flex items-center justify-center py-24 px-6 bg-[#20222F] text-[#E6EDF7] overflow-hidden border-t border-white/5 select-none">
      
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-accent/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-6xl w-full">
        
        {/* Top Section: Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-16">
          
          {/* Left Column: About Copy */}
          <div className="lg:col-span-5 text-left flex flex-col justify-center">
            <Reveal>
              <span className="text-primary font-bold text-xs uppercase tracking-widest mb-4 block">
                ABOUT US
              </span>
            </Reveal>

            <Reveal delay={0.1}>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6 leading-tight">
                The Architecture of Creative Intelligence <span className="italic font-light text-white/60">Creative Intelligence.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="text-sm md:text-base text-muted-foreground leading-[1.8] font-medium mb-5 max-w-lg">
                Lumivora is a state-of-the-art multimodal creative intelligence engine. Engineered to process text, ideas, and structured inputs, it seamlessly generates, enhances, and transforms design concepts in real-time.
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <p className="text-xs md:text-sm text-muted-foreground/60 leading-[1.8] font-medium max-w-lg">
                We act as a generative creative intelligence layer for designers, marketers, and enterprises—automating production and scaling digital creativity to unprecedented levels.
              </p>
            </Reveal>
          </div>

          {/* Right Column: Hero Image Card */}
          <div className="lg:col-span-7 flex justify-center w-full">
            <Reveal delay={0.2} className="w-full">
              <div className="relative w-full aspect-[4/3] rounded-[2rem] overflow-hidden border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] group">
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent z-10" />
                <img
                  src="/Multimodal Intelligence/aboutus.png"
                  alt="Apex Visual Canvas"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </Reveal>
          </div>

        </div>

        {/* Bottom Section: Clean Metrics Panel */}
        <Reveal delay={0.4}>
          <div className="w-full rounded-[2rem] overflow-hidden border border-white/10 bg-[#13141f] shadow-2xl flex flex-col md:flex-row">
            
            {/* Left Metrics Header */}
            <div className="md:w-1/4 bg-[#3c306b]/40 border-r md:border-b-0 border-b border-white/5 p-8 flex flex-col justify-center text-left">
              <span className="text-[10px] font-black uppercase tracking-widest text-[#bfc0d1] mb-2 block">
                Signals & Scale
              </span>
              <h4 className="text-xl md:text-2xl font-extrabold text-white leading-tight">
                What we did so far
              </h4>
            </div>

            {/* Right Metrics Columns */}
            <div className="md:w-3/4 p-8 md:py-10 grid grid-cols-1 sm:grid-cols-3 gap-8 items-center">
              
              <div className="text-center sm:text-left sm:pl-8">
                <h3 className="text-3xl md:text-4xl font-extrabold text-[#bfc0d1] mb-1">
                  350M+
                </h3>
                <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/80 block">
                  CREATIVE SYNTHESES
                </span>
              </div>

              <div className="text-center sm:text-left sm:pl-8 sm:border-l border-white/5">
                <h3 className="text-3xl md:text-4xl font-extrabold text-[#bfc0d1] mb-1">
                  12.5x
                </h3>
                <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/80 block">
                  DENOISE ACCELERATION
                </span>
              </div>

              <div className="text-center sm:text-left sm:pl-8 sm:border-l border-white/5">
                <h3 className="text-3xl md:text-4xl font-extrabold text-[#bfc0d1] mb-1">
                  99.9%
                </h3>
                <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/80 block">
                  INFERENCE UPTIME
                </span>
              </div>

            </div>

          </div>
        </Reveal>

      </div>
    </section>
  );
}
