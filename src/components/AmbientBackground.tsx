// Fixed cinematic backdrop that lives behind all sections after the hero.
// Uses CSS gradients + animated blurred orbs + subtle grid for performance.
export default function AmbientBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
      {/* Deep gradient base */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_-10%,oklch(0.25_0.06_280/0.7),transparent_60%),radial-gradient(ellipse_at_80%_120%,oklch(0.30_0.12_275/0.55),transparent_55%),radial-gradient(ellipse_at_-10%_60%,oklch(0.28_0.08_285/0.5),transparent_55%)]" />

      {/* Floating volumetric orbs */}
      <div className="absolute left-[8%] top-[18%] h-[42rem] w-[42rem] rounded-full bg-[radial-gradient(circle,oklch(0.68_0.16_280/0.35),transparent_60%)] blur-3xl animate-float-slow" />
      <div className="absolute right-[5%] top-[55%] h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,oklch(0.70_0.12_285/0.3),transparent_60%)] blur-3xl animate-float-slow" style={{ animationDelay: "-3s" }} />
      <div className="absolute left-[40%] bottom-[-10%] h-[50rem] w-[50rem] rounded-full bg-[radial-gradient(circle,oklch(0.50_0.14_280/0.28),transparent_65%)] blur-3xl animate-float-slow" style={{ animationDelay: "-1.5s" }} />

      {/* Subtle holographic grid */}
      <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(oklch(1_0_0/0.6)_1px,transparent_1px),linear-gradient(90deg,oklch(1_0_0/0.6)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,oklch(0.06_0.02_280/0.95)_100%)]" />

      {/* Grain */}
      <div className="absolute inset-0 opacity-[0.06] mix-blend-overlay" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.6'/></svg>\")" }} />
    </div>
  );
}
