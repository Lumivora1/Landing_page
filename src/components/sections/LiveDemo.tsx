import { useState, useEffect } from "react";
import { HfInference } from "@huggingface/inference";
import Reveal from "./Reveal";
import { Sparkles, Maximize, Sliders, ShieldCheck, Download, RefreshCw, Cpu } from "lucide-react";

const STYLES = [
  {
    id: "3d",
    name: "Hyperreal 3D",
    desc: "Bioluminescent organic structures & crystal renders",
    icon: "/Multimodal Intelligence/Hypereal 3D.png",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop",
    defaultPrompt: "Bioluminescent crystal flower cluster growing in a deep cave, hyperdetailed 3D octane render, neon ambient lighting."
  },
  {
    id: "cyberpunk",
    name: "Neon Cyberpunk",
    desc: "Futuristic neon-drenched metropolis landscapes",
    icon: "/Multimodal Intelligence/neon cyperpunk.png",
    image: "https://images.unsplash.com/photo-1515621061946-eff1c2a352bd?q=80&w=800&auto=format&fit=crop",
    defaultPrompt: "A sleek cyberpunk high-tech tower rising above glowing purple fog, neon billboards, flying vehicles, cinematic atmosphere."
  },
  {
    id: "fantasy",
    name: "Fantasy Matte",
    desc: "Mystical floating islands & high-concept architecture",
    icon: "/Multimodal Intelligence/Fantasy matte.png",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop",
    defaultPrompt: "Surreal floating stone archways over a golden ocean at sunset, cinematic lighting, conceptual fantasy matte painting."
  },
  {
    id: "vector",
    name: "Vector Minimal",
    desc: "Clean flat structures & corporate design systems",
    icon: "/Multimodal Intelligence/Vector Minimal.png",
    image: "https://images.unsplash.com/photo-1555664424-778a1e5e1b48?q=80&w=800&auto=format&fit=crop",
    defaultPrompt: "Flat vector illustration of a high-tech AI microchip with glowing circuit traces, neon cyan, dark navy background."
  }
];

const RATIOS = [
  { id: "1:1", name: "1:1 Square", class: "aspect-square" },
  { id: "16:9", name: "16:9 Cinema", class: "aspect-video" },
  { id: "9:16", name: "9:16 Mobile", class: "aspect-[9/16]" }
];

