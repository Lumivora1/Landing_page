import { VoiceTestimonial } from "../ui/VoiceTestimonial";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const allTestimonials = [
  {
    image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop',
    name: 'Ethan Rowe',
    jobtitle: 'Creative Director at Voxel Studios',
    text: 'Integrating Apex AI completely transformed our cinematic pipeline. Synthesizing 8K spatial layouts from prompt intents now takes seconds rather than hours.',
    audio: 'ethan-smith.mp3',
    social: 'https://twitter.com/ethansmithdev',
  },
  {
    image: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=200&auto=format&fit=crop',
    name: 'Ivy Calder',
    jobtitle: 'AI Product Lead at NeuralFlow',
    text: 'The latent diffusion architecture of Apex.ai is remarkably advanced. Its real-time prompt constraint adherence and style transfer are outstanding.',
    audio: 'olivia-chen.mp3',
    social: 'https://twitter.com/oliviachenpm',
  },
  {
    image: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200&auto=format&fit=crop',
    name: 'Noah Virel',
    jobtitle: 'Technical Director at Cyberverse',
    text: "Apex AI's API is a game-changer. We've automated our entire asset generation pipeline, reducing our rendering overhead by more than 90%.",
    audio: 'liam-johnson.mp3',
    social: 'https://twitter.com/liamjohnsonux',
  },
  {
    image: 'https://images.unsplash.com/photo-1586297135537-94bc9ba060aa?q=80&w=200&auto=format&fit=crop',
    name: 'Zara Lennox',
    jobtitle: 'Principal Designer at Synth',
    text: "With Apex OS, prototyping complex user interfaces and interactive 3D assets is seamless. It is the ultimate tool for visual intelligence.",
    audio: 'ava-martinez.mp3',
    social: 'https://twitter.com/avamarketing',
  },
];

// Split into 2 rows of 4
const row1 = allTestimonials;
const row2 = allTestimonials;

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-32 bg-[#20222F] overflow-hidden">
      <div className="relative w-full flex flex-col items-center">
        
        <Reveal>
          <div className="text-center mb-16 px-6">
            <SectionHeading
              eyebrow="Success Stories"
              title={<>The Voices of <span className="italic font-light text-white/60">Innovation.</span></>}
              description="Feedback from leading enterprise teams using our visual AI platform."
            />
          </div>
        </Reveal>

        {/* Row 1: Left to Right */}
        <div className="w-full overflow-hidden relative mb-5">
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#20222F] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#20222F] to-transparent z-10 pointer-events-none" />
          <div className="animate-marquee-left flex gap-5 w-max">
            <VoiceTestimonial mode="dark" testimonials={row1} />
            <VoiceTestimonial mode="dark" testimonials={row1} />
            <VoiceTestimonial mode="dark" testimonials={row1} />
          </div>
        </div>

        {/* Row 2: Right to Left */}
        <div className="w-full overflow-hidden relative">
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#20222F] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#20222F] to-transparent z-10 pointer-events-none" />
          <div className="animate-marquee-right flex gap-5 w-max">
            <VoiceTestimonial mode="dark" testimonials={row2} />
            <VoiceTestimonial mode="dark" testimonials={row2} />
            <VoiceTestimonial mode="dark" testimonials={row2} />
          </div>
        </div>

      </div>
    </section>
  );
}
