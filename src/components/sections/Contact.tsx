import { useRef, useEffect } from "react";
import gsap from "gsap";
import { Mail, Phone, MapPin } from "lucide-react";
import Reveal from "./Reveal";
import UiverseButton from "../ui/UiverseButton";

export default function Contact() {
  const containerRef = useRef<HTMLDivElement>(null);
  const orb1Ref = useRef<HTMLDivElement>(null);
  const orb2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Gentle floating animation for background orbs
    if (orb1Ref.current && orb2Ref.current) {
      gsap.to(orb1Ref.current, {
        y: 20,
        x: 10,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
      gsap.to(orb2Ref.current, {
        y: -30,
        x: -15,
        duration: 8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    }
  }, []);

  return (
    <section ref={containerRef} id="contact" className="relative py-32 px-6 bg-[#08000F] text-foreground overflow-hidden border-t border-white/5">
      {/* Background Grid & Decorative Orbs */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />
      
      <div ref={orb1Ref} className="absolute top-10 left-[10%] w-[350px] h-[350px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
      <div ref={orb2Ref} className="absolute bottom-10 right-[10%] w-[350px] h-[350px] bg-accent/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-5xl">
        
        {/* Header Title */}
        <div className="text-center mb-20">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-primary mb-6">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
              Get In Touch
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
              Initialize Enterprise <span className="italic font-light text-white/60">Connection.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="max-w-md mx-auto text-xs sm:text-sm text-muted-foreground">
              Have a project or partnership in mind? Reach out to our technical team to design custom visual orchestration networks for your enterprise.
            </p>
          </Reveal>
        </div>

        {/* Row 1: Contact Form + Newsletters Card */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          
          {/* Left: Contact Form (span 2) */}
          <div className="lg:col-span-2 flex flex-col justify-between">
            <form className="flex flex-col gap-5 h-full justify-between">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input 
                  type="email" 
                  placeholder="Email"
                  className="w-full bg-secondary/30 border border-white/5 rounded-2xl px-5 py-4 text-sm text-white placeholder-white/30 focus:outline-none focus:border-primary/50 transition-colors"
                />
                <input 
                  type="tel" 
                  placeholder="Phone"
                  className="w-full bg-secondary/30 border border-white/5 rounded-2xl px-5 py-4 text-sm text-white placeholder-white/30 focus:outline-none focus:border-primary/50 transition-colors"
                />
              </div>
              
              <input 
                type="text" 
                placeholder="Name"
                className="w-full bg-secondary/30 border border-white/5 rounded-2xl px-5 py-4 text-sm text-white placeholder-white/30 focus:outline-none focus:border-primary/50 transition-colors"
              />
              
              <textarea 
                rows={5}
                placeholder="Message"
                className="w-full bg-secondary/30 border border-white/5 rounded-2xl px-5 py-4 text-sm text-white placeholder-white/30 focus:outline-none focus:border-primary/50 transition-colors resize-none flex-grow min-h-[140px]"
              />
              
              <div className="flex justify-start mt-2">
                <UiverseButton 
                  text="SUBMIT" 
                  size="md" 
                  type="submit" 
                  onClick={(e) => e.preventDefault()} 
                />
              </div>
            </form>
          </div>

          {/* Right: Visual Image Card (span 1) */}
          <div className="lg:col-span-1 rounded-3xl overflow-hidden border border-white/5 relative group min-h-[320px]">
            <img
              src="/contact_visual.png"
              alt="Apex Command Center"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
          </div>

        </div>

        {/* Row 2: Three Information Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          
          {/* Card 1: Phone */}
          <div className="bg-primary/10 border border-primary/20 rounded-3xl p-8 flex flex-col gap-4 transition-all duration-300 hover:border-primary/40 hover:bg-primary/15">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
                <Phone size={18} />
              </div>
              <span className="text-base sm:text-lg font-bold text-white">+16577493647</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Direct technical pipelines hotline. Call our support crew for enterprise service contracts or system scaling inquiries.
            </p>
          </div>

          {/* Card 2: Email */}
          <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-3xl p-8 flex flex-col gap-4 transition-all duration-300 hover:border-cyan-500/40 hover:bg-cyan-500/15">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center text-cyan-400">
                <Mail size={18} />
              </div>
              <span className="text-base sm:text-lg font-bold text-white">connect@lumivora.one</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              General communications hub. Send us technical specs, custom license queries, or developer sandbox questions.
            </p>
          </div>

          {/* Card 3: Location */}
          <div className="bg-white/[0.02] border border-white/10 rounded-3xl p-8 flex flex-col gap-4 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.04]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white">
                <MapPin size={18} />
              </div>
              <span className="text-base sm:text-lg font-bold text-white">2217 Mission Bay Blvd, San Francisco, CA 94158, United States
</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Primary cloud engineering lab. Visit us for system architecture consulting, neural core research, and platform integration.
            </p>
          </div>

        </div>

        {/* Row 3: Full-width Dark Styled Map */}
        <div className="mt-12 w-full h-[320px] md:h-[400px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative">
          <iframe 
            src="https://maps.google.com/maps?q=Silicon%20Valley,%20CA&t=&z=13&ie=UTF8&iwloc=&output=embed" 
            className="w-full h-full border-0 absolute inset-0"
            style={{ 
              filter: "grayscale(1) invert(0.9) hue-rotate(240deg) brightness(0.65) contrast(1.15)",
              opacity: 0.85
            }}
            allowFullScreen={false}
            loading="lazy"
          />
        </div>

      </div>
    </section>
  );
}
