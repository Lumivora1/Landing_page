import { useState, useEffect, useRef } from "react";
import { InferenceClient } from "@huggingface/inference";
import Reveal from "./Reveal";
import { 
  Cpu, Layers, Download, RefreshCw, Play, CheckCircle, 
  Server, Activity, Terminal, ArrowRight, Clock, Sliders, ShieldCheck
} from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

interface GalleryItem {
  id: string;
  img: string;
  prompt: string;
  seed: number;
  latency: string;
}

const INITIAL_PROMPTS = [
  { id: "g1", prompt: "Bioluminescent organic structures & crystal renders, octane style.", seed: 84920194 },
  { id: "g2", prompt: "Futuristic neon-drenched metropolis landscapes under golden sunset.", seed: 29402948 },
  { id: "g3", prompt: "High-tech AI microchip with glowing circuit traces, vector design.", seed: 58392038 },
  { id: "g4", prompt: "Surreal floating stone archways over a golden ocean at sunset.", seed: 10492839 }
];

const PRESET_GENERATIONS = [
  {
    img: "/showcase_1.png",
    promptText: "Cybernetic glowing neural network mapping synapses in deep purple.",
  },
  {
    img: "/showcase_2.png",
    promptText: "Bioluminescent floating plants inside high-concept geometric dome.",
  },
  {
    img: "/showcase_3.png",
    promptText: "Futuristic digital canvas of abstract colorful fluid art style.",
  }
];

const queryHuggingFace = async (promptText: string, logCallback: (msg: string) => void): Promise<string> => {
  const apiKey = import.meta.env.VITE_HF_API_KEY;

  if (!apiKey) {
    throw new Error("VITE_HF_API_KEY is missing from environment. Add it to your .env file.");
  }

  let attempts = 0;
  const maxAttempts = 3;
  const client = new InferenceClient(apiKey);

  while (attempts < maxAttempts) {
    attempts++;
    logCallback(`[${new Date().toLocaleTimeString()}] [DIFF] Contacting nscale provider for FLUX.1-schnell...`);
    
    try {
      const blob = await client.textToImage({
        provider: "nscale",
        model: "black-forest-labs/FLUX.1-schnell",
        inputs: promptText,
        parameters: { num_inference_steps: 5 }
      });
      
      return URL.createObjectURL(blob);
    } catch (err: any) {
      if (attempts >= maxAttempts) {
        throw err;
      }
      
      const errorMsg = err.message || "Unknown API error";
      
      if (errorMsg.includes("503") || errorMsg.toLowerCase().includes("loading")) {
        logCallback(`[${new Date().toLocaleTimeString()}] [WARN] Model is cold-starting. Retrying...`);
      } else {
        logCallback(`[${new Date().toLocaleTimeString()}] [WARN] API attempt ${attempts} failed: ${errorMsg}. Retrying...`);
      }
      
      await new Promise(resolve => setTimeout(resolve, 3000));
    }
  }
  throw new Error("Maximum retry attempts reached.");
};

