import { useState } from "react";
import Reveal from "./Reveal";
import { Check } from "lucide-react";

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("monthly");

  // Prices: Monthly vs Annual (35% discount)
  const plans = [
    {
      name: "LVRA Core",
      monthlyPrice: "$49",
      annualPrice: "$31.85",
      description: "For testing basic latent models and API routing.",
      features: [
        "Shared T4 GPU Cluster",
        "100 Synthesis Requests/mo",
        "Basic Latent Mapping",
        "Standard Community Support",
        "720p Resolution Cap",
      ],
      featured: false,
    },
    {
      name: "LVRA Pro",
      monthlyPrice: "$89",
      annualPrice: "$57.85",
      description: "For creative professionals and prompt engineers.",
      features: [
        "Dedicated L40S Spatial Cluster",
        "Unlimited SDXL & FLUX Inference",
        "Advanced ControlNet Vectors",
        "Full Commercial Usage Rights",
        "Priority API Access (Low Latency)",
      ],
      featured: true,
      tag: "Most popular",
    },
    {
      name: "LVRA Apex",
      monthlyPrice: "$169",
      annualPrice: "$109.85",
      description: "For teams scaling large generative pipelines.",
      features: [
        "Dedicated H100 Tensor Nodes",
        "Unlimited 8K Video Synthesis",
        "Custom Fine-tuned LoRAs",
        "24/7 SLA Uptime Guarantee",
        "Dedicated Support Slack",
      ],
      featured: false,
    },
  ];

  return (
    <section id="pricing" className="relative py-32 px-6 bg-[#08000F] text-[#E6EDF7] overflow-hidden border-t border-white/5 select-none">
      
      {/* Space-like Ambient Background Elements */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/10 blur-[180px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-accent/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-6xl w-full">
        
        {/* Title & Subtitle */}
        <div className="text-center mb-12">
          <Reveal>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
              Gateways to Generative <span className="italic font-light text-white/60">Power.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-sm md:text-base text-muted-foreground">
              Choose the plan that works for you
            </p>
          </Reveal>
        </div>

        {/* Toggle Switch (Capsule pill layout matching reference image) */}
        <div className="flex justify-center mb-16">
          <Reveal delay={0.2}>
            <div className="relative p-1 rounded-full bg-[#13141f] border border-white/5 flex items-center shadow-[0_0_20px_rgba(96,81,155,0.15)]">
              <button
                onClick={() => setBillingCycle("monthly")}
                className={`relative z-10 px-6 py-2 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 ${
                  billingCycle === "monthly"
                    ? "text-white bg-primary shadow-[0_0_15px_rgba(96,81,155,0.4)]"
                    : "text-muted-foreground hover:text-white"
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle("annual")}
                className={`relative z-10 px-6 py-2 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 flex items-center gap-1.5 ${
                  billingCycle === "annual"
                    ? "text-white bg-primary shadow-[0_0_15px_rgba(96,81,155,0.4)]"
                    : "text-muted-foreground hover:text-white"
                }`}
              >
                Annual
                <span className="text-[9px] font-black px-1.5 py-0.5 rounded-md bg-[#ffa502] text-background uppercase tracking-widest leading-none">
                  Save 35%
                </span>
              </button>
            </div>
          </Reveal>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-5xl mx-auto">
          {plans.map((plan, i) => {
            const currentPrice = billingCycle === "monthly" ? plan.monthlyPrice : plan.annualPrice;
            
            return (
              <Reveal key={plan.name} delay={i * 0.1}>
                {plan.featured ? (
                  /* ─── FEATURED PRO CARD (Purple Gradient Theme) ─── */
                  <div className="h-full flex flex-col justify-between rounded-[2rem] p-8 border border-primary/20 bg-gradient-to-b from-[#7c69c6] to-[#40317e] shadow-[0_30px_60px_-15px_rgba(96,81,155,0.4)] relative group transition-all duration-500 hover:translate-y-[-4px]">
                    
                    {/* Header info */}
                    <div>
                      <div className="flex justify-between items-center mb-6">
                        <span className="text-xl font-bold text-white tracking-tight">
                          {plan.name}
                        </span>
                        {plan.tag && (
                          <span className="text-[9px] font-black px-2.5 py-1 rounded-md bg-[#13141f]/40 text-[#ffffff] uppercase tracking-widest">
                            {plan.tag}
                          </span>
                        )}
                      </div>

                      <div className="flex items-baseline gap-1 mb-2">
                        <span className="text-5xl font-black text-white tracking-tight">
                          {currentPrice}
                        </span>
                        <span className="text-sm text-white/70">
                          / month
                        </span>
                      </div>
                      
                      <p className="text-xs text-white/80 font-medium mb-8">
                        {plan.description}
                      </p>

                      {/* Inner features capsule */}
                      <div className="rounded-2xl p-5 bg-[#eae7f5] text-[#2c1d56] mb-8 shadow-inner">
                        <ul className="flex flex-col gap-4">
                          {plan.features.map((feature) => (
                            <li key={feature} className="flex items-center gap-3 text-xs font-semibold">
                              <span className="w-5 h-5 rounded-md bg-[#c2bada] flex items-center justify-center text-[#2c1d56] shrink-0 shadow-sm">
                                <Check size={12} strokeWidth={3} />
                              </span>
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* CTA Button */}
                    <button className="w-full py-4 rounded-2xl bg-white text-[#2c1d56] hover:bg-[#eae7f5] text-xs font-black uppercase tracking-[0.2em] shadow-lg transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]">
                      Choose plan
                    </button>

                  </div>
                ) : (
                  /* ─── STANDARD CARD (Flat glass command-center Theme) ─── */
                  <div className="h-full flex flex-col justify-between rounded-[2rem] p-8 border border-white/5 bg-[#13141f]/60 backdrop-blur-md shadow-[0_20px_40px_rgba(0,0,0,0.3)] relative group transition-all duration-500 hover:border-white/10 hover:translate-y-[-4px]">
                    
                    {/* Header info */}
                    <div>
                      <div className="mb-6">
                        <span className="text-xl font-bold text-white/90 tracking-tight block">
                          {plan.name}
                        </span>
                      </div>

                      <div className="flex items-baseline gap-1 mb-2">
                        <span className="text-5xl font-black text-white tracking-tight">
                          {currentPrice}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          / month
                        </span>
                      </div>
                      
                      <p className="text-xs text-muted-foreground font-medium mb-8">
                        {plan.description}
                      </p>

                      {/* Inner features capsule */}
                      <div className="rounded-2xl p-5 bg-[#1e202c]/50 text-white/80 mb-8 border border-white/5">
                        <ul className="flex flex-col gap-4">
                          {plan.features.map((feature) => (
                            <li key={feature} className="flex items-center gap-3 text-xs font-medium">
                              <span className="w-5 h-5 rounded-md bg-white/5 border border-white/10 flex items-center justify-center text-white/50 shrink-0">
                                <Check size={12} strokeWidth={2.5} />
                              </span>
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* CTA Button */}
                    <button className="w-full py-4 rounded-2xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 text-xs font-black uppercase tracking-[0.2em] transition-all duration-300 active:scale-[0.98]">
                      Choose plan
                    </button>

                  </div>
                )}
              </Reveal>
            );
          })}
        </div>

      </div>
    </section>
  );
}
