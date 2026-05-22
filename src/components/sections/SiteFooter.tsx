import { Linkedin, Facebook, Twitter, Youtube } from "lucide-react";
import Reveal from "./Reveal";

const platformLinks = [
  { name: "Features", href: "#features" },
  { name: "How It Works", href: "#how-it-works" },
  { name: "Live Demo", href: "#demo" },
  { name: "API & Developers", href: "#api-developer" },
  { name: "Creative Showcase", href: "#showcase" },
];

const companyLinks = [
  { name: "About Us", href: "#about" },
  { name: "Pricing", href: "#pricing" },
  { name: "FAQ", href: "#faq" },
  { name: "Contact", href: "#contact" },
];

const legalLinks = [
  { name: "Privacy Policy", href: "#" },
  { name: "Terms of Service", href: "#" },
  { name: "Cookie Policy", href: "#" },
  { name: "Security", href: "#" },
];

const socialLinks = [
  { name: "LinkedIn", href: "#" },
  { name: "Twitter", href: "#" },
  { name: "YouTube", href: "#" },
  { name: "Facebook", href: "#" },
];

export default function SiteFooter() {
  return (
    <footer className="relative bg-[#08000F] pt-24 pb-12 overflow-hidden">
      {/* Background 3D element placeholder (faint overlay at the bottom) */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-[radial-gradient(ellipse_at_bottom,rgba(34,211,238,0.05)_0%,transparent_70%)] pointer-events-none z-0" />


      <div className="relative z-10 mx-auto max-w-[1400px] px-6 flex flex-col gap-8">
        
        {/* Newsletter Section */}
        <Reveal>
          <div className="w-full rounded-[2rem] p-10 md:p-14 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-10 overflow-hidden relative shadow-2xl">
            {/* Gradient Background for Newsletter */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0d6168] to-[#121c2e] z-0" />
            
            <div className="relative z-10 lg:w-1/3">
              <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
                Keep up to date with <br /> Lumivora news
              </h2>
            </div>
            
            <div className="relative z-10 lg:w-2/3 flex flex-col gap-6">
              <div className="flex flex-col md:flex-row gap-6 items-end">
                <div className="flex-1 w-full relative">
                  <input 
                    type="text" 
                    placeholder="First name" 
                    className="w-full bg-transparent border-b border-white/30 pb-2 text-sm text-white placeholder-white/60 focus:outline-none focus:border-white transition-colors"
                  />
                </div>
                <div className="flex-1 w-full relative">
                  <input 
                    type="text" 
                    placeholder="Last name" 
                    className="w-full bg-transparent border-b border-white/30 pb-2 text-sm text-white placeholder-white/60 focus:outline-none focus:border-white transition-colors"
                  />
                </div>
                <div className="flex-1 w-full relative">
                  <input 
                    type="email" 
                    placeholder="Email address *" 
                    className="w-full bg-transparent border-b border-white/30 pb-2 text-sm text-white placeholder-white/60 focus:outline-none focus:border-white transition-colors"
                  />
                </div>
                <button className="shrink-0 rounded-full border border-pink-600 px-8 py-2.5 text-sm font-semibold tracking-wider text-white hover:bg-pink-600/20 transition-colors uppercase mt-4 md:mt-0">
                  Sign Up
                </button>
              </div>
              <p className="text-[11px] text-white/50">
                Subscribe me to the Lumivora newsletter for articles, events, and offers. I can unsubscribe at any time.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Links Section */}
        <Reveal delay={0.1}>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            
            {/* Column 1: Platform */}
            <div className="bg-secondary/60 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-white/5">
              <h3 className="text-xl font-medium text-white mb-4 relative inline-block">
                Platform
                <span className="absolute -bottom-2 left-0 w-full h-[2px] bg-cyan-600/60" />
              </h3>
              <ul className="space-y-3 mt-8">
                {platformLinks.map((link) => (
                  <li key={link.name}>
                    <a href={link.href} className="text-[13px] text-white/60 hover:text-white transition-colors">{link.name}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Company */}
            <div className="bg-secondary/60 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-white/5">
              <h3 className="text-xl font-medium text-white mb-4 relative inline-block">
                Company
                <span className="absolute -bottom-2 left-0 w-full h-[2px] bg-cyan-600/60" />
              </h3>
              <ul className="space-y-3 mt-8">
                {companyLinks.map((link) => (
                  <li key={link.name}>
                    <a href={link.href} className="text-[13px] text-white/60 hover:text-white transition-colors">{link.name}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Legal */}
            <div className="bg-secondary/60 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-white/5">
              <h3 className="text-xl font-medium text-white mb-4 relative inline-block">
                Legal
                <span className="absolute -bottom-2 left-0 w-full h-[2px] bg-cyan-600/60" />
              </h3>
              <ul className="space-y-3 mt-8">
                {legalLinks.map((link) => (
                  <li key={link.name}>
                    <a href={link.href} className="text-[13px] text-white/60 hover:text-white transition-colors">{link.name}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Social */}
            <div className="bg-secondary/60 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-white/5 flex flex-col">
              <h3 className="text-xl font-medium text-white mb-4 relative inline-block self-start">
                Social
                <span className="absolute -bottom-2 left-0 w-full h-[2px] bg-cyan-600/60" />
              </h3>
              <ul className="space-y-3 mt-8 flex-1">
                {socialLinks.map((link) => (
                  <li key={link.name}>
                    <a href={link.href} className="text-[13px] text-white/60 hover:text-white transition-colors">{link.name}</a>
                  </li>
                ))}
              </ul>

            </div>

          </div>
        </Reveal>

        {/* Massive Footer Text */}
        <Reveal delay={0.15}>
          <div className="w-full mt-16 flex justify-center items-center overflow-hidden">
            <h1 
              className="text-[clamp(4rem,14vw,250px)] leading-none font-black text-transparent bg-clip-text bg-gradient-to-b from-white/40 to-transparent select-none tracking-tighter text-center"
              style={{ WebkitTextStroke: "1px rgba(255,255,255,0.1)" }}
            >
              LUMIVORA
            </h1>
          </div>
        </Reveal>

        {/* Bottom Bar */}
        <Reveal delay={0.2}>
          <div className="flex flex-col md:flex-row justify-between items-center mt-12 pt-6 gap-6">
            <div className="flex items-center">
              <img src="/Lumivora_logo.png" alt="Lumivora" className="h-12 md:h-14 w-auto object-contain opacity-80 hover:opacity-100 transition-opacity" />
            </div>
            
            <div className="text-xs text-white/40">
              © 2026 Lumivora. All rights reserved.
            </div>
            
            <div className="flex gap-4">
              <a href="#" className="text-white/40 hover:text-white transition-colors">
                <Linkedin size={18} />
              </a>
              <a href="#" className="text-white/40 hover:text-white transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="text-white/40 hover:text-white transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="text-white/40 hover:text-white transition-colors">
                <Youtube size={18} />
              </a>
            </div>
          </div>
        </Reveal>

      </div>
    </footer>
  );
}
