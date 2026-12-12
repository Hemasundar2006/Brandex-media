"use client";

import { motion } from "framer-motion";
import { Compass, Eye, Layers, TrendingUp } from "lucide-react";
import Link from "next/link";

export default function WhyBrandEx() {
  const pillars = [
    {
      num: "01",
      title: "Strategy First",
      subtitle: "Creative backed by strategic thinking.",
      desc: "We don't create visuals in a vacuum. Before a single shutter clicks or design file is rendered, we dissect your market positioning, competitor blindspots, and buyer psychology to ensure our creative work moves business metrics.",
      icon: <Compass className="w-6 h-6 text-brand-accent" />,
    },
    {
      num: "02",
      title: "Built For Attention",
      subtitle: "Content designed for today's social-first audience.",
      desc: "In an era of sub-second attention spans, standard brand content fails. We engineer cinematic hooks, vertical video dynamics, and high-contrast creative assets tailored precisely to today's algorithmic environments.",
      icon: <Eye className="w-6 h-6 text-brand-accent" />,
    },
    {
      num: "03",
      title: "One Creative Partner",
      subtitle: "Strategy → Creation → Digital → Amplification.",
      desc: "Stop coordinating between disconnected freelancers and fragmented agencies. BrandEx unites brand directors, filmmakers, performance media buyers, and developers into one cohesive execution powerhouse.",
      icon: <Layers className="w-6 h-6 text-brand-accent" />,
    },
    {
      num: "04",
      title: "Results Matter",
      subtitle: "Creative should contribute to measurable business growth.",
      desc: "Aesthetics without conversions is art; with conversions, it's agency excellence. We obsess over organic reach, follower retention, lead acquisition costs, and tangible commercial return on investment.",
      icon: <TrendingUp className="w-6 h-6 text-brand-accent" />,
    },
  ];

  return (
    <section className="w-full py-24 md:py-36 bg-[#070A07] relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 md:mb-20">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-6 h-px bg-brand-accent" />
            <span className="text-[11px] uppercase tracking-[0.22em] text-brand-accent font-semibold">
              The Competitive Edge
            </span>
          </div>
          <h2 className="font-oswald text-5xl sm:text-7xl md:text-8xl font-bold text-white uppercase tracking-tight mb-6">
            WHY <span className="text-brand-accent">BRANDEX?</span>
          </h2>
          <p className="text-foreground-muted text-lg md:text-xl font-light leading-relaxed">
            We bridge the gap between creative visual artistry and aggressive digital commercial growth.
          </p>
        </div>

        {/* 4 Major Selling Pillars Architectural Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-white/10">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-8 md:p-12 border-r border-b border-white/10 bg-[#0A0D0A] hover:bg-[#0E130E] transition-colors duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-8 pb-5 border-b border-white/10">
                  <span className="text-xs font-mono uppercase tracking-[0.2em] text-white/45 font-semibold">
                    {pillar.num}
                  </span>
                  <div className="text-brand-accent">
                    {pillar.icon}
                  </div>
                </div>

                <h3 className="font-oswald text-3xl md:text-4xl font-bold uppercase text-white mb-2 group-hover:text-brand-accent transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-xs uppercase tracking-[0.16em] text-brand-accent/90 font-semibold mb-4">
                  {pillar.subtitle}
                </p>
                <p className="text-sm md:text-base text-white/65 font-light leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Callout Banner */}
        <div className="mt-12 p-6 sm:p-8 md:p-10 rounded-2xl bg-[#0C100C] border border-white/15 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <h4 className="font-oswald text-2xl md:text-3xl font-bold uppercase text-white mb-2">
              Ready to elevate your brand to the next level?
            </h4>
            <p className="text-sm md:text-base text-white/70 font-light">
              Explore our transparent growth packages or schedule an introductory strategy call.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto flex-shrink-0">
            <Link
              href="/pricing"
              title="View BrandEx Media growth packages"
              className="px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white font-oswald text-xs uppercase tracking-widest font-bold transition-all text-center"
            >
              View Packages
            </Link>
            <Link
              href="/contact"
              title="Start a conversation with BrandEx Media"
              className="px-6 py-3.5 rounded-full bg-brand-accent text-background-outer font-oswald text-xs uppercase tracking-widest font-bold hover:bg-white transition-all shadow-[0_0_20px_rgba(196,232,109,0.3)] text-center"
            >
              Start Conversation →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
