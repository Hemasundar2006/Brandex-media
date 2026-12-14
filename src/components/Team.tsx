"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export default function Team() {
  const founders = [
    {
      name: "Pradeep Lenka",
      role: "Founder & Creative Director",
      specialty: "Brand Strategy & Growth Systems",
      bio: "Fusing deep strategic marketing expertise with visual production to engineer high-performance brand ecosystems. Pradeep directs client brand architecture, positioning narratives, and multi-channel marketing campaigns across domestic and international markets.",
      image: "/pradeep-lenka.jpg",
      linkedin: "https://www.linkedin.com/company/brandex-media",
      instagram: "https://www.instagram.com/brand_exmedia/",
    },
    {
      name: "Mahesh Arjilli",
      role: "Founder & Director",
      specialty: "Cinematography & Creative Direction",
      bio: "Cinematic filmmaker translating complex concepts into memorable, authentic visual narratives. Mahesh oversees studio and on-location production, leading camera choreography, high-fashion model shoots, lighting design, and post-production color grading.",
      image: "/brandex_media_mahesh_arjilli.webp",
      linkedin: "https://www.linkedin.com/company/brandex-media",
      instagram: "https://www.instagram.com/brand_exmedia/",
    },
  ];

  return (
    <section className="w-full py-14 sm:py-20 bg-[#070A07] relative overflow-hidden border-t border-white/10" id="team">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65 }}
            className="mb-8 sm:mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <span className="section-kicker">The people behind the work</span>
              <h2 className="mt-4 max-w-4xl font-oswald text-5xl sm:text-6xl lg:text-8xl font-bold uppercase tracking-[-0.055em] leading-[0.9] text-white">
                Behind <span className="text-brand-accent">BrandEx Media</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm sm:text-base leading-7 text-white/55">
              The founders and creative team building every BrandEx idea, campaign and production together.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-4 sm:gap-6">
            <motion.figure
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="group relative lg:col-span-5 aspect-[4/5] overflow-hidden rounded-2xl sm:rounded-[2rem] border border-white/10 bg-white/5"
            >
              <Image
                src="/brandex_media_founders_event.webp"
                alt="BrandEx_Media_founders_together_at_a_BrandEx_event"
                title="The_founders_behind_BrandEx_Media"
                fill
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-7">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-accent">01 / Founders</span>
                  <p className="mt-1 font-oswald text-2xl sm:text-3xl font-bold uppercase text-white">Leading the vision</p>
                </div>
                <span className="hidden sm:block text-[10px] uppercase tracking-[0.18em] text-white/50">BrandEx Media</span>
              </figcaption>
            </motion.figure>

            <motion.figure
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group relative lg:col-span-7 aspect-[16/10] overflow-hidden rounded-2xl sm:rounded-[2rem] border border-white/10 bg-white/5"
            >
              <Image
                src="/brandex_media_team_event.webp"
                alt="BrandEx_Media_creative_team_together_at_a_BrandEx_event"
                title="The_creative_team_behind_BrandEx_Media"
                fill
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-7">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-accent">02 / The team</span>
                  <p className="mt-1 font-oswald text-2xl sm:text-3xl font-bold uppercase text-white">Making ideas happen</p>
                </div>
                <span className="hidden sm:block text-[10px] uppercase tracking-[0.18em] text-white/50">Creative · Strategy · Production</span>
              </figcaption>
            </motion.figure>
          </div>
        </div>

        {/* Large Editorial Founder Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {founders.map((founder, i) => (
            <motion.div
              key={founder.name}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: i * 0.2 }}
              className="glass-panel p-6 sm:p-10 rounded-[2.5rem] border border-white/10 hover:border-brand-accent/40 transition-all duration-500 group flex flex-col sm:flex-row gap-8 items-center sm:items-start"
            >
              {/* Large Editorial Portrait */}
              <div className="relative w-56 h-64 sm:w-52 sm:h-72 lg:w-60 lg:h-80 rounded-3xl overflow-hidden flex-shrink-0 shadow-2xl bg-white/5 border border-white/10">
                <Image
                  src={founder.image}
                  alt={`${founder.name}_${founder.role}_at_BrandEx_Media`.replaceAll(" ", "_")}
                  title={`${founder.name}_${founder.role}`.replaceAll(" ", "_")}
                  fill
                  className="object-cover object-top grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                  sizes="300px"
                />
                <div className="absolute inset-0 bg-brand-accent/15 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-background-outer via-transparent to-transparent opacity-60" />
              </div>

              {/* Founder Information */}
              <div className="flex flex-col justify-between h-full text-center sm:text-left flex-1">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono uppercase tracking-widest text-brand-accent font-bold mb-3">
                    {founder.role}
                  </div>
                  <h3 className="font-oswald text-3xl sm:text-4xl font-bold uppercase text-white group-hover:text-brand-accent transition-colors">
                    {founder.name}
                  </h3>
                  <p className="font-mono text-xs text-white/50 uppercase tracking-wider font-medium mb-4">
                    {founder.specialty}
                  </p>
                  <p className="text-sm text-foreground-muted font-light leading-relaxed mb-6">
                    {founder.bio}
                  </p>
                </div>

                {/* Social Links */}
                <div className="flex items-center justify-center sm:justify-start gap-3 pt-4 border-t border-white/10">
                  <a
                    href={founder.linkedin}
                    title={`View ${founder.name} on LinkedIn`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-full bg-white/5 hover:bg-brand-accent hover:text-background-outer text-white/70 border border-white/10 transition-colors"
                    aria-label={`${founder.name} LinkedIn`}
                  >
                    <LinkedinIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={founder.instagram}
                    title={`View ${founder.name} on Instagram`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-full bg-white/5 hover:bg-brand-accent hover:text-background-outer text-white/70 border border-white/10 transition-colors"
                    aria-label={`${founder.name} Instagram`}
                  >
                    <InstagramIcon className="w-4 h-4" />
                  </a>
                  <a
                    href="https://wa.me/919010205771"
                    title={`Connect with ${founder.name} through BrandEx Media`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-auto inline-flex items-center gap-1 text-xs font-oswald uppercase tracking-widest text-brand-accent font-bold hover:text-white transition-colors"
                  >
                    <span>Connect</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
