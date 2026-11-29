"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Play,
  Send,
} from "lucide-react";

const realMetrics = [
  { target: 3, suffix: "+", label: "Years Experience" },
  { target: 50, suffix: "+", label: "Campaigns Delivered" },
  { target: 10, suffix: "M+", label: "Organic Reach" },
  { target: 1.6, suffix: "M+", decimals: 1, label: "Shivanna Milestone" },
];

const mainPillars = [
  {
    num: "01",
    slug: "digital-marketing",
    title: "Digital Marketing",
    subtitle: "Growth & ROI",
    desc: "Data-driven Meta & Google Ads execution, audience funnel optimization, and transparent ROI reporting.",
    image: "/IMG_2201.JPG.jpeg",
  },
  {
    num: "02",
    slug: "event-management",
    title: "Event Management",
    subtitle: "Live & Launches",
    desc: "End-to-end brand launches, creator summits, stage production, and live event coverage.",
    image: "/Screenshot 2026-07-15 223727.png",
  },
  {
    num: "03",
    slug: "production-studio",
    title: "Production Studio",
    subtitle: "Cinema Gear",
    desc: "Full-scale studio and location cinematography—lifestyle & model shoots, commercial ads, and color grading.",
    image: "/Screenshot 2026-07-15 223705.png",
  },
];

const specializedServices = [
  { num: "04", slug: "content-creation", title: "Content Creation", tag: "Visual Craft" },
  { num: "05", slug: "social-media-management", title: "Social Media Marketing", tag: "Organic Scale" },
  { num: "06", slug: "branding-and-identity", title: "Branding & Identity", tag: "Brand Systems" },
  { num: "07", slug: "influencer-marketing", title: "Influencer Marketing", tag: "Creator Ops" },
  { num: "08", slug: "web-development", title: "Web Development", tag: "Next.js & SEO" },
  { num: "09", slug: "shivanna-creator-campaigns", title: "Shivanna Creator Campaigns", tag: "1.6M+ Reach" },
  { num: "10", slug: "ishak-sinka-music-video-production", title: "Ishak Sinka & Music Video Production", tag: "Sinka Studios" },
  { num: "11", slug: "reels-and-short-form-video", title: "Reels & Short-Form Video", tag: "10M+ Views" },
  { num: "12", slug: "performance-ads", title: "Performance Ads (Meta & Google)", tag: "Paid Media" },
];

const allBookingServices = [
  ...mainPillars.map((p) => p.title),
  ...specializedServices.map((s) => s.title),
];

const brandLogos = [
  { src: "/Screenshot 2026-07-09 010405.png", name: "Brand Partner 01" },
  { src: "/Screenshot 2026-07-09 010419.png", name: "Brand Partner 02" },
  { src: "/Screenshot 2026-07-09 010425.png", name: "Brand Partner 03" },
  { src: "/Screenshot 2026-07-09 010441.png", name: "Brand Partner 04" },
  { src: "/Screenshot 2026-07-09 010448.png", name: "Brand Partner 05" },
  { src: "/Screenshot 2026-07-09 010528.png", name: "Brand Partner 06" },
  { src: "/Screenshot 2026-07-09 010539.png", name: "Brand Partner 07" },
  { src: "/Screenshot 2026-07-09 010556.png", name: "Brand Partner 08" },
  { src: "/Screenshot 2026-07-09 010711.png", name: "Brand Partner 09" },
  { src: "/Screenshot 2026-07-09 010722.png", name: "Brand Partner 10" },
];

type WorkFilter = "ALL" | "CREATORS" | "PRODUCTION" | "BRANDING";

