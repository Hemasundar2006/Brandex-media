"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function IntroStatement() {
  const stats = [
    { number: "3+", label: "Years Experience", detail: "Strategic marketing & brand building" },
    { number: "50+", label: "Campaigns Delivered", detail: "Across retail, lifestyle & tech sectors" },
    { number: "10M+", label: "Organic Reach", detail: "Short-form video & targeted impressions" },
    { number: "IND | USA", label: "Global Reach", detail: "Headquartered in Visakhapatnam, serving worldwide" },
  ];

  return (
    <section id="intro-statement" className="relative w-full py-24 md:py-36 bg-[#070A07] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-8"
        >
          <span className="w-6 h-px bg-brand-accent" />
          <span className="text-[11px] uppercase tracking-[0.22em] text-brand-accent font-semibold">
            Creative Philosophy
          </span>
        </motion.div>

        {/* Big Editorial Statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl"
        >
          <h2 className="font-oswald text-[2.1rem] sm:text-5xl md:text-6xl lg:text-7xl xl:text-[84px] font-bold uppercase tracking-tight text-white leading-[1.02] mb-10">
            WE DON&apos;T JUST CREATE CONTENT.{" "}
            <span className="text-brand-accent block mt-1">
              WE CREATE ATTENTION.
            </span>
          </h2>
        </motion.div>

        {/* Editorial Narrative & Link */}
        <div className="grid lg:grid-cols-12 gap-8 items-start mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-8 border-l-2 border-brand-accent pl-5 md:pl-10"
          >
            <p className="text-xl md:text-2xl text-foreground-muted font-light leading-relaxed mb-6">
              In an age of infinite digital scrolling, ordinary is invisible. At BrandEx Media, we fuse deep marketing intelligence with cinematic filmmaking and performance design to build brands that command market authority and captivate audiences.
            </p>
            <p className="text-base md:text-lg text-white/70 font-normal leading-relaxed">
              We provide ambitious founders and enterprises with a unified creative partner—from foundational brand positioning to high-converting video shoots, influencer scaling, and tailored web experiences.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:col-span-4 flex flex-col justify-between h-full bg-[#0C100C] border border-white/10 rounded-2xl p-8"
          >
            <div>
              <span className="text-[11px] uppercase tracking-[0.2em] text-brand-accent font-semibold block mb-3">
                Our Promise
              </span>
              <h3 className="font-oswald text-2xl font-bold uppercase text-white mb-3">
                Zero Generic Solutions. Pure Impact.
              </h3>
              <p className="text-sm text-white/65 leading-relaxed mb-6">
                Every frame shot, every campaign deployed, and every line of code written is engineered to elevate your brand prestige and drive measurable ROI.
              </p>
            </div>
            <Link
              href="/about"
              title="Read the BrandEx Media agency story"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-brand-accent font-bold hover:text-white transition-colors group"
            >
              <span>Read Agency Story</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </motion.div>
        </div>

        {/* Real BrandEx Statistics Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-white/10">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="py-8 sm:px-6 first:sm:pl-0 border-b lg:border-b-0 sm:border-r last:border-r-0 border-white/10 flex flex-col justify-between gap-4"
            >
              <span className="text-[11px] font-mono uppercase tracking-widest text-white/35">0{i + 1}</span>
              <div>
                <p className="font-oswald text-4xl md:text-5xl font-bold text-white tracking-tight mb-1.5">
                  {stat.number}
                </p>
                <p className="text-xs uppercase tracking-[0.16em] text-brand-accent font-bold mb-1">
                  {stat.label}
                </p>
                <p className="text-xs text-white/55 leading-normal">
                  {stat.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
