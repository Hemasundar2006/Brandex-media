"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, CheckCircle2, ChevronDown } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Services() {
  const [activeHoverIndex, setActiveHoverIndex] = useState<number>(0);
  const [mobileExpandedIndex, setMobileExpandedIndex] = useState<number | null>(0);

  const services = [
    {
      num: "01",
      slug: "content-creation",
      title: "Content Creation",
      tagline: "Visual storytelling engineered to stop the scroll and captivate attention.",
      deliverables: ["High-Impact Brand Shoots", "Viral Cinematic Reel Making", "3D & Motion Posters", "Product Styling & Visual Sets"],
      previewImage: "/brandex_media_content_creation.webp",
    },
    {
      num: "02",
      slug: "social-media-management",
      title: "Social Media",
      tagline: "Full-scale channel management and audience acquisition strategies.",
      deliverables: ["Daily Algorithmic Engagement", "Meta Ad Running & Retargeting", "Profile Grid Architecture", "Organic Community Growth"],
      previewImage: "/brandex_media_short_reels.webp",
    },
    {
      num: "03",
      slug: "branding-and-identity",
      title: "Branding & Identity",
      tagline: "Crafting iconic visual languages that elevate market authority.",
      deliverables: ["Brand Identity & Visual System", "High-Converting Brand Creatives", "Typography & Color Architecture", "Comprehensive Brand Guidelines"],
      previewImage: "/brandex_media_brand_identity.webp",
    },
    {
      num: "04",
      slug: "digital-marketing",
      title: "Digital Marketing",
      tagline: "Data-driven performance campaigns that generate measurable revenue.",
      deliverables: ["Full Meta & Google Ads Execution", "Audience Funnel Optimization", "Conversion Rate Optimization", "Transparent ROI Reporting"],
      previewImage: "/brandex_media_product_photography.webp",
    },
    {
      num: "05",
      slug: "influencer-marketing",
      title: "Influencer Marketing",
      tagline: "Connecting your brand with authentic creators who drive sales.",
      deliverables: ["Tiered Creator Curation", "Influencer Account Management", "Campaign Creative Direction", "Tracking & Attribution Analytics"],
      previewImage: "/brandex_media_social_media.webp",
    },
    {
      num: "06",
      slug: "web-development",
      title: "Web Development",
      tagline: "Next.js modern web applications built for blazing speed and conversions.",
      deliverables: ["Custom Next.js & React Architectures", "Modern 2026 Responsive Experiences", "Technical SEO Optimization", "Headless CMS Integration"],
      previewImage: "/web-development-service.jpg",
    },
    {
      num: "07",
      slug: "video-production",
      title: "Production",
      tagline: "Full-scale studio and location cinematography with professional equipment.",
      deliverables: ["Lifestyle & Model Shoots", "Commercial Video Advertisements", "Cinematic Brand Showreels", "Professional Color Grading & Audio"],
      previewImage: "/brandex_media_lifestyle_campaign.webp",
    },
  ];

  return (
    <section className="w-full py-24 md:py-36 bg-[#070A07] relative border-t border-white/10" id="services">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-px bg-brand-accent" />
              <span className="text-[11px] uppercase tracking-[0.22em] text-brand-accent font-semibold">
                Capabilities &amp; Expertise
              </span>
            </div>
            <h2 className="font-oswald text-5xl sm:text-7xl md:text-8xl font-bold text-white uppercase tracking-tight">
              WHAT <span className="text-brand-accent">WE DO</span>
            </h2>
          </div>
          <p className="text-foreground-muted text-base md:text-lg max-w-md font-light leading-relaxed">
            Everything your brand requires to scale under one unified creative roof. We combine high-end aesthetic precision with measurable performance.
          </p>
        </div>

        {/* --- DESKTOP INTERACTIVE SERVICE ROWS --- */}
        <div className="hidden lg:grid grid-cols-12 gap-12 items-start">
          {/* Service Rows Column */}
          <div className="col-span-7 flex flex-col border-t border-white/10">
            {services.map((svc, index) => {
              const isHovered = activeHoverIndex === index;
              return (
                <div
                  key={svc.num}
                  onMouseEnter={() => setActiveHoverIndex(index)}
                  className={`group relative py-7 px-4 border-b border-white/10 transition-all duration-300 cursor-pointer ${
                    isHovered ? "bg-white/[0.04] pl-7" : "hover:bg-white/[0.02]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-6">
                      <span
                        className={`font-oswald text-2xl font-bold tracking-wider transition-colors duration-300 ${
                          isHovered ? "text-brand-accent" : "text-white/30"
                        }`}
                      >
                        {svc.num}
                      </span>
                      <h3
                        className={`font-oswald text-3xl xl:text-4xl font-bold uppercase tracking-wide transition-colors duration-300 ${
                          isHovered ? "text-brand-accent" : "text-white"
                        }`}
                      >
                        {svc.title}
                      </h3>
                    </div>

                    <div className="flex items-center gap-3">
                      <Link
                        href={`/services/${svc.slug}`}
                        title={`Explore ${svc.title} services`}
                        className={`w-11 h-11 rounded-full flex items-center justify-center border transition-all duration-300 ${
                          isHovered
                            ? "bg-brand-accent text-background-outer border-brand-accent shadow-[0_0_20px_rgba(196,232,109,0.4)]"
                            : "border-white/15 text-white/50 group-hover:border-white/40 group-hover:text-white"
                        }`}
                      >
                        <ArrowUpRight className="w-5 h-5" />
                      </Link>
                    </div>
                  </div>

                  {/* Expanded deliverables preview under row */}
                  {isHovered && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="mt-4 pt-2 overflow-hidden"
                    >
                      <p className="text-sm text-white/70 font-light mb-4 max-w-xl">
                        {svc.tagline}
                      </p>
                      <div className="grid grid-cols-2 gap-2.5">
                        {svc.deliverables.map((item, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-xs text-white/80 font-mono">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-accent" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Sticky Visual Preview Column */}
          <div className="col-span-5 sticky top-36">
            <div className="glass-panel p-4 rounded-3xl border border-white/15 shadow-2xl relative overflow-hidden">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-background-center/40">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeHoverIndex}
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={services[activeHoverIndex].previewImage}
                      alt={`${services[activeHoverIndex].title} service by BrandEx Media`}
                      title={`${services[activeHoverIndex].title} service in Andhra Pradesh`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1200px) 50vw, 40vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background-outer via-background-outer/30 to-transparent" />
                  </motion.div>
                </AnimatePresence>

                {/* Overlay Badge */}
                <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-background-outer/85 backdrop-blur-md border border-white/10">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono uppercase tracking-widest text-brand-accent font-bold">
                      SERVICE {services[activeHoverIndex].num}
                    </span>
                    <Link
                      href={`/services/${services[activeHoverIndex].slug}`}
                      title={`Explore ${services[activeHoverIndex].title} services`}
                      className="text-xs font-oswald uppercase tracking-wider text-white hover:text-brand-accent flex items-center gap-1 font-bold"
                    >
                      <span>Explore</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                  <h4 className="font-oswald text-2xl font-bold uppercase text-white mb-1">
                    {services[activeHoverIndex].title}
                  </h4>
                  <p className="text-xs text-white/70 line-clamp-2">
                    {services[activeHoverIndex].tagline}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* --- MOBILE TOUCH-FRIENDLY EXPANDABLE CARDS --- */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:hidden">
          {services.map((svc, index) => {
            const isExpanded = mobileExpandedIndex === index;
            return (
              <div
                key={svc.num}
                className={`glass-panel rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isExpanded ? "border-brand-accent/50 bg-white/[0.06]" : "border-white/10"
                }`}
              >
                <button
                  suppressHydrationWarning
                  onClick={() => setMobileExpandedIndex(isExpanded ? null : index)}
                  aria-expanded={isExpanded}
                  aria-controls={`service-details-${svc.num}`}
                  className="w-full grid grid-cols-[2rem_minmax(0,1fr)_auto] items-center gap-3 px-4 py-5 sm:px-5 text-left min-h-20"
                >
                    <span className="font-mono text-sm font-bold tabular-nums text-brand-accent">
                      {svc.num}
                    </span>
                    <h3 className="min-w-0 font-oswald text-lg sm:text-xl font-bold uppercase leading-tight tracking-tight text-white [overflow-wrap:anywhere]">
                      {svc.title}
                    </h3>
                  <span className="inline-flex max-w-[5.25rem] shrink-0 items-center justify-end gap-1.5 text-[10px] sm:text-xs font-semibold leading-tight text-white/60">
                    {isExpanded ? "Hide details" : "Show details"}
                    <ChevronDown aria-hidden="true" className={`w-5 h-5 text-brand-accent transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`} />
                  </span>
                </button>

                {isExpanded && (
                  <div id={`service-details-${svc.num}`} className="px-5 pb-6 pt-1 border-t border-white/10">
                    <div className="relative aspect-video rounded-xl overflow-hidden mb-4 shadow-lg">
                      <Image
                        src={svc.previewImage}
                        alt={`${svc.title} service by BrandEx Media`}
                        title={`${svc.title} service in Andhra Pradesh`}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <span className="icon-caption mb-4"><span className="status-dot" /> {svc.title} service preview</span>
                    <p className="text-sm text-foreground-muted mb-4 font-light leading-relaxed">
                      {svc.tagline}
                    </p>
                    <ul className="space-y-2 mb-5">
                      {svc.deliverables.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-center gap-2.5 text-xs text-white/80">
                          <CheckCircle2 className="w-4 h-4 text-brand-accent flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={`/services/${svc.slug}`}
                      title={`View ${svc.title} service details`}
                      className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-brand-accent text-background-outer font-oswald text-xs uppercase tracking-widest font-bold"
                    >
                      <span>View Service Details</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