const portfolioWorks: {
  title: string;
  category: Exclude<WorkFilter, "ALL">;
  subtitle: string;
  desc: string;
  image?: string;
  imageClass?: string;
  video?: string;
  metric: string;
  href: string;
  external?: string;
}[] = [
  {
    title: "Shivanna 1.6M Milestone",
    category: "CREATORS",
    subtitle: "Shivanna x BrandEx Media · Mega Creator",
    desc: "Mass regional reach and viral celebration milestone commanding millions of active engagements.",
    image: "/influencers/shivanna-1-6m.jpeg",
    imageClass: "object-top",
    metric: "1.6M+ Milestone",
    href: "/portfolio/creator-influencer-management",
    external: "https://www.instagram.com/royal_mech_ramana/",
  },
  {
    title: "Gaalishwasam Bandhamalle",
    category: "CREATORS",
    subtitle: "Ishak Sinka · BrandEx Media & Sinka Studios",
    desc: "Official cinema music video starring Ishak Sinka, Nekkanti Divya, and Allari Apsara.",
    image: "/influencers/music-video-brandex.jpeg",
    imageClass: "object-top",
    metric: "Official Studio Release",
    href: "/portfolio/brandex-music-video-production",
    external: "https://www.instagram.com/ishaksinka/",
  },
  {
    title: "Commercial Film Showreel",
    category: "PRODUCTION",
    subtitle: "BrandEx Production Studio",
    desc: "High-octane commercial cinematography, sound design, and narrative brand storytelling.",
    video: "/IMG_0785.MP4",
    metric: "Cinema Showreel",
    href: "/portfolio/showreel-commercial",
  },
  {
    title: "Editorial Product Showcase",
    category: "PRODUCTION",
    subtitle: "Luxury Consumer Brand",
    desc: "Macro studio cinematography and precision directional lighting highlighting tactile physical luxury.",
    image: "/Screenshot 2026-07-15 223711.png",
    metric: "3.2M+ Organic Reach",
    href: "/portfolio/product-shoot",
  },
  {
    title: "Premium Poster & Brand Visuals",
    category: "BRANDING",
    subtitle: "BrandEx Campaign Series",
    desc: "High-contrast graphic architecture designed to command immediate attention and category authority.",
    image: "/Screenshot 2026-07-15 223705.png",
    metric: "+180% Engagement",
    href: "/portfolio/premium-posters",
  },
  {
    title: "Next.js Digital Experience",
    category: "BRANDING",
    subtitle: "BrandEx Web Engineering",
    desc: "Sub-second load times, fluid micro-interactions, and conversion-optimized visual architecture.",
    image: "/IMG_7020.PNG",
    metric: "100 Performance",
    href: "/portfolio/custom-web-platform",
  },
];

const timeSlots = [
  "10:00 AM",
  "11:30 AM",
  "02:00 PM",
  "04:00 PM",
  "06:00 PM",
  "07:30 PM",
];

function AnimatedCounter({
  target,
  suffix,
  decimals = 0,
}: {
  target: number;
  suffix: string;
  decimals?: number;
}) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    const duration = 1100;
    const start = performance.now();
    let frameId: number;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(target * eased);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [target]);

  return (
    <span>
      {decimals > 0 ? val.toFixed(decimals) : Math.round(val)}
      {suffix}
    </span>
  );
}