export default function DashboardPreview() {
  const containerRef = useRef<HTMLDivElement>(null);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  // Tabs & Settings States
  const [activeTab, setActiveTab] = useState<"workspace" | "metrics" | "logs">("workspace");
  const [cluster, setCluster] = useState<"h100" | "a100" | "l40s">("h100");
  const [prompt, setPrompt] = useState("Bioluminescent crystal flower cluster growing in a deep cave.");
  
  // Gallery states
  const [gallery, setGallery] = useState<GalleryItem[]>(
    INITIAL_PROMPTS.map(p => ({ ...p, img: "", latency: "—" }))
  );
  const [activeItem, setActiveItem] = useState<GalleryItem>({ ...INITIAL_PROMPTS[0], img: "", latency: "—" });
  const [presetIndex, setPresetIndex] = useState(0);

  // Simulation states
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(-1);
  const [logs, setLogs] = useState<string[]>([
    "[SYS] Connection initialized. Cluster status: ONLINE",
    "[KERN] Latent diffusion engine v4.9.1 loaded",
    "[SYS] Ready to parse inputs..."
  ]);

  // Real-time metric graph states
  const [latencyHistory, setLatencyHistory] = useState<number[]>([1.2, 1.3, 1.1, 1.4, 1.2, 1.3, 1.2, 1.1, 1.0, 1.2]);
  const [throughputHistory, setThroughputHistory] = useState<number[]>([85, 92, 88, 90, 84, 91, 89, 95, 96, 92]);
  const [gpuLoad, setGpuLoad] = useState(65);
  const [vramUsage, setVramUsage] = useState(58);

  // Automatically scroll terminal to bottom
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [logs]);

  // Simulated metrics fluctuation
  useEffect(() => {
    const interval = setInterval(() => {
      setGpuLoad(prev => {
        const delta = Math.floor(Math.random() * 11) - 5; // -5% to +5%
        const nextVal = Math.min(Math.max(prev + delta, 40), 98);
        return isGenerating ? Math.max(nextVal, 85) : nextVal;
      });
      setVramUsage(prev => {
        const delta = Math.floor(Math.random() * 5) - 2;
        const nextVal = Math.min(Math.max(prev + delta, 30), 90);
        return isGenerating ? Math.max(nextVal, 75) : nextVal;
      });
      setLatencyHistory(prev => {
        const multiplier = cluster === "h100" ? 1.0 : cluster === "a100" ? 1.8 : 2.5;
        const base = isGenerating ? 1.4 : 1.1;
        const nextVal = parseFloat((base * multiplier + (Math.random() * 0.2 - 0.1)).toFixed(2));
        return [...prev.slice(1), nextVal];
      });
      setThroughputHistory(prev => {
        const multiplier = cluster === "h100" ? 1.0 : cluster === "a100" ? 0.6 : 0.45;
        const base = isGenerating ? 110 : 90;
        const nextVal = Math.floor(base * multiplier + (Math.random() * 10 - 5));
        return [...prev.slice(1), nextVal];
      });
    }, 1500);

    return () => clearInterval(interval);
  }, [isGenerating, cluster]);

  // Generate initial gallery images on mount via HF API
  useEffect(() => {
    let cancelled = false;
    const generateInitialGallery = async () => {
      for (const item of INITIAL_PROMPTS) {
        if (cancelled) break;
        try {
          const startTime = Date.now();
          const imgUrl = await queryHuggingFace(item.prompt, () => {});
          if (cancelled) break;
          const latency = ((Date.now() - startTime) / 1000).toFixed(1) + "s";
          const updatedItem: GalleryItem = { ...item, img: imgUrl, latency };
          setGallery(prev => prev.map(g => g.id === item.id ? updatedItem : g));
          setActiveItem(prev => prev.img === "" ? updatedItem : prev);
        } catch {
          // Keep empty on failure
        }
      }
    };
    generateInitialGallery();
    return () => { cancelled = true; };
  }, []);

  // Generation Simulation handler
  const handleGenerate = () => {
    if (isGenerating) return;
    
    setIsGenerating(true);
    setProgress(0);
    setCurrentStep(0);
    setActiveTab("workspace"); // Jump to workspace to see it happen

    const timestamp = () => new Date().toLocaleTimeString();
    const newLogs = [
      `[${timestamp()}] [SYS] Initializing inference on cluster ${cluster.toUpperCase()}`,
      `[${timestamp()}] [KERN] Input prompt: "${prompt}"`,
      `[${timestamp()}] [KERN] Allocation request: 24GB high-bandwidth VRAM`,
    ];
    setLogs(prev => [...prev, ...newLogs]);

    const stepIntervals = [
      { text: "Prompt & Intent Parsing", log: "Intent parsed successfully" },
      { text: "Latent Mapping Seeded", log: "Latent space mapped to seed: " + Math.floor(Math.random() * 99999999) },
      { text: "Neural Layer Synthesis", log: "Diffusion sampling complete (25 steps)" },
      { text: "Latent Enhancement", log: "Denoised and upscaled to 8K resolution" },
      { text: "Asset Completed", log: "Package compiled & sent to developer client" }
    ];

    let apiCompleted = false;
    let generatedImgUrl = "";
    let apiError: string | null = null;
    let finalLatency = "";

    const startTime = Date.now();
    queryHuggingFace(prompt, (msg) => {
      setLogs(prev => [...prev, msg]);
    })
      .then((url) => {
        generatedImgUrl = url;
        apiCompleted = true;
        finalLatency = ((Date.now() - startTime) / 1000).toFixed(1) + "s";
      })
      .catch((err) => {
        apiError = err.message;
        apiCompleted = true;
      });

    let current = 0;
    let completionHandled = false;
    const progressTimer = setInterval(() => {
      setProgress(prev => {
        // Guard: if we already handled completion, stop processing
        if (completionHandled) {
          return prev;
        }

        // Cap at 95% if API is still running
        if (!apiCompleted && prev >= 95) {
          return 95;
        }

        // If API completed but failed, fall back to preset and continue gracefully
        if (apiCompleted && apiError) {
          if (completionHandled) return prev;
          completionHandled = true;
          clearInterval(progressTimer);
          
          setLogs(prevLogs => [
            ...prevLogs,
            `[${timestamp()}] [WARN] Hugging Face inference failed: ${apiError}`,
            `[${timestamp()}] [SYS] Falling back to pre-rendered latent cache asset...`
          ]);

          const preset = PRESET_GENERATIONS[presetIndex];
          const newIndex = (presetIndex + 1) % PRESET_GENERATIONS.length;
          setPresetIndex(newIndex);
          const fallbackLatency = ((Date.now() - startTime) / 1000).toFixed(1) + "s";

          const completedItem: GalleryItem = {
            id: "g_new_" + Date.now(),
            img: preset.img,
            prompt: prompt || preset.promptText,
            seed: Math.floor(Math.random() * 90000000) + 10000000,
            latency: fallbackLatency
          };

          setGallery(prevList => [completedItem, ...prevList.slice(0, 3)]);
          setActiveItem(completedItem);
          setIsGenerating(false);
          setCurrentStep(4);

          setLogs(prevLogs => [
            ...prevLogs,
            `[${timestamp()}] [DIFF] ${stepIntervals[4].log}`,
            `[${timestamp()}] [SYS] Output delivered. Total latency: ${fallbackLatency}`
          ]);

          return 100;
        }

        // If API completed successfully
        if (apiCompleted && !apiError) {
          if (completionHandled) return prev;
          completionHandled = true;
          clearInterval(progressTimer);
          
          const completedItem: GalleryItem = {
            id: "g_new_" + Date.now(),
            img: generatedImgUrl,
            prompt: prompt,
            seed: Math.floor(Math.random() * 90000000) + 10000000,
            latency: finalLatency
          };

          setGallery(prevList => [completedItem, ...prevList.slice(0, 3)]);
          setActiveItem(completedItem);
          setIsGenerating(false);
          setCurrentStep(4);

          setLogs(prevLogs => [
            ...prevLogs,
            `[${timestamp()}] [DIFF] ${stepIntervals[4].log}`,
            `[${timestamp()}] [SYS] Output delivered. Total latency: ${finalLatency}`
          ]);

          return 100;
        }

        const nextProgress = prev + Math.floor(Math.random() * 12) + 6;
        const capped = Math.min(nextProgress, 100);

        // Update active timeline step based on progress thresholds
        let nextStep = 0;
        if (capped >= 80) nextStep = 3;
        else if (capped >= 50) nextStep = 2;
        else if (capped >= 25) nextStep = 1;

        if (nextStep !== current) {
          current = nextStep;
          setCurrentStep(nextStep);
          setLogs(prevLogs => [
            ...prevLogs,
            `[${timestamp()}] [DIFF] ${stepIntervals[nextStep].text} in progress...`,
            `[${timestamp()}] [KERN] ${stepIntervals[nextStep].log}`
          ]);
        }

        return capped;
      });
    }, 300);
  };

  // Recharts Data Processing
  const latencyData = latencyHistory.map((val, i) => ({ time: i, value: val }));
  const throughputData = throughputHistory.map((val, i) => ({ time: i, value: val }));

  // Log Management Helpers
  const handleDownloadLogs = () => {
    const blob = new Blob([logs.join('\n')], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `apex-system-logs-${new Date().getTime()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopyLogs = () => {
    navigator.clipboard.writeText(logs.join('\n'));
    setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] [SYS] Logs copied to clipboard.`]);
  };

  return (
    <section ref={containerRef} className="relative py-32 px-6 bg-[#20222F] text-foreground overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-[80%] bg-primary/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl text-center mb-16">
        <Reveal>
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 border border-primary/30 shadow-[0_0_20px_rgba(79,124,255,0.3)] px-4 py-1.5 text-[10px] uppercase tracking-[0.3em] text-primary mb-6 backdrop-blur-md">
            <span className="h-1.5 w-1.5 animate-ping absolute rounded-full bg-primary opacity-75" />
            <span className="h-1.5 w-1.5 rounded-full bg-primary relative shadow-[0_0_8px_rgba(79,124,255,1)]" />
            Command Center
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/40 mb-6 drop-shadow-lg">
            The Creative <span className="italic font-light text-primary">Operating System.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="max-w-2xl mx-auto text-base text-muted-foreground">
            An interactive command console designed for enterprise generative synthesis. Manage spatial pipelines, adjust prompt weights, and track live infrastructure workloads.
          </p>
        </Reveal>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <Reveal delay={0.3}>
          {/* Dashboard Window Frame */}
          <div className="rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-white/10 to-black/40 backdrop-blur-3xl shadow-[0_30px_100px_-20px_rgba(0,0,0,1),inset_0_1px_1px_rgba(255,255,255,0.2)] overflow-hidden relative">
            
            {/* Window Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-black/60 shadow-md">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold flex items-center gap-1.5">
                <Server size={10} className="text-primary" />
                APEX CLUSTER WORKSPACE v3.1
              </div>
              <div className="flex gap-4 text-[10px] text-white/40 font-mono">
                <span>MEM: {vramUsage}%</span>
                <span>GPU: {gpuLoad}%</span>
              </div>
            </div>

            {/* Custom Tab Navigation */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between px-6 py-3 border-b border-white/10 bg-black/40 gap-3">
              <div className="flex gap-2 bg-black/30 p-1 rounded-2xl border border-white/5">
                <button
                  id="tab-workspace"
                  onClick={() => setActiveTab("workspace")}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[11px] font-bold tracking-wider transition-all duration-300 ${
                    activeTab === "workspace"
                      ? "text-primary bg-primary/20 border border-primary/30 shadow-[0_0_15px_rgba(79,124,255,0.2)]"
                      : "text-white/40 hover:text-white hover:bg-white/5 border border-transparent"
                  }`}
                >
                  <Layers size={13} /> WORKSPACE
                </button>
                <button
                  id="tab-metrics"
                  onClick={() => setActiveTab("metrics")}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[11px] font-bold tracking-wider transition-all duration-300 ${
                    activeTab === "metrics"
                      ? "text-accent bg-accent/20 border border-accent/30 shadow-[0_0_15px_rgba(139,92,246,0.2)]"
                      : "text-white/40 hover:text-white hover:bg-white/5 border border-transparent"
                  }`}
                >
                  <Activity size={13} /> PERFORMANCE METRICS
                </button>
                <button
                  id="tab-logs"
                  onClick={() => setActiveTab("logs")}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[11px] font-bold tracking-wider transition-all duration-300 ${
                    activeTab === "logs"
                      ? "text-success bg-success/20 border border-success/30 shadow-[0_0_15px_rgba(16,185,129,0.2)]"
                      : "text-white/40 hover:text-white hover:bg-white/5 border border-transparent"
                  }`}
                >
                  <Terminal size={13} /> SYSTEM LOGS
                </button>
              </div>
              
              <div className="flex items-center gap-3">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                <span className="text-[9px] uppercase tracking-widest text-green-400 font-bold font-mono">
                  {cluster.toUpperCase()} CLUSTER ACTIVE
                </span>
              </div>
            </div>

            {/* Dashboard Content Layout */}
            <div className="min-h-[580px] bg-black/10 relative">
              
              {/* TAB 1: WORKSPACE VIEW */}
              {activeTab === "workspace" && (
                <div className="grid grid-cols-1 lg:grid-cols-4 items-stretch divide-y lg:divide-y-0 lg:divide-x divide-white/10">
                  
                  {/* Left Sidebar: Workflow Timeline */}
                  <div className="p-6 flex flex-col gap-6 lg:col-span-1 bg-gradient-to-b from-black/30 to-black/5">
                    <div>
                      <h4 className="text-[10px] uppercase tracking-widest text-white/50 mb-5 font-bold">Workflow Timeline</h4>
                      
                      <div className="flex flex-col gap-6">
                        {[
                          { title: "Prompt Parsed", desc: "Intent semantically weight mapped" },
                          { title: "Latent Seeded", desc: "Coordinates structured in space" },
                          { title: "Diffusion Active", desc: "Progressive latent denoising runs" },
                          { title: "Enhancement Done", desc: "8K super-resolution compile" },
                          { title: "Synthesis Finished", desc: "Production assets ready" }
                        ].map((step, idx) => {
                          const isDone = isGenerating ? currentStep > idx : currentStep >= 4 || idx === 0;
                          const isActive = isGenerating && currentStep === idx;
                          
                          return (
                            <div key={idx} className="flex gap-4 items-start relative group">
                              {/* Step indicator dot */}
                              <div className="flex flex-col items-center">
                                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border transition-all duration-300 z-10 ${
                                  isActive 
                                    ? "bg-primary border-primary text-background shadow-[0_0_15px_var(--color-primary)] scale-110"
                                    : isDone
                                      ? "bg-primary/20 border-primary text-primary"
                                      : "bg-white/5 border-white/10 text-white/30"
                                }`}>
                                  {isDone && !isActive ? <CheckCircle size={10} /> : idx + 1}
                                </div>
                                {idx < 4 && (
                                  <div className={`w-0.5 h-10 border-l border-dashed transition-colors duration-300 ${
                                    isDone ? "border-primary/45" : "border-white/5"
                                  }`} />
                                )}
                              </div>

                              <div className="flex flex-col justify-start">
                                <span className={`text-[12px] font-bold leading-tight transition-colors duration-300 ${
                                  isActive ? "text-primary font-black" : isDone ? "text-white" : "text-white/40"
                                }`}>
                                  {step.title}
                                </span>
                                <span className="text-[10px] text-muted-foreground/80 leading-tight mt-0.5">{step.desc}</span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Center Column: Console & Live Feed */}
                  <div className="lg:col-span-2 p-6 flex flex-col gap-6 justify-between">
                    
                    {/* Visual Display Feed */}
                    <div className="flex-grow flex flex-col justify-center items-center relative">
                      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(79,124,255,0.08)_0%,transparent_70%)] pointer-events-none" />
                      <div className="glass-strong rounded-3xl border border-white/10 p-4 shadow-[0_20px_50px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.1)] relative overflow-hidden flex flex-col items-center justify-center min-h-[350px] w-full bg-[#0a0a0f]/60 backdrop-blur-xl">
                        {/* Grid overlay */}
                        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none opacity-50" />
                        
                        {/* Rendering / Generating State */}
                        {isGenerating ? (
                          <div className="flex flex-col items-center justify-center w-full h-full max-w-sm text-center">
                            {/* Spinning glow rings */}
                            <div className="relative w-28 h-28 flex items-center justify-center mb-6">
                              <div className="absolute inset-0 rounded-full border-4 border-white/5" />
                              <div 
                                className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary animate-spin" 
                                style={{ filter: "drop-shadow(0 0 8px var(--color-primary))" }}
                              />
                              <div className="text-center">
                                <span className="text-xl font-black text-white">{progress}%</span>
                                <p className="text-[8px] uppercase tracking-widest text-primary font-bold mt-1">RENDERING</p>
                              </div>
                            </div>

                            <span className="text-xs uppercase tracking-widest text-white/50 font-mono mb-2">
                              GPU: Nvidia H100 Node #42
                            </span>
                            <div className="w-full bg-white/5 border border-white/10 rounded-full h-2 overflow-hidden shadow-inner max-w-[240px]">
                              <div 
                                className="bg-primary h-full rounded-full transition-all duration-300 shadow-[0_0_10px_var(--color-primary)]" 
                                style={{ width: `${progress}%` }}
                              />
                            </div>
                          </div>
                        ) : (
                          // Complete state display
                          <div className="relative w-full h-full flex flex-col items-center animate-fade-in group">
                            
                            {/* Generated image frame */}
                            <div className="relative w-full aspect-video overflow-hidden rounded-2xl border border-white/10 shadow-2xl bg-black/40">
                              {activeItem.img ? (
                                <img 
                                  src={activeItem.img} 
                                  alt={activeItem.prompt} 
                                  className="w-full h-full object-cover filter contrast-[1.02] saturate-[1.02]"
                                />
                              ) : (
                                <div className="w-full h-full flex flex-col items-center justify-center gap-4 min-h-[200px]">
                                  <div className="relative w-16 h-16 flex items-center justify-center">
                                    <div className="absolute inset-0 rounded-full border-4 border-white/5" />
                                    <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary animate-spin" style={{ filter: "drop-shadow(0 0 8px var(--color-primary))" }} />
                                  </div>
                                  <span className="text-[10px] uppercase tracking-widest text-white/40 font-mono">Generating via FLUX.1...</span>
                                </div>
                              )}
                              
                              {/* Glowing scan overlays */}
                              <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.2)_50%)] bg-[size:100%_4px] pointer-events-none opacity-20" />
                              
                              {/* Metadata HUD — only show when image is loaded */}
                              {activeItem.img && <>
                              <div className="absolute bottom-3 left-3 right-3 glass p-3 rounded-xl border border-white/10 flex items-center justify-between backdrop-blur-md">
                                <div className="max-w-[70%]">
                                  <span className="text-[8px] uppercase tracking-widest text-primary font-bold">PROMPT INPUT SYNTHESIS</span>
                                  <p className="text-[10px] text-white/80 font-mono truncate">{activeItem.prompt}</p>
                                </div>
                                <div className="text-right flex flex-col items-end gap-0.5 shrink-0">
                                  <span className="text-[9px] uppercase tracking-widest text-success font-bold flex items-center gap-1">
                                    <ShieldCheck size={11} /> SECURE
                                  </span>
                                  <span className="text-[8px] text-white/40 font-mono">LAT: {activeItem.latency}</span>
                                </div>
                              </div>
                              </>}
                            </div>
                          </div>
                        )}

                      </div>
                    </div>

                    {/* Prompt Composer Panel */}
                    <div className="glass-strong rounded-2xl p-4 border border-white/5 flex flex-col gap-3 shadow-lg bg-[#13141f]/30">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <Sliders size={13} className="text-primary" />
                          <span className="text-[11px] font-bold uppercase tracking-widest text-white">Generative Composer</span>
                        </div>
                        <span className="text-[9px] text-muted-foreground/80 font-mono">Seed: {activeItem.seed}</span>
                      </div>
                      
                      <div className="flex items-stretch gap-3">
                        <textarea
                          value={prompt}
                          onChange={(e) => setPrompt(e.target.value)}
                          disabled={isGenerating}
                          rows={2}
                          placeholder="Type custom generative constraint specs..."
                          className="flex-grow w-full bg-black/40 border border-white/10 rounded-xl p-3 text-[12px] text-white placeholder-white/20 focus:outline-none focus:border-primary/45 transition-colors resize-none disabled:opacity-50"
                        />
                        <button
                          id="btn-synthesize"
                          onClick={handleGenerate}
                          disabled={isGenerating || !prompt}
                          className="bg-primary hover:bg-primary/90 text-background font-bold tracking-widest text-[11px] px-6 rounded-xl flex flex-col items-center justify-center gap-1.5 transition-all shadow-[0_0_15px_rgba(79,124,255,0.3)] hover:shadow-[0_0_25px_rgba(79,124,255,0.5)] disabled:opacity-50 disabled:shadow-none min-w-[110px]"
                        >
                          {isGenerating ? (
                            <RefreshCw size={14} className="animate-spin" />
                          ) : (
                            <>
                              SYNTHESIZE
                              <Play size={10} className="fill-current" />
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                  </div>

                  {/* Right Sidebar: Output History Gallery */}
                  <div className="p-6 flex flex-col gap-5 lg:col-span-1 bg-black/10">
                    <div>
                      <h4 className="text-[10px] uppercase tracking-widest text-white/50 mb-4 font-bold">Recent Output History</h4>
                      
                      <div className="grid grid-cols-2 lg:grid-cols-1 gap-3">
                        {gallery.map((item) => (
                          <div 
                            key={item.id}
                            onClick={() => !isGenerating && setActiveItem(item)}
                            className={`aspect-video rounded-xl border overflow-hidden group cursor-pointer relative transition-all duration-500 hover:-translate-y-1 ${
                              activeItem.id === item.id 
                                ? "border-primary shadow-[0_0_20px_rgba(79,124,255,0.4)] ring-1 ring-primary/50" 
                                : "border-white/10 hover:border-white/30 hover:shadow-xl"
                            }`}
                          >
                            {item.img ? (
                              <img src={item.img} alt={item.prompt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                            ) : (
                              <div className="w-full h-full bg-gradient-to-br from-white/5 to-white/[0.02] flex items-center justify-center">
                                <div className="w-5 h-5 rounded-full border-2 border-transparent border-t-primary animate-spin" />
                              </div>
                            )}
                            
                            {/* Hover info badge */}
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-start justify-end p-2.5">
                              <p className="text-[8px] text-white font-mono truncate w-full">{item.prompt}</p>
                              <span className="text-[7px] text-primary uppercase tracking-widest font-bold mt-1">LOAD ASSET</span>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-5 flex gap-2">
                        <button 
                          onClick={async () => {
                            try {
                              const response = await fetch(activeItem.img);
                              const blob = await response.blob();
                              const url = URL.createObjectURL(blob);
                              const a = document.createElement("a");
                              a.href = url;
                              a.download = `lumivora-output.png`;
                              document.body.appendChild(a);
                              a.click();
                              document.body.removeChild(a);
                              URL.revokeObjectURL(url);
                            } catch {
                              console.error("Failed to download image");
                            }
                          }}
                          className="flex-grow glass py-2.5 rounded-xl text-[10px] font-bold text-white/70 hover:text-white hover:bg-white/10 transition-colors flex items-center justify-center gap-1.5 border border-white/5"
                        >
                          <Download size={11} /> DOWNLOAD
                        </button>
                      </div>
                    </div>
                  </div>

                </div>
              )}

              {/* TAB 2: PERFORMANCE METRICS TAB */}
              {activeTab === "metrics" && (
                <div className="p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                  
                  {/* Real-time statistics summaries */}
                  <div className="lg:col-span-4 flex flex-col gap-6 justify-between">
                    
                    {/* Metric 1: VRAM Load */}
                    <div className="glass-strong rounded-2xl p-5 border border-white/5 flex items-center justify-between bg-[#13141f]/30">
                      <div>
                        <span className="text-[9px] uppercase tracking-widest text-white/40 block font-mono">VRAM UTILIZATION</span>
                        <h3 className="text-3xl font-extrabold text-white mt-1">{vramUsage}%</h3>
                        <p className="text-[9px] text-muted-foreground mt-2 flex items-center gap-1">
                          <Clock size={10} /> 24GB Capacity Allocation
                        </p>
                      </div>
                      
                      {/* Circular Gauge */}
                      <div className="relative w-16 h-16">
                        <svg className="w-full h-full" viewBox="0 0 36 36">
                          <path
                            className="text-white/5"
                            strokeWidth="3"
                            stroke="currentColor"
                            fill="none"
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          />
                          <path
                            className="text-primary transition-all duration-500"
                            strokeDasharray={`${vramUsage}, 100`}
                            strokeWidth="3.2"
                            strokeLinecap="round"
                            stroke="currentColor"
                            fill="none"
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                            style={{ filter: "drop-shadow(0 0 3px rgba(79,124,255,0.6))" }}
                          />
                        </svg>
                      </div>
                    </div>

                    {/* Metric 2: Active GPU Temp */}
                    <div className="glass-strong rounded-2xl p-5 border border-white/5 flex items-center justify-between bg-[#13141f]/30">
                      <div>
                        <span className="text-[9px] uppercase tracking-widest text-white/40 block font-mono">CORE TEMPERATURE</span>
                        <h3 className="text-3xl font-extrabold text-accent mt-1">
                          {isGenerating ? "68" : "54"}°C
                        </h3>
                        <p className="text-[9px] text-muted-foreground mt-2">Liquid loop heat sinks ACTIVE</p>
                      </div>
                      <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent">
                        <Cpu size={22} className={isGenerating ? "animate-pulse" : ""} />
                      </div>
                    </div>

                    {/* GPU Cluster Configurator */}
                    <div className="glass-strong rounded-2xl p-5 border border-white/5 flex flex-col gap-3 bg-[#13141f]/30">
                      <span className="text-[9px] uppercase tracking-widest text-white/40 block font-mono">CLUSTER TOPOLOGY CONFIG</span>
                      
                      <div className="flex flex-col gap-2">
                        {[
                          { id: "h100", name: "H100 Node Cluster", speed: "1.2s avg latency", activeColor: "border-primary text-primary bg-primary/10" },
                          { id: "a100", name: "A100 Tensor Cluster", speed: "2.1s avg latency", activeColor: "border-accent text-accent bg-accent/10" },
                          { id: "l40s", name: "L40S Spatial Cluster", speed: "3.0s avg latency", activeColor: "border-success text-success bg-success/10" }
                        ].map((node) => (
                          <button
                            key={node.id}
                            onClick={() => !isGenerating && setCluster(node.id as any)}
                            className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all duration-300 ${
                              cluster === node.id
                                ? node.activeColor
                                : "bg-black/20 border-white/5 text-white/40 hover:text-white hover:bg-black/30"
                            }`}
                          >
                            <div>
                              <h4 className="text-[10px] font-bold">{node.name}</h4>
                              <p className="text-[9px] opacity-70 leading-normal">{node.speed}</p>
                            </div>
                            <Server size={12} />
                          </button>
                        ))}
                      </div>
                    </div>

                  </div>

                  {/* Graphs Panel Column */}
                  <div className="lg:col-span-8 flex flex-col gap-6 justify-between">
                    
                    {/* Latency History Graph */}
                    <div className="glass-strong rounded-2xl p-6 border border-white/5 flex flex-col justify-between bg-[#13141f]/30">
                      <div className="flex justify-between items-center mb-4">
                        <div>
                          <h4 className="text-[11px] font-bold uppercase tracking-widest text-white">Inference Latency Timeline</h4>
                          <p className="text-[9.5px] text-muted-foreground">Running average response speed in seconds</p>
                        </div>
                        <span className="text-[10px] font-mono text-primary font-bold">
                          Curr: {latencyHistory[latencyHistory.length - 1]}s
                        </span>
                      </div>

                      <div className="relative w-full h-[140px] mt-2">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={latencyData} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
                            <defs>
                              <linearGradient id="latency-gradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.5} />
                                <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0} />
                              </linearGradient>
                            </defs>
                            <XAxis dataKey="time" hide />
                            <YAxis domain={[0.5, 3.5]} hide />
                            <Tooltip 
                              contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px', fontSize: '11px' }}
                              itemStyle={{ color: 'var(--color-primary)' }}
                              formatter={(value: any) => [`${value}s`, 'Latency']}
                              labelStyle={{ display: 'none' }}
                            />
                            <Area type="monotone" dataKey="value" stroke="var(--color-primary)" strokeWidth={2.5} fillOpacity={1} fill="url(#latency-gradient)" isAnimationActive={false} />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    {/* Throughput Graph */}
                    <div className="glass-strong rounded-2xl p-6 border border-white/5 flex flex-col justify-between bg-[#13141f]/30">
                      <div className="flex justify-between items-center mb-4">
                        <div>
                          <h4 className="text-[11px] font-bold uppercase tracking-widest text-white">Tensor Token Throughput</h4>
                          <p className="text-[9.5px] text-muted-foreground">Active latent resolution iterations per second (IT/S)</p>
                        </div>
                        <span className="text-[10px] font-mono text-accent font-bold">
                          Curr: {throughputHistory[throughputHistory.length - 1]} IT/S
                        </span>
                      </div>

                      <div className="relative w-full h-[140px] mt-2">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={throughputData} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
                            <defs>
                              <linearGradient id="throughput-gradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="var(--color-accent)" stopOpacity={0.5} />
                                <stop offset="95%" stopColor="var(--color-accent)" stopOpacity={0} />
                              </linearGradient>
                            </defs>
                            <XAxis dataKey="time" hide />
                            <YAxis domain={[30, 120]} hide />
                            <Tooltip 
                              contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px', fontSize: '11px' }}
                              itemStyle={{ color: 'var(--color-accent)' }}
                              formatter={(value: any) => [`${value} IT/s`, 'Throughput']}
                              labelStyle={{ display: 'none' }}
                            />
                            <Area type="monotone" dataKey="value" stroke="var(--color-accent)" strokeWidth={2.5} fillOpacity={1} fill="url(#throughput-gradient)" isAnimationActive={false} />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                  </div>

                </div>
              )}

              {/* TAB 3: SYSTEM INFERENCE LOGS */}
              {activeTab === "logs" && (
                <div className="p-6 flex flex-col h-[520px]">
                  
                  {/* Console Terminal Panel */}
                  <div className="flex-grow rounded-2xl bg-[#09070f] border border-white/10 p-5 font-mono text-[11px] text-white/80 overflow-y-auto leading-relaxed flex flex-col justify-start select-text shadow-inner">
                    <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-3 text-white/40">
                      <span className="flex items-center gap-1.5"><Terminal size={11} /> system_kernel_feed.log</span>
                      <span>UTF-8</span>
                    </div>

                    <div className="flex-grow overflow-y-auto space-y-1.5 scrollbar-thin">
                      {logs.map((log, index) => {
                        let colorClass = "text-white/60";
                        if (log.includes("[SYS]")) colorClass = "text-cyan-400 font-bold";
                        else if (log.includes("[KERN]")) colorClass = "text-purple-400";
                        else if (log.includes("[DIFF]")) colorClass = "text-primary";
                        else if (log.includes("[WARN]")) colorClass = "text-orange-400 font-bold";
                        else if (log.includes("[ERR]")) colorClass = "text-red-500 font-bold";
                        else if (log.includes("Latency:") || log.includes("latency:")) colorClass = "text-success font-semibold";
                        
                        return (
                          <div key={index} className="flex gap-2">
                            <span className="text-white/20 select-none">{(index + 1).toString().padStart(3, '0')}</span>
                            <span className={colorClass}>{log}</span>
                          </div>
                        );
                      })}
                      {isGenerating && (
                        <div className="flex gap-2 text-primary animate-pulse font-bold">
                          <span className="text-white/20 select-none">{(logs.length + 1).toString().padStart(3, '0')}</span>
                          <span>[DIFF] Sampling Latents in progress... {progress}%</span>
                        </div>
                      )}
                      <div ref={terminalEndRef} />
                    </div>
                  </div>

                  {/* Options Bar */}
                  <div className="flex justify-between items-center mt-4">
                    <span className="text-[10px] text-white/40 font-mono flex items-center gap-2">
                      <span className="flex h-2 w-2 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                      </span>
                      STREAM ACTIVE: KERNEL HOOKS
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={handleCopyLogs}
                        className="px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 text-[9px] uppercase tracking-widest font-bold rounded-lg transition-colors flex items-center gap-1.5"
                      >
                        <Layers size={10} /> Copy
                      </button>
                      <button
                        onClick={handleDownloadLogs}
                        className="px-3 py-1.5 bg-primary/20 hover:bg-primary/30 border border-primary/30 text-primary text-[9px] uppercase tracking-widest font-bold rounded-lg transition-colors flex items-center gap-1.5 shadow-[0_0_10px_rgba(79,124,255,0.2)]"
                      >
                        <Download size={10} /> Export
                      </button>
                      <button
                        onClick={() => setLogs([
                          "[SYS] Connection initialized. Cluster status: ONLINE",
                          "[KERN] Latent diffusion engine v4.9.1 loaded",
                          "[SYS] Ready to parse inputs..."
                        ])}
                        className="px-3 py-1.5 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 text-[9px] uppercase tracking-widest font-bold rounded-lg transition-colors flex items-center gap-1.5"
                      >
                        Clear
                      </button>
                    </div>
                  </div>

                </div>
              )}

            </div>

          </div>
        </Reveal>
      </div>
    </section>
  );
}
