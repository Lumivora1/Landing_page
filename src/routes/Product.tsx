import { createFileRoute } from "@tanstack/react-router";
import Navbar from "@/components/Navbar";
import AmbientBackground from "@/components/AmbientBackground";

export const Route = createFileRoute("/Product")({
  component: Product,
  head: () => ({
    meta: [
      { title: "LVRA Vision X — Creative AI for Visual Systems" },
      {
        name: "description",
        content: "LVRA Vision X brings cinematic generative AI and enterprise design automation together in a single creative pipeline.",
      },
      { property: "og:title", content: "LVRA Vision X — Creative AI for Visual Systems" },
      {
        property: "og:description",
        content: "Discover how LVRA Vision X uses multimodal intelligence and NVIDIA-powered visual synthesis to create brand-grade assets at scale.",
      },
    ],
  }),
});

function Product() {
  return (
    <main className="relative min-h-screen text-foreground">
      <Navbar />
      <AmbientBackground />

      <section className="relative overflow-hidden px-6 pt-28 pb-20 sm:px-10 lg:pt-32">
        <div className="mx-auto max-w-6xl">
          <div className="inline-flex items-center gap-3 rounded-full border border-primary/20 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.32em] text-primary shadow-[0_0_30px_rgba(79,124,255,0.12)]">
            New product page
          </div>

          <div className="mt-10 grid gap-12 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-primary">LVRA Vision X</p>
              <h1 className="mt-6 text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
                The AI creative engine for cinematic visual systems, brand motion, and immersive product narratives.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
                LVRA Vision X connects creative intent, generative imagery, and 3D asset synthesis into one responsive pipeline. Designed for studios, agencies, and enterprises that need premium visual output with a future-ready AI workflow.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a
                  href="https://app.lumivora.one"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-3 text-sm font-semibold text-background transition-all hover:bg-primary/90"
                >
                  Launch LVRA Vision X
                </a>
                <a
                  href="#capabilities"
                  className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-8 py-3 text-sm font-semibold text-foreground transition-all hover:bg-white/10"
                >
                  Explore capabilities
                </a>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-[0_40px_120px_rgba(0,0,0,0.35)] backdrop-blur-xl">
              <div className="rounded-3xl border border-primary/15 bg-background/90 p-6">
                <div className="text-xs uppercase tracking-[0.35em] text-primary">Creative pipeline</div>
                <h2 className="mt-4 text-3xl font-semibold text-white">Instant visual composition powered by intelligent orchestration.</h2>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  LVRA Vision X blends generative photography, spatial asset creation, and workflow automation so teams can create polished visual stories without losing speed or consistency.
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                    <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">Branded synthesis</p>
                    <p className="mt-3 text-base text-foreground">
                      Fine-tune visual systems around your brand voice, color palette, and motion language.
                    </p>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                    <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">Fast iterations</p>
                    <p className="mt-3 text-base text-foreground">
                      Turn concept, script, and moodboard ideas into editable assets in a few clicks.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="capabilities" className="relative border-t border-white/10 px-6 py-20 sm:px-10 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-primary">Capabilities</p>
              <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
                A generative framework built to turn creative direction into premium visual output.
              </h2>
              <p className="mt-6 max-w-xl text-base leading-8 text-muted-foreground">
                LVRA Vision X is built for storytellers who need quality visuals fast. From immersive advertising frames to 3D-ready design systems, the platform surfaces intelligent choices at every step.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              {[
                {
                  title: "Generative visual design",
                  body: "Seed and refine high-resolution imagery with context-aware latent models that preserve style, lighting, and emotion.",
                },
                {
                  title: "Creative automation",
                  body: "Automate asset versioning, layout generation, and brand alignment so creative teams stay focused on direction, not detail.",
                },
                {
                  title: "Multi-modal input",
                  body: "Start from text, sketches, colors, or reference art and let the engine understand the full visual intent.",
                },
                {
                  title: "Enterprise scale",
                  body: "Deploy secure inference endpoints with predictable throughput, monitoring, and built-in orchestration controls.",
                },
              ].map((feature) => (
                <div key={feature.title} className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                  <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{feature.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="pipeline" className="relative bg-[radial-gradient(circle_at_top,_rgba(79,124,255,0.16),transparent_55%)] px-6 py-20 sm:px-10 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-primary">Pipeline</p>
            <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
              A seamless path from brief to finished visual architecture.
            </h2>
            <p className="mt-5 mx-auto max-w-2xl text-base leading-8 text-muted-foreground">
              Every stage of the workflow is designed to keep production moving, from ideation and styling to 3D asset readiness and final render delivery.
            </p>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {[
              {
                label: "Input intelligence",
                title: "Prompt, image, or sketch",
                text: "Interpret visuals as intent-rich guidance and preserve creative context across formats.",
              },
              {
                label: "Synthesis engine",
                title: "Visual design orchestration",
                text: "A unified creative engine composes, refines, and samples output with consistent quality.",
              },
              {
                label: "Asset delivery",
                title: "3D-ready output",
                text: "Generate layered visual assets and spatial wireframes that move directly into production workflows.",
              },
            ].map((step) => (
              <div key={step.title} className="rounded-[2rem] border border-white/10 bg-background/70 p-7 shadow-[0_30px_80px_rgba(0,0,0,0.2)]">
                <div className="inline-flex rounded-full bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.35em] text-muted-foreground">
                  {step.label}
                </div>
                <h3 className="mt-5 text-2xl font-semibold text-white">{step.title}</h3>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="enterprise" className="relative border-t border-white/10 px-6 py-20 sm:px-10 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-primary">Enterprise</p>
              <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
                Built for teams who need polished assets, repeatable quality, and production reliability.
              </h2>
              <p className="mt-6 max-w-xl text-base leading-8 text-muted-foreground">
                LVRA Vision X makes it easy to establish a single system for campaign visuals, immersive product launches, and creative asset libraries that scale across regions and channels.
              </p>
            </div>

            <div className="space-y-6">
              {[
                {
                  title: "Rapid brand adoption",
                  detail: "Shared visual rules and style guidance mean every output feels like part of the same identity.",
                },
                {
                  title: "Operational visibility",
                  detail: "Monitor generation performance, inference usage, and asset delivery without losing the creative thread.",
                },
                {
                  title: "Secure enterprise APIs",
                  detail: "Deploy secure endpoints with modern access controls for both internal teams and external partners.",
                },
              ].map((item) => (
                <div key={item.title} className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_25px_80px_rgba(0,0,0,0.15)]">
                  <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="technology" className="relative bg-[radial-gradient(circle_at_top_left,_rgba(79,124,255,0.14),transparent_50%)] px-6 py-20 sm:px-10 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-primary">Technical snapshot</p>
            <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
              NVIDIA-powered systems that bring scale, speed, and spatial intelligence together.
            </h2>
            <p className="mt-5 mx-auto max-w-2xl text-base leading-8 text-muted-foreground">
              These underlying components are mentioned for validation, not as the story itself. LVRA Vision X is built to keep the creative experience fast, polished, and fully productized.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {[
              {
                title: "NVIDIA Picasso",
                detail: "The visual design foundry for latent diffusion models, style tuning, and enterprise-grade image/video AI.",
              },
              {
                title: "NVIDIA NIM",
                detail: "Containerized inference services for high-performance multimodal APIs and seamless integration across creative stacks.",
              },
              {
                title: "NVIDIA Omniverse",
                detail: "A 3D asset pipeline that converts 2D creative direction into wireframes and spatial-ready visuals.",
              },
              {
                title: "NVIDIA TensorRT",
                detail: "A runtime optimizer that accelerates generative models for the cinematic synthesis pipeline.",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-xl">
                <div className="text-sm uppercase tracking-[0.32em] text-muted-foreground">{item.title}</div>
                <p className="mt-4 text-base leading-7 text-foreground">{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-[2rem] border border-primary/15 bg-background/80 p-8 text-center shadow-[0_40px_120px_rgba(79,124,255,0.12)] backdrop-blur-xl">
            <p className="text-sm uppercase tracking-[0.35em] text-primary">Live product</p>
            <p className="mt-4 text-xl font-semibold text-white">Accessible instantly from the LVRA Vision X launch environment.</p>
            <a
              href="https://app.lumivora.one"
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center justify-center rounded-full bg-primary px-8 py-3 text-sm font-semibold text-background transition-all hover:bg-primary/90"
            >
              Visit the product console
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