export default function PortfolioShowcase() {
  const [workFilter, setWorkFilter] = useState<WorkFilter>("ALL");
  const [selectedServices, setSelectedServices] = useState<string[]>([
    "Digital Marketing",
  ]);
  const [bookingDate, setBookingDate] = useState("");
  const [bookingTime, setBookingTime] = useState("11:30 AM");
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [projectNotes, setProjectNotes] = useState("");
  const [demoBooked, setDemoBooked] = useState(false);

  const toggleService = (title: string) => {
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((s) => s !== title) : [...prev, title]
    );
  };

  const buildWhatsAppUrl = () => {
    const servicesText =
      selectedServices.length > 0 ? selectedServices.join(", ") : "General Enquiry";
    const lines = [
      "*BrandEx Media — Demo & Service Booking*",
      `Name: ${clientName || "Not provided"}`,
      `Phone: ${clientPhone || "Not provided"}`,
      `Email: ${clientEmail || "Not provided"}`,
      `Selected Services: ${servicesText}`,
      `Preferred Date: ${bookingDate || "Flexible"}`,
      `Preferred Time: ${bookingTime || "Flexible"}`,
      projectNotes ? `Brief: ${projectNotes}` : "",
    ].filter(Boolean);
    return `https://wa.me/919010205771?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  const handleBookDemo = (e: React.FormEvent) => {
    e.preventDefault();
    setDemoBooked(true);
    window.open(buildWhatsAppUrl(), "_blank", "noopener,noreferrer");
  };

  const filteredWorks =
    workFilter === "ALL"
      ? portfolioWorks
      : portfolioWorks.filter((w) => w.category === workFilter);

  return (
    <div className="w-full bg-[#050705] text-[#F5F5F0]">
      {/* 1. PREMIUM BLACK-TO-EMERALD GRADIENT HERO */}
      <section
        id="home"
        className="w-full min-h-[100svh] flex flex-col justify-between border-b border-white/10 bg-[#050705] relative overflow-hidden"
      >
        <div
          className="relative flex-1 flex flex-col justify-center px-4 sm:px-10 md:px-16 pt-24 pb-10 sm:pt-28 sm:pb-16 md:pb-20 overflow-hidden"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 32%, rgba(27, 122, 77, 0.42) 0%, rgba(15, 81, 50, 0.28) 42%, rgba(5, 7, 5, 0.98) 85%), linear-gradient(180deg, #040605 0%, #07190F 50%, #050705 100%)",
          }}
        >
          <motion.div
            aria-hidden="true"
            animate={{ opacity: [0.25, 0.45, 0.25], scale: [1, 1.06, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(85vw,780px)] h-[280px] sm:h-[360px] rounded-full bg-[#1B7A4D]/25 blur-[120px]"
          />

          <div className="w-full max-w-5xl mx-auto my-auto text-center flex flex-col items-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex flex-wrap items-center justify-center gap-x-2.5 sm:gap-x-4 gap-y-1.5 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-2xl sm:rounded-full bg-black/50 border border-white/15 backdrop-blur-md mb-6 sm:mb-8 max-w-full"
            >
              {mainPillars.map((item, idx) => (
                <span key={item.title} className="inline-flex items-center gap-2.5 sm:gap-4">
                  <a
                    href="#service"
                    className="text-[10px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.18em] text-brand-accent hover:text-white transition-colors font-semibold whitespace-nowrap"
                  >
                    {item.title}
                  </a>
                  {idx < mainPillars.length - 1 && (
                    <span className="w-1 h-1 rounded-full bg-white/30" />
                  )}
                </span>
              ))}
            </motion.div>

            <div className="overflow-hidden mb-4 sm:mb-5">
              <motion.h1
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="font-oswald text-[2.85rem] sm:text-7xl md:text-8xl lg:text-[124px] font-bold uppercase leading-[0.88] tracking-tight text-white"
              >
                BRANDEX <span className="text-brand-accent">MEDIA</span>
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="font-oswald text-lg sm:text-3xl uppercase tracking-[0.06em] sm:tracking-[0.08em] text-white/95 mb-2.5 sm:mb-3"
            >
              Building brands. Creating stories.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs sm:text-sm text-white/70 leading-relaxed max-w-xl mb-7 sm:mb-10 px-2"
            >
              Creative Agency, Event Management &amp; Production Studio based in Visakhapatnam &amp; serving IND &amp; USA.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto max-w-xs sm:max-w-none"
            >
              <a
                href="#book-demo"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-brand-accent text-[#050705] text-xs font-bold uppercase tracking-[0.16em] hover:bg-white transition-colors"
              >
                <span>Book a Demo</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-black/40 border border-white/25 text-white text-xs font-semibold uppercase tracking-[0.14em] hover:border-brand-accent hover:text-brand-accent transition-colors"
              >
                <span>Let&apos;s connect</span>
              </a>
            </motion.div>
          </div>
        </div>

        {/* Docked Full-Width Dark Metrics Strip */}
        <div className="w-full bg-[#070A07] border-t border-white/10 px-4 sm:px-10 md:px-16 py-5 sm:py-7">
          <div className="max-w-[1440px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-0 md:divide-x divide-white/10">
            {realMetrics.map((m) => (
              <div
                key={m.label}
                className="py-3 px-3 sm:py-0 sm:px-4 text-center rounded-xl md:rounded-none bg-[#0C110D] md:bg-transparent border md:border-0 border-white/10"
              >
                <p className="font-oswald text-2xl sm:text-4xl font-bold text-white">
                  <AnimatedCounter
                    target={m.target}
                    suffix={m.suffix}
                    decimals={m.decimals}
                  />
                </p>
                <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.16em] text-white/55 mt-1">
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. SERVICES: 3 MAIN PILLARS + COMPACT SPECIALIZED CAPABILITIES */}
      <section
        id="service"
        className="w-full py-14 sm:py-20 md:py-28 px-4 sm:px-6 border-b border-white/10 bg-gradient-to-b from-[#050705] via-[#080F0A] to-[#050705]"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-12 gap-4">
            <div>
              <span className="text-[11px] uppercase tracking-[0.22em] text-brand-accent font-semibold block mb-2">
                Core Pillars
              </span>
              <h2 className="font-oswald text-4xl sm:text-6xl font-bold uppercase text-white tracking-tight">
                What We <span className="text-brand-accent">Do.</span>
              </h2>
            </div>
            <p className="text-sm sm:text-base text-white/60 max-w-md font-light">
              Three flagship studio divisions backed by specialized creative, creator, and performance disciplines.
            </p>
          </div>

          {/* 3 Main Pillars — Visual Bento Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 mb-10 sm:mb-14">
            {mainPillars.map((pillar, idx) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.55, delay: idx * 0.16, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link
                  href={`/services/${pillar.slug}`}
                  className="group relative block h-[280px] sm:h-[360px] lg:h-[400px] rounded-2xl overflow-hidden border border-white/15 hover:border-brand-accent/60 transition-colors bg-[#0B100C]"
                >
                  <Image
                    src={pillar.image}
                    alt={pillar.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out opacity-75 group-hover:opacity-90"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050705] via-[#050705]/70 to-transparent" />

                  <div className="relative z-10 h-full p-5 sm:p-7 flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-brand-accent font-bold">
                        {pillar.num}
                      </span>
                      <span className="text-[10px] uppercase tracking-[0.18em] px-3 py-1 rounded-full bg-black/60 border border-white/15 text-white/90">
                        {pillar.subtitle}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-oswald text-2xl sm:text-3xl font-bold uppercase text-white group-hover:text-brand-accent transition-colors mb-1.5">
                        {pillar.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-white/75 font-light leading-relaxed mb-3 line-clamp-2">
                        {pillar.desc}
                      </p>
                      <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-brand-accent font-bold">
                        <span>Explore Pillar</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Compact Specialized Capabilities (Zero Mobile Scroll Bloat) */}
          <div className="pt-8 border-t border-white/10">
            <div className="flex items-center justify-between mb-5">
              <span className="text-[11px] uppercase tracking-[0.2em] text-white/60 font-semibold">
                More Capabilities &amp; Collaborations
              </span>
              <Link
                href="/services"
                className="text-[11px] uppercase tracking-[0.16em] text-brand-accent font-bold hover:text-white transition-colors inline-flex items-center gap-1"
              >
                <span>All Services</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3">
              {specializedServices.map((svc, idx) => (
                <motion.div
                  key={svc.title}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    href={`/services/${svc.slug}`}
                    className="group flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl bg-[#0B100C] border border-white/10 hover:border-brand-accent/50 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-[11px] font-mono text-brand-accent font-bold whitespace-nowrap">
                        {svc.num}
                      </span>
                      <span className="font-oswald text-base sm:text-lg uppercase text-white group-hover:text-brand-accent transition-colors truncate">
                        {svc.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="hidden sm:inline-block text-[10px] uppercase tracking-wider text-white/45">
                        {svc.tag}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-brand-accent transition-colors" />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. CONTACT & BOOK A DEMO FORM (Directly after Services) */}
      <section
        id="book-demo"
        className="w-full py-14 sm:py-20 md:py-28 px-4 sm:px-6 border-b border-white/10 bg-[#070A07]"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Direct Channels + Logo */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div>
              <span className="text-[11px] uppercase tracking-[0.22em] text-brand-accent font-semibold block mb-2">
                Book a Demo
              </span>
              <h2 className="font-oswald text-4xl sm:text-6xl font-bold uppercase text-white mb-4 leading-[0.95]">
                Let&apos;s <span className="text-brand-accent">Connect</span>
              </h2>
              <p className="text-sm sm:text-base text-white/65 font-light leading-relaxed mb-7">
                Select the services you need, pick a date and time, and book a demo or send the brief straight to our WhatsApp desk.
              </p>

              <div className="space-y-3 mb-8 lg:mb-0">
                <a
                  href="mailto:teambrandexmedia@gmail.com"
                  className="p-4 rounded-xl bg-[#0D120E] border border-white/12 hover:border-brand-accent/40 transition-colors flex items-center gap-4"
                >
                  <Mail className="w-4 h-4 text-brand-accent flex-shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-white">Connect Through Mail</p>
                    <p className="text-xs font-mono text-white/60 truncate">teambrandexmedia@gmail.com</p>
                  </div>
                </a>

                <a
                  href="https://wa.me/919010205771"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-[#0D120E] border border-white/12 hover:border-brand-accent/40 transition-colors flex items-center gap-4"
                >
                  <MessageSquare className="w-4 h-4 text-brand-accent flex-shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-white">WhatsApp Desk</p>
                    <p className="text-xs font-mono text-white/60 truncate">+91 9010205771 / +91 9494835771</p>
                  </div>
                </a>

                <div className="p-4 rounded-xl bg-[#0D120E] border border-white/12 flex items-center gap-4">
                  <MapPin className="w-4 h-4 text-brand-accent flex-shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-white">Visakhapatnam Studio</p>
                    <p className="text-xs text-white/60">Lawsons Bay Colony, Pedda Waltair, Vizag 530017</p>
                  </div>
                </div>
              </div>
            </div>

            {/* BrandEx Logo */}
            <div className="pt-6 mt-8 border-t border-white/10 flex items-center justify-between gap-4">
              <div className="relative w-28 h-8">
                <Image
                  src="/IMG_6459.PNG"
                  alt="BrandEx Media Logo"
                  fill
                  className="object-contain object-left"
                />
              </div>
              <span className="text-xs font-mono uppercase tracking-widest text-white/45">
                IND · USA
              </span>
            </div>
          </motion.div>

          {/* Right Column: Interactive Service + Date/Time + WhatsApp Form */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.55, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 bg-[#0D120E] border border-white/12 rounded-2xl p-5 sm:p-8 lg:p-10 flex flex-col justify-between"
          >
            <form onSubmit={handleBookDemo} className="space-y-5">
              <div>
                <label className="text-xs uppercase tracking-[0.18em] text-brand-accent font-bold block mb-3">
                  Select Services
                </label>
                <div className="flex flex-wrap gap-2 p-3.5 rounded-xl bg-[#050705]/70 border border-white/10">
                  {allBookingServices.map((title) => {
                    const active = selectedServices.includes(title);
                    return (
                      <button
                        key={title}
                        type="button"
                        onClick={() => toggleService(title)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-medium border transition-colors cursor-pointer ${
                          active
                            ? "bg-brand-accent text-[#050705] border-brand-accent font-bold"
                            : "bg-[#0D120E] text-white/75 border-white/15 hover:border-brand-accent/50"
                        }`}
                      >
                        {active && <Check className="w-3.5 h-3.5 flex-shrink-0" />}
                        <span>{title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="demo-date"
                    className="flex items-center gap-1.5 h-5 text-xs uppercase tracking-wider text-white/70 font-semibold mb-2"
                  >
                    <Calendar className="w-3.5 h-3.5 text-brand-accent" />
                    <span>Preferred Date</span>
                  </label>
                  <input
                    id="demo-date"
                    type="date"
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    required
                    className="w-full h-12 px-4 rounded-xl bg-[#050705] border border-white/15 text-base sm:text-sm text-white focus:border-brand-accent focus:outline-none [color-scheme:dark]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="demo-time"
                    className="flex items-center gap-1.5 h-5 text-xs uppercase tracking-wider text-white/70 font-semibold mb-2"
                  >
                    <Clock className="w-3.5 h-3.5 text-brand-accent" />
                    <span>Preferred Time</span>
                  </label>
                  <select
                    id="demo-time"
                    value={bookingTime}
                    onChange={(e) => setBookingTime(e.target.value)}
                    className="w-full h-12 px-4 rounded-xl bg-[#050705] border border-white/15 text-base sm:text-sm text-white focus:border-brand-accent focus:outline-none"
                  >
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot} IST
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="demo-name" className="flex items-center h-5 text-xs uppercase tracking-wider text-white/70 font-semibold mb-2">
                    Your Name *
                  </label>
                  <input
                    id="demo-name"
                    type="text"
                    required
                    placeholder="Full name"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="w-full h-12 px-4 rounded-xl bg-[#050705] border border-white/15 text-base sm:text-sm text-white focus:border-brand-accent focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="demo-phone" className="flex items-center h-5 text-xs uppercase tracking-wider text-white/70 font-semibold mb-2">
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="demo-phone"
                    type="tel"
                    required
                    placeholder="+91 90000 00000"
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    className="w-full h-12 px-4 rounded-xl bg-[#050705] border border-white/15 text-base sm:text-sm text-white focus:border-brand-accent focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="demo-email" className="flex items-center h-5 text-xs uppercase tracking-wider text-white/70 font-semibold mb-2">
                  Email Address
                </label>
                <input
                  id="demo-email"
                  type="email"
                  placeholder="you@brand.com"
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  className="w-full h-12 px-4 rounded-xl bg-[#050705] border border-white/15 text-base sm:text-sm text-white focus:border-brand-accent focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="demo-notes" className="flex items-center h-5 text-xs uppercase tracking-wider text-white/70 font-semibold mb-2">
                  Project Details
                </label>
                <textarea
                  id="demo-notes"
                  rows={3}
                  placeholder="Tell us about your brand, campaign goals, or creator collaboration..."
                  value={projectNotes}
                  onChange={(e) => setProjectNotes(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#050705] border border-white/15 text-base sm:text-sm text-white focus:border-brand-accent focus:outline-none resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <button
                  type="submit"
                  className="w-full min-h-[52px] inline-flex items-center justify-center gap-2.5 px-6 rounded-full bg-brand-accent text-[#050705] font-oswald text-sm uppercase tracking-widest font-bold hover:bg-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Book a Demo</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[52px] inline-flex items-center justify-center gap-2.5 px-6 rounded-full border border-brand-accent/50 text-brand-accent font-oswald text-sm uppercase tracking-widest font-bold hover:bg-brand-accent hover:text-[#050705] transition-colors whitespace-nowrap"
                >
                  <Send className="w-4 h-4" />
                  <span>Send to WhatsApp</span>
                </a>
              </div>

              {demoBooked && (
                <div className="p-4 rounded-xl bg-[#1B7A4D]/20 border border-brand-accent/40 text-xs text-white/90">
                  Demo request prepared for <strong>{bookingDate || "your chosen date"}</strong> at{" "}
                  <strong>{bookingTime}</strong>. If WhatsApp did not open automatically, click Send to WhatsApp.
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </section>

      {/* 4. BRANDS WE WORKED WITH */}
      <section className="w-full py-14 sm:py-20 md:py-24 px-4 sm:px-6 border-b border-white/10 bg-[#050705]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-[11px] uppercase tracking-[0.22em] text-brand-accent font-semibold block mb-2">
                Client Trust
              </span>
              <h2 className="font-oswald text-4xl sm:text-6xl font-bold uppercase text-white tracking-tight">
                Brands We <span className="text-brand-accent">Worked With.</span>
              </h2>
            </div>
            <p className="text-sm text-white/60 max-w-md font-light">
              Ambitious consumer, lifestyle, hospitality, and tech brands we have partnered with across India and the USA.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
            {brandLogos.map((brand, idx) => (
              <motion.div
                key={brand.src}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.42, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
                className="group p-4 sm:p-6 rounded-2xl bg-[#0D120E] border border-white/10 hover:border-brand-accent/45 transition-colors flex items-center justify-center h-24 sm:h-28"
              >
                <div className="relative w-full h-12 sm:h-14 md:grayscale md:opacity-75 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300">
                  <Image
                    src={brand.src}
                    alt={brand.name}
                    fill
                    className="object-contain"
                    sizes="180px"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. OUR WORK (Shivanna, Ishak Sinka & Selected Case Studies) */}
      <section
        id="collaborations"
        className="w-full py-14 sm:py-20 md:py-28 px-4 sm:px-6 bg-[#070A07]"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
            <div>
              <span className="text-[11px] uppercase tracking-[0.22em] text-brand-accent font-semibold block mb-2">
                Selected Case Studies
              </span>
              <h2 className="font-oswald text-4xl sm:text-6xl font-bold uppercase text-white tracking-tight">
                Our <span className="text-brand-accent">Work.</span>
              </h2>
            </div>

            {/* Clean Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {(["ALL", "CREATORS", "PRODUCTION", "BRANDING"] as WorkFilter[]).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setWorkFilter(cat)}
                  className={`px-4 py-2 rounded-full text-[11px] font-oswald uppercase tracking-wider font-bold border transition-colors cursor-pointer ${
                    workFilter === cat
                      ? "bg-brand-accent text-[#050705] border-brand-accent"
                      : "bg-[#0D120E] text-white/70 border-white/12 hover:border-brand-accent/50"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredWorks.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.55, delay: idx * 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="group rounded-2xl overflow-hidden bg-[#0D120E] border border-white/12 hover:border-brand-accent/50 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#050705]">
                    {item.video ? (
                      <>
                        <video
                          src={item.video}
                          autoPlay
                          muted
                          loop
                          playsInline
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <span className="absolute top-3.5 left-3.5 p-2 rounded-full bg-black/75 border border-white/15 text-brand-accent">
                          <Play className="w-3.5 h-3.5 fill-current" />
                        </span>
                      </>
                    ) : (
                      <Image
                        src={item.image || "/IMG_2201.JPG.jpeg"}
                        alt={item.title}
                        fill
                        className={`object-cover ${item.imageClass || "object-center"} group-hover:scale-105 transition-transform duration-700 ease-out`}
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D120E] via-transparent to-transparent opacity-65" />
                    <span className="absolute top-3.5 right-3.5 px-3 py-1 rounded-full bg-black/80 border border-brand-accent/40 text-[10px] font-mono text-brand-accent font-bold">
                      {item.metric}
                    </span>
                  </div>

                  <div className="p-5 sm:p-6">
                    <p className="text-[10px] uppercase tracking-[0.16em] text-brand-accent font-semibold mb-1.5">
                      {item.subtitle}
                    </p>
                    <h3 className="font-oswald text-2xl font-bold uppercase text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-white/65 font-light leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-brand-accent font-bold hover:text-white transition-colors"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                  {item.external && (
                    <a
                      href={item.external}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] uppercase tracking-[0.14em] text-white/65 hover:text-brand-accent transition-colors inline-flex items-center gap-1"
                    >
                      <span>Instagram</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
