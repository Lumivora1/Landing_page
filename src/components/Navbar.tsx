import { useState, useEffect, useRef } from "react";
import { User, ShieldCheck, Cpu, Network, Sparkles } from "lucide-react";

const navLinks = [
  { label: "Features", href: "/#features", icon: Sparkles },
  { label: "Pricing", href: "/#pricing", icon: Cpu },
  { label: "Contact", href: "/#contact", icon: Network },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isHeroActive, setIsHeroActive] = useState(true);
  
  // Assistive Touch Drag State
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef<{ startX: number, startY: number, initialX: number, initialY: number } | null>(null);

  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      initialX: position.x,
      initialY: position.y
    };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging || !dragRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    setPosition({ 
      x: dragRef.current.initialX + dx, 
      y: dragRef.current.initialY + dy 
    });
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDragging || !dragRef.current) return;
    setIsDragging(false);
    e.currentTarget.releasePointerCapture(e.pointerId);
    
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    
    if (Math.abs(dx) < 5 && Math.abs(dy) < 5) {
      setMobileMenuOpen(true);
      return;
    }

    const currentX = dragRef.current.initialX + dx;
    const currentY = dragRef.current.initialY + dy;

    // Snapping logic
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const center = rect.left + rect.width / 2;
    
    let targetX = currentX;
    let targetY = currentY;

    // Snap to left or right edge
    if (center < window.innerWidth / 2) {
      // Snap to left edge (16px padding)
      targetX = currentX - (rect.left - 16);
    } else {
      // Snap to right edge
      targetX = 0;
    }

    // Clamp Y to screen bounds
    if (rect.top < 16) {
      targetY = currentY + (16 - rect.top);
    } else if (rect.bottom > window.innerHeight - 16) {
      targetY = currentY - (rect.bottom - (window.innerHeight - 16));
    }

    setPosition({ x: targetX, y: targetY });
  };

  useEffect(() => {
    const handleScroll = () => {
      // Hero wrapper is 420vh. We transition to horizontal navbar just as the hero is ending (e.g. at 380vh).
      const heroThreshold = window.innerHeight * 3.8;
      if (window.scrollY < heroThreshold) {
        setIsHeroActive(true);
      } else {
        setIsHeroActive(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    // Initialize once
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* ─── Shared capsule glass style ─── */
  const capsule = "rounded-full bg-background/85 backdrop-blur-md border border-primary/15 shadow-[0_0_15px_rgba(96,81,155,0.3),0_0_40px_rgba(96,81,155,0.1),inset_0_1px_0_rgba(255,255,255,0.05)] pointer-events-auto";

  return (
    <header 
      className={`fixed z-50 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none ${
        isHeroActive 
          ? "right-4 sm:right-10 top-1/2 -translate-y-1/2 flex flex-col items-end justify-center" 
          : "inset-x-0 top-0 px-4 pt-6 sm:px-10 flex justify-center"
      }`}
    >

      {/* ════════════════════════════════════════════════════════ */}
      {/*  VERTICAL SIDEBAR MODE (Hero Active)                    */}
      {/* ════════════════════════════════════════════════════════ */}
      {isHeroActive && (
        <div className="relative pointer-events-none flex flex-col items-end">
          
          {/* Assistive Touch Button (Mobile Only) */}
          <button 
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            style={{
              transform: mobileMenuOpen
                ? `translate(64px, calc(-50% + ${position.y}px))`
                : `translate(${position.x}px, calc(-50% + ${position.y}px))`
            }}
            className={`sm:hidden pointer-events-auto absolute right-0 top-1/2 w-14 h-14 rounded-full bg-[#1c1c1e]/60 backdrop-blur-xl border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)] flex items-center justify-center touch-none z-50 ${
              isDragging ? '' : 'transition-all duration-500'
            } ${
              mobileMenuOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'
            }`}
          >
            <div className="relative flex items-center justify-center w-full h-full">
              <div className="absolute w-[75%] h-[75%] rounded-full bg-white/10" />
              <div className="absolute w-[55%] h-[55%] rounded-full bg-white/20" />
              <div className="absolute w-[35%] h-[35%] rounded-full bg-white/90" />
            </div>
          </button>

          {/* Sidebar */}
          <div className={`transition-all duration-500 origin-right pointer-events-auto ${
            mobileMenuOpen 
              ? 'scale-100 opacity-100 translate-x-0' 
              : 'scale-90 opacity-0 translate-x-10 pointer-events-none sm:scale-100 sm:opacity-100 sm:translate-x-0 sm:pointer-events-auto'
          }`}>
            <div className="relative w-[76px] py-8 flex flex-col items-center justify-between gap-6 rounded-[40px] shadow-[0_20px_40px_rgba(0,0,0,0.5)] bg-background/80 backdrop-blur-2xl border border-white/10">
              
              {/* Mobile Close Button (Inside the sidebar) */}
              <button 
                onClick={() => setMobileMenuOpen(false)}
                className="sm:hidden absolute top-1/2 -translate-y-1/2 -left-10 w-10 h-10 rounded-full bg-background/80 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white/50 hover:text-white pointer-events-auto shadow-lg"
              >
                ✕
              </button>

              {/* Torchlight Ambient Halo */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120px] h-[120px] bg-primary/20 blur-[40px] rounded-full pointer-events-none z-0" />
              
              {/* Downward Light Beam inside the capsule */}
              <div className="absolute top-[80px] left-1/2 -translate-x-1/2 w-[50px] h-[250px] bg-gradient-to-b from-primary/20 via-primary/5 to-transparent blur-[15px] pointer-events-none z-0" />

              {/* Logo */}
              <div className="relative w-10 h-10 flex flex-col items-center justify-center z-20 shrink-0 mb-2">
                <a href="#" onClick={() => setMobileMenuOpen(false)} className="hover:scale-105 transition-transform duration-300 w-full h-full flex items-center justify-center">
                  <img src="/Lumivora_favicon.png" alt="Lumivora" className="w-full h-full object-contain drop-shadow-[0_0_10px_rgba(79,124,255,0.4)]" />
                </a>
              </div>

              {/* Icons */}
              <ul className="relative flex flex-col items-center justify-center gap-7 z-20">
                {navLinks.map((l) => {
                  const IconComponent = l.icon;
                  return (
                    <li key={l.href} className="relative group">
                      <a 
                        href={l.href} 
                        onClick={() => setMobileMenuOpen(false)}
                        className="w-11 h-11 rounded-[14px] flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-white/5 transition-all duration-300 shadow-[inset_0_0_10px_rgba(255,255,255,0.01)]"
                      >
                        <IconComponent size={22} />
                        {/* Floating Tooltip */}
                        <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-lg text-[9px] uppercase font-bold tracking-widest bg-background/95 text-foreground border border-white/10 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 translate-x-2 transition-all duration-300 backdrop-blur-md shadow-lg whitespace-nowrap z-50">
                          {l.label}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>

              {/* CTA Button (Shield) */}
              <div className="relative group mt-2 z-20 shrink-0">
                <a
                  href="/Product"
                  onClick={() => setMobileMenuOpen(false)}
                  title="LVRA Vision X"
                  className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-background hover:scale-105 transition-all shadow-[0_0_20px_rgba(79,124,255,0.5)]"
                >
                  <ShieldCheck size={20} />
                </a>
                <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-lg text-[9px] uppercase font-bold tracking-widest bg-background/95 text-foreground border border-white/10 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 translate-x-2 transition-all duration-300 backdrop-blur-md shadow-lg whitespace-nowrap z-50">
                  LVRA Vision X
                </span>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* ════════════════════════════════════════════════════════ */}
      {/*  HORIZONTAL 3-CAPSULE MODE (After Hero)                 */}
      {/* ════════════════════════════════════════════════════════ */}
      {!isHeroActive && (
        <div className="w-full max-w-6xl flex items-center justify-between gap-3 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]">

          {/* ─── Capsule 1: Logo ─── */}
          <a href="#" className={`${capsule} flex items-center justify-center px-4 py-1.5 shrink-0 hover:border-primary/20 transition-colors duration-300`}>
            <img src="/Lumivora_logo.png" alt="Lumivora" className="h-12 md:h-14 w-auto object-contain" />
          </a>

          {/* ─── Capsule 2: Navigation Links ─── */}
          <nav className={`${capsule} hidden lg:flex items-center gap-1 px-2 py-1.5`}>
            {navLinks.map((l) => (
              <a 
                key={l.href}
                href={l.href} 
                className="px-5 py-2 rounded-full text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all duration-300 font-sans"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* ─── Capsule 3: CTA Button ─── */}
          <div className={`${capsule} flex items-center gap-2 px-2 py-1.5 shrink-0`}>
            <a href="/Product" className="navbar-btn font-sans">
              <span className="text_button">LVRA Vision X</span>
              <div className="dots_border"></div>
              
              {/* 3-star glowing tech sparkles */}
              <svg className="sparkle" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path className="path" d="M5 2L6.3 5.3L9.6 6.6L6.3 7.9L5 11.2L3.7 7.9L0.4 6.6L3.7 5.3Z" />
                <path className="path" d="M17 12L18.1 14.6L20.7 15.7L18.1 16.8L17 19.4L15.9 16.8L13.3 15.7L15.9 14.6Z" />
                <path className="path" d="M12 4L12.8 5.9L14.7 6.7L12.8 7.5L12 9.4L11.2 7.5L9.3 6.7L11.2 5.9Z" />
              </svg>
            </a>

            {/* Mobile hamburger */}
            <button 
              className="flex h-9 w-9 items-center justify-center rounded-full glass-strong lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <div className="flex flex-col gap-1.5">
                <span className={`h-0.5 w-4 bg-foreground transition-transform ${mobileMenuOpen ? "translate-y-2 rotate-45" : ""}`} />
                <span className={`h-0.5 w-4 bg-foreground transition-opacity ${mobileMenuOpen ? "opacity-0" : ""}`} />
                <span className={`h-0.5 w-4 bg-foreground transition-transform ${mobileMenuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
              </div>
            </button>
          </div>

        </div>
      )}

      {/* Mobile dropdown (Only applicable in horizontal state) */}
      {!isHeroActive && (
        <div className={`lg:hidden absolute top-20 left-4 right-4 glass-strong rounded-3xl p-6 transition-all duration-300 origin-top pointer-events-auto border border-white/5 ${
          mobileMenuOpen 
            ? "opacity-100 scale-100" 
            : "opacity-0 scale-95 pointer-events-none"
        }`}>
          <ul className="flex flex-col gap-6 text-lg font-medium">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-foreground/80 hover:text-foreground" onClick={() => setMobileMenuOpen(false)}>{l.label}</a>
              </li>
            ))}
            <li className="pt-4 border-t border-white/10 sm:hidden">
              <button className="text-muted-foreground">Sign in</button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
