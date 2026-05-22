import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reveal from "./Reveal";

gsap.registerPlugin(ScrollTrigger);

const codeSnippet = `
import { Apex } from "@apex/sdk";

// Initialize the multimodal client
const ai = new Apex({
  apiKey: process.env.APEX_API_KEY,
});

// Generate high-fidelity visual asset
const asset = await ai.generate.visual({
  prompt: "Cinematic command center UI, neon lighting",
  context: "Brand Guidelines v2",
  resolution: "8k",
  aspectRatio: "16:9",
  model: "apex-v2-hq"
});

console.log("Asset generated:", asset.url);
`.trim();

export default function ApiDeveloper() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".code-line",
        { opacity: 0, x: -10 },
        {
          opacity: 1,
          x: 0,
          stagger: 0.1,
          duration: 0.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".code-block",
            start: "top 80%",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="developers" className="relative py-32 px-6 bg-background text-foreground overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,180,216,0.05)_0%,transparent_70%)] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-cyan-400 mb-6">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400" />
              Developer API
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
              Integrate Multimodal <br />
              <span className="italic font-light text-white/60">Intelligence.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-lg text-muted-foreground mb-8">
              Connect your applications directly to our inference engine via REST APIs or our official SDKs. Build automated pipelines, dynamic asset generators, and custom interfaces.
            </p>
          </Reveal>
          
          <Reveal delay={0.3}>
            <div className="grid grid-cols-2 gap-4 mb-10">
              <div className="glass rounded-xl p-4 border border-white/5">
                <div className="text-cyan-400 mb-2">⚡</div>
                <div className="text-sm font-semibold text-white mb-1">REST API Endpoints</div>
                <div className="text-xs text-white/50">Direct HTTP access to all models.</div>
              </div>
              <div className="glass rounded-xl p-4 border border-white/5">
                <div className="text-cyan-400 mb-2">📦</div>
                <div className="text-sm font-semibold text-white mb-1">Node.js & Python SDKs</div>
                <div className="text-xs text-white/50">Typed libraries for quick integration.</div>
              </div>
            </div>
            
            <button className="glass-strong px-6 py-3 rounded-full text-sm font-medium text-white hover:bg-white/10 hover:border-cyan-400/50 transition-colors">
              Developer Docs — Coming Soon
            </button>
          </Reveal>
        </div>

        <Reveal delay={0.4} className="relative">
          {/* Animated Glow behind code block */}
          <div className="absolute inset-0 bg-cyan-500/20 blur-[100px] rounded-full pointer-events-none" />
          
          <div className="code-block relative rounded-2xl bg-[#0d1117] border border-white/10 shadow-2xl overflow-hidden">
            {/* Terminal Header */}
            <div className="flex items-center px-4 py-3 bg-white/5 border-b border-white/10">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="mx-auto text-[10px] text-white/40 font-mono">generate.ts</div>
            </div>
            
            {/* Code Content */}
            <div className="p-6 overflow-x-auto text-sm font-mono text-white/80 leading-relaxed">
              {codeSnippet.split('\n').map((line, i) => (
                <div key={i} className="code-line flex">
                  <span className="w-6 shrink-0 text-white/30 select-none">{i + 1}</span>
                  <span className="whitespace-pre">
                    {line.includes('//') ? (
                      <span className="text-green-400/70">{line}</span>
                    ) : line.includes('import') || line.includes('const') || line.includes('await') ? (
                      <span className="text-purple-400">
                        {line.replace(/(import|from|const|await|new)/g, '<span class="text-pink-400">$1</span>').replace(/({|})/g, '<span class="text-cyan-400">$1</span>')}
                      </span>
                    ) : line.includes('console.log') ? (
                      <span className="text-blue-400">{line}</span>
                    ) : (
                      <span dangerouslySetInnerHTML={{ __html: line.replace(/("[^"]*")/g, '<span class="text-yellow-300">$1</span>').replace(/([a-zA-Z0-9_]+)(?=:)/g, '<span class="text-cyan-200">$1</span>') }} />
                    )}
                  </span>
                </div>
              ))}
            </div>
            
            {/* Terminal Output */}
            <div className="p-4 bg-black/60 border-t border-white/10 font-mono text-xs">
              <div className="text-green-400 mb-1">$ npx ts-node generate.ts</div>
              <div className="text-white/60 animate-pulse">Asset generated: https://cdn.apex.ai/assets/8f92a1.png</div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