export default function LiveDemo() {
  const [prompt, setPrompt] = useState(STYLES[0].defaultPrompt);
  const [selectedStyle, setSelectedStyle] = useState(STYLES[0]);
  const [selectedRatio, setSelectedRatio] = useState(RATIOS[0]);
  const [status, setStatus] = useState<"idle" | "generating" | "completed">("idle");
  const [progress, setProgress] = useState(0);
  const [denoise, setDenoise] = useState(100);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);

  // Sync default prompt when style changes (unless user edited it)
  const handleStyleSelect = (style: typeof STYLES[0]) => {
    setSelectedStyle(style);
    setPrompt(style.defaultPrompt);
  };

  const handleGenerate = async () => {
    if (status === "generating") return;
    setStatus("generating");
    setProgress(0);
    setDenoise(100);
    setGeneratedImage(null);

    // Simulate progress while waiting for API
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.floor(Math.random() * 8) + 2;
      if (currentProgress > 90) currentProgress = 90; // Cap at 90% while waiting
      setProgress(currentProgress);
      setDenoise(100 - currentProgress);
    }, 400);

    try {
      const hf = new HfInference(import.meta.env.VITE_HF_API_KEY);
      const blob = await hf.textToImage({
        inputs: prompt,
        model: "black-forest-labs/FLUX.1-schnell",
      });
      const imageUrl = URL.createObjectURL(blob);
      setGeneratedImage(imageUrl);
      
      clearInterval(interval);
      setProgress(100);
      setDenoise(0);
      setStatus("completed");
    } catch (err) {
      console.error(err);
      clearInterval(interval);
      setStatus("idle");
      alert("Failed to generate image. Please ensure your API key and URL are configured correctly in the .env file.");
    }
  };

  return (
    <section id="demo" className="relative py-24 px-6 bg-[#20222F] text-foreground overflow-hidden border-t border-white/5">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(79,124,255,0.05)_0%,transparent_60%)] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Title */}
        <div className="text-center mb-16">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-accent mb-6">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
              Interactive Playground
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
              Multimodal Creative <span className="italic font-light text-white/60">Intelligence.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="max-w-2xl mx-auto text-base text-muted-foreground">
              Lumivora is an AI-powered platform designed to generate, enhance, and transform visual and creative content using multimodal AI models.
            </p>
          </Reveal>
        </div>

        {/* Console Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Controls Panel (Left) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Aspect Ratio & Settings */}
            <div className="glass-strong rounded-3xl p-6 border border-white/5 flex flex-col gap-5">
              <h3 className="text-xs uppercase tracking-widest font-bold text-white flex items-center gap-2">
                <Sliders size={14} className="text-primary" /> 1. Configuration
              </h3>
              
              {/* Prompt Input */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Prompt Intent</label>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  disabled={status === "generating"}
                  rows={3}
                  className="w-full bg-secondary/50 border border-white/5 rounded-2xl p-4 text-sm text-white placeholder-white/30 focus:outline-none focus:border-primary/45 transition-colors resize-none disabled:opacity-50"
                />
              </div>

              {/* Ratios selection */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Dimension Layout</label>
                <div className="grid grid-cols-3 gap-2">
                  {RATIOS.map((ratio) => (
                    <button
                      key={ratio.id}
                      disabled={status === "generating"}
                      onClick={() => setSelectedRatio(ratio)}
                      className={`flex flex-col items-center justify-center p-3 rounded-xl border text-[11px] font-semibold transition-all duration-300 ${
                        selectedRatio.id === ratio.id
                          ? "bg-primary/10 border-primary text-primary"
                          : "bg-secondary/20 border-white/5 text-muted-foreground hover:bg-secondary/40"
                      }`}
                    >
                      <Maximize size={16} className="mb-1" />
                      {ratio.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Model Presets */}
            <div className="glass-strong rounded-3xl p-6 border border-white/5 flex flex-col gap-4">
              <h3 className="text-xs uppercase tracking-widest font-bold text-white flex items-center gap-2">
                <Cpu size={14} className="text-accent" /> 2. Model Style Weights
              </h3>

              <div className="flex flex-col gap-2">
                {STYLES.map((style) => (
                  <button
                    key={style.id}
                    disabled={status === "generating"}
                    onClick={() => handleStyleSelect(style)}
                    className={`flex items-center gap-4 p-3 rounded-2xl border text-left transition-all duration-300 ${
                      selectedStyle.id === style.id
                        ? "bg-accent/10 border-accent text-white"
                        : "bg-secondary/20 border-white/5 text-muted-foreground hover:bg-secondary/40"
                    }`}
                  >
                    <img src={style.icon} alt={style.name} className="w-8 h-8 object-contain" />
                    <div className="flex-grow">
                      <h4 className="text-xs font-bold text-white">{style.name}</h4>
                      <p className="text-[10px] text-muted-foreground/80 leading-normal">{style.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Action Trigger Button */}
            <button
              onClick={handleGenerate}
              disabled={status === "generating"}
              className="w-full flex items-center justify-center gap-3 bg-primary hover:bg-primary/95 text-background font-bold tracking-widest uppercase py-5 rounded-2xl transition-all shadow-[0_0_20px_rgba(79,124,255,0.4)] hover:shadow-[0_0_30px_rgba(79,124,255,0.6)] disabled:opacity-50 disabled:shadow-none"
            >
              {status === "generating" ? (
                <>
                  Synthesizing Layout... <RefreshCw size={16} className="animate-spin" />
                </>
              ) : (
                <>
                  Generate Multimodal Visual <Sparkles size={16} />
                </>
              )}
            </button>

          </div>

          {/* Visual Output Display (Right) */}
          <div className="lg:col-span-7 flex flex-col justify-center relative min-h-[500px]">
            
            <div className="glass-strong rounded-[2.5rem] border border-white/10 p-4 lg:p-6 shadow-2xl overflow-hidden flex flex-col items-center justify-center lg:absolute lg:inset-0 w-full h-full bg-secondary/10">
              
              {/* IDLE STATE */}
              {status === "idle" && (
                <div className="flex flex-col items-center text-center max-w-sm px-6">
                  <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-6">
                    <Sparkles size={24} className="text-white/30 animate-pulse" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">Awaiting Generation Prompt</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Adjust prompt weights, pick style parameters on the left console, and click generate to initiate real-time visual rendering workflows.
                  </p>
                </div>
              )}

              {/* GENERATING STATE */}
              {status === "generating" && (
                <div className="flex flex-col items-center justify-center w-full h-full max-w-md px-6">
                  {/* Glowing progress ring or meter */}
                  <div className="relative w-36 h-36 flex items-center justify-center mb-8">
                    {/* Ring background */}
                    <div className="absolute inset-0 rounded-full border-[6px] border-white/5" />
                    {/* Glowing progress element */}
                    <div 
                      className="absolute inset-0 rounded-full border-[6px] border-transparent border-t-accent animate-spin" 
                      style={{ filter: "drop-shadow(0 0 8px var(--color-accent))" }} 
                    />
                    <div className="text-center">
                      <span className="text-2xl font-black text-white">{progress}%</span>
                      <p className="text-[9px] uppercase tracking-widest text-accent font-bold mt-1">Rendering</p>
                    </div>
                  </div>

                  {/* Synthetic Processing Metrics */}
                  <div className="w-full flex flex-col gap-3 glass p-5 rounded-2xl border border-white/5 text-left font-mono">
                    <div className="flex justify-between items-center text-[10px] text-white/60">
                      <span>Pipeline:</span>
                      <span className="text-primary font-bold">apex-core-v3.5</span>
                    </div>
                    <div className="flex justify-between items-center text-[10px] text-white/60">
                      <span>Denoising Factor:</span>
                      <span className="text-accent font-bold">{denoise.toFixed(0)}%</span>
                    </div>
                    <div className="flex justify-between items-center text-[10px] text-white/60">
                      <span>Latent Sampling Steps:</span>
                      <span className="text-success font-bold">{Math.round((progress / 100) * 25)} / 25</span>
                    </div>
                    <div className="flex justify-between items-center text-[10px] text-white/60">
                      <span>Cluster Allocation:</span>
                      <span className="text-warning font-bold">NVIDIA-H100-ACTIVE</span>
                    </div>
                  </div>
                </div>
              )}

              {/* COMPLETED STATE */}
              {status === "completed" && (
                <div className="relative w-full h-full flex flex-col items-center animate-fade-up min-h-0">
                  
                  {/* Container that bounds the image */}
                  <div className="flex-1 w-full min-h-0 flex items-center justify-center relative overflow-hidden">
                    {/* Aspect Ratio Bound Image Container */}
                    <div 
                      className={`relative max-w-full max-h-full overflow-hidden rounded-3xl border border-white/10 shadow-2xl ${selectedRatio.class}`}
                      style={{
                        height: selectedRatio.id === '16:9' ? 'auto' : '100%',
                        width: selectedRatio.id === '16:9' ? '100%' : 'auto'
                      }}
                    >
                      <img 
                        src={generatedImage || selectedStyle.image} 
                        alt="Generated AI art" 
                        className="absolute inset-0 w-full h-full object-cover filter contrast-[1.05] saturate-[1.05]"
                      />
                      {/* Glow and Scan line overlays */}
                      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_4px,6px_100%] pointer-events-none opacity-40" />
                      
                      {/* Prompt HUD Label overlay */}
                      <div className="absolute bottom-4 left-4 right-4 glass p-3 rounded-xl border border-white/10 flex items-center justify-between backdrop-blur-md">
                        <div className="max-w-[80%]">
                          <span className="text-[8px] uppercase tracking-widest text-accent font-bold">Prompt Synthesis</span>
                          <p className="text-[10px] text-white/80 font-mono truncate">{prompt}</p>
                        </div>
                        <span className="text-[9px] uppercase tracking-widest text-success font-bold flex items-center gap-1 shrink-0">
                          <ShieldCheck size={12} /> SECURE
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Options Control bar */}
                  <div className="flex items-center gap-3 w-full mt-4 shrink-0">
                    <button 
                      onClick={() => setStatus("idle")}
                      className="flex-1 flex items-center justify-center gap-2 bg-secondary hover:bg-secondary/80 border border-white/5 text-xs text-white font-bold py-3.5 rounded-xl transition-all"
                    >
                      <RefreshCw size={14} /> Clear Playground
                    </button>
                    <a 
                      href={generatedImage || selectedStyle.image} 
                      download="apex-generation.jpg"
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 bg-primary hover:bg-primary/95 text-background text-xs font-bold py-3.5 rounded-xl transition-all shadow-[0_0_15px_rgba(79,124,255,0.3)]"
                    >
                      <Download size={14} /> Download Asset
                    </a>
                  </div>

                </div>
              )}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
