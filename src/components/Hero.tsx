import { useEffect, useRef, useState, lazy, Suspense } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import UiverseButton from "./ui/UiverseButton";

const HeroScene = lazy(() => import("./HeroScene"));

gsap.registerPlugin(ScrollTrigger);

const stages = [
  { tag: "01 — Generative", title: "Multimodal Processing", copy: "Intelligent creative context understanding." },
  { tag: "02 — Orchestration", title: "Creative Engine", copy: "Transforming intent into high-fidelity visual assets." },
  { tag: "03 — Scalability", title: "Enterprise Systems", copy: "High-performance inference for generative pipelines." },
];

export default function Hero() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const stagesRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!wrapperRef.current) return;

    const ctx = gsap.context(() => {
      const st = ScrollTrigger.create({
        trigger: wrapperRef.current!,
        start: "top top",
        end: "bottom bottom",
        scrub: 1.2,
        onUpdate: (self) => {
          progressRef.current = self.progress;
          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleX(${self.progress})`;
          }
        },
      });

      // Headline fade out as user scrolls in
      gsap.to(headlineRef.current, {
        opacity: 0,
        y: -40,
        scrollTrigger: {
          trigger: wrapperRef.current!,
          start: "top top",
          end: "30% top",
          scrub: true,
        },
      });

      // Animate stage cards
      const cards = stagesRef.current?.querySelectorAll<HTMLElement>("[data-stage]") ?? [];
      cards.forEach((card, i) => {
        const segment = 1 / cards.length;
        const start = `${10 + i * 28}% top`;
        const end = `${30 + i * 28}% top`;
        gsap.fromTo(
          card,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            scrollTrigger: { trigger: wrapperRef.current!, start, end, scrub: true },
          }
        );
        gsap.to(card, {
          opacity: 0,
          y: -40,
          scrollTrigger: {
            trigger: wrapperRef.current!,
            start: `${30 + i * 28}% top`,
            end: `${50 + i * 28}% top`,
            scrub: true,
          },
        });
        void segment;
      });

      return () => st.kill();
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={wrapperRef} className="relative h-[420vh] w-full bg-transparent">
      {/* Fixed cinematic stage */}
      <div ref={stickyRef} className="fixed top-0 left-0 h-screen w-full overflow-hidden bg-hero z-0">
        {/* 3D canvas */}
        <div className="absolute inset-0">
          {mounted && (
            <Suspense fallback={null}>
              <HeroScene progressRef={progressRef} />
            </Suspense>
          )}
        </div>

        {/* Vignette + grain overlays */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,oklch(0.05_0.02_260/0.85)_100%)]" />
        <div className="pointer-events-none absolute inset-0 opacity-[0.08] mix-blend-overlay" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.6'/></svg>\")" }} />



        {/* Main headline */}
        <div ref={headlineRef} className="absolute inset-x-0 top-1/2 z-10 -translate-y-1/2 px-6 text-center">
          <div className="mx-auto max-w-4xl">
            <span className="animate-fade-up inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs uppercase tracking-[0.18em] text-muted-foreground">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
              New · Multimodal Intelligence Engine v2.0
            </span>
            <h1 className="animate-fade-up mt-6 text-balance bg-gradient-to-b from-white to-white/70 bg-clip-text text-4xl font-semibold leading-[1.02] tracking-[-0.04em] text-transparent sm:text-7xl md:text-8xl" style={{ animationDelay: "120ms" }}>
              The Generative Visual AI
              <br />
              <span className="italic font-light text-white/80">& Intelligence Engine.</span>
            </h1>
            <p className="animate-fade-up mx-auto mt-6 max-w-xl text-base text-white/60 sm:text-lg" style={{ animationDelay: "260ms" }}>
              Transform prompts, ideas, and creative intent into intelligent visual systems powered by multimodal AI.
            </p>
            <div className="animate-fade-up mt-10 flex flex-col items-center justify-center gap-8 sm:flex-row" style={{ animationDelay: "400ms" }}>
              <UiverseButton text="EXPLORE" size="lg" onClick={() => window.location.href = "/Product"} />
              <UiverseButton text="ARCHITECT" size="lg" onClick={() => window.location.href = "/Product"} />
            </div>

            {/* Scroll cue */}
            <div className="animate-fade-up mt-16 flex flex-col items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-muted-foreground" style={{ animationDelay: "560ms" }}>
              Scroll to reveal
              <span className="relative block h-10 w-px overflow-hidden bg-white/15">
                <span className="absolute left-0 top-0 h-1/3 w-full animate-[float-slow_2.4s_ease-in-out_infinite] bg-gradient-to-b from-transparent via-white to-transparent" />
              </span>
            </div>
          </div>
        </div>

        {/* Stage cards */}
        <div ref={stagesRef} className="pointer-events-none absolute inset-0 z-10">
          {stages.map((s) => (
            <div
              key={s.tag}
              data-stage
              className="absolute left-6 bottom-24 w-[calc(100%-3rem)] max-w-sm sm:left-12 sm:bottom-28 md:left-16"
              style={{ opacity: 0 }}
            >
              <div className="glass-strong rounded-2xl px-5 py-4">
                <div className="text-[10px] uppercase tracking-[0.25em] text-primary">{s.tag}</div>
                <div className="mt-2 text-xl font-medium tracking-tight text-foreground">{s.title}</div>
                <div className="mt-1 text-sm text-muted-foreground">{s.copy}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom HUD */}
        <div className="absolute inset-x-0 bottom-0 z-10 px-6 pb-6 sm:px-10">
          <div className="mx-auto flex max-w-6xl items-center justify-between text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
            <div className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
              Core · Online
            </div>
            <div className="hidden items-center gap-6 lg:flex">
              <span>Lat 41.40 / Lon 2.17</span>
              <span>Render · 60fps</span>
              <span>v 4.0.1</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
