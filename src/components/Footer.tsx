"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";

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

export default function Footer() {
  const exploreLinks = [
    { name: "Work & Case Studies", href: "/portfolio" },
    { name: "Services", href: "/services" },
    { name: "About Us", href: "/about" },
    { name: "Creator Network", href: "/influencers" },
    { name: "Insights & Articles", href: "/insights" },
    { name: "Growth Packages", href: "/pricing" },
    { name: "Contact", href: "/contact" },
    { name: "FAQ", href: "/faq" },
    { name: "Careers", href: "/careers" },
  ];

  const serviceLinks = [
    { name: "Content Creation", href: "/services/content-creation" },
    { name: "Social Media Marketing", href: "/services/social-media-management" },
    { name: "Branding & Identity", href: "/services/branding-and-identity" },
    { name: "Commercial Production", href: "/services/video-production" },
    { name: "Influencer Marketing", href: "/services/influencer-marketing" },
    { name: "Digital Marketing", href: "/services/digital-marketing" },
    { name: "Web Development", href: "/services/web-development" },
  ];

  return (
    <footer className="w-full bg-[#070A07] border-t border-white/10 pt-16 md:pt-24 pb-8 md:pb-12 px-4 sm:px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 md:pb-20 border-b border-white/10">
          {/* Brand Column (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <Link href="/" title="BrandEx Media home" className="inline-block mb-6">
                <div className="relative w-40 h-11">
                  <Image
                    src="/brandex_media_logo.png"
                    alt="BrandEx Media"
                    title="BrandEx Media digital marketing agency in Andhra Pradesh"
                    fill
                    className="object-contain"
                  />
                </div>
              </Link>
              <p className="font-oswald text-2xl md:text-3xl font-bold uppercase text-white tracking-tight mb-4 max-w-sm leading-tight">
                Creative ideas. Digital experiences. Real growth.
              </p>
              <p className="text-sm text-foreground-muted font-light leading-relaxed max-w-md mb-8">
                BrandEx Media is a modern creative agency and production studio based in IND &amp; USA. We build brands that demand attention.
              </p>
            </div>

            {/* Office & Contact Quick Details */}
            <div className="space-y-3 text-xs text-white/60 font-mono">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-accent flex-shrink-0 mt-0.5" />
                <span className="break-words">4-61-2, Lawsons Bay Colony, Pedda Waltair, Visakhapatnam, Andhra Pradesh 530017</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-brand-accent flex-shrink-0" />
                <span className="break-all">+91 9494835771 / +91 7995138462</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-accent flex-shrink-0" />
                <span className="break-all">teambrandexmedia@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Explore Column (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="text-[11px] uppercase tracking-[0.2em] text-brand-accent font-bold mb-6">
              Explore
            </h4>
            <ul className="space-y-3">
              {exploreLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    title={`Visit ${item.name}`}
                    className="text-sm text-white/70 hover:text-white transition-colors flex items-center gap-1 group"
                  >
                    <span>{item.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-brand-accent transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-[11px] uppercase tracking-[0.2em] text-brand-accent font-bold mb-6">
              Services
            </h4>
            <ul className="space-y-3">
              {serviceLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    title={`Learn about ${item.name}`}
                    className="text-sm text-white/70 hover:text-white transition-colors flex items-center gap-1 group"
                  >
                    <span>{item.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-brand-accent transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Column (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="text-[11px] uppercase tracking-[0.2em] text-brand-accent font-bold mb-6">
              Connect
            </h4>
            <div className="flex flex-col gap-3">
              <a
                href="https://www.instagram.com/brand_exmedia/"
                title="Follow BrandEx Media on Instagram"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-sm text-white/70 hover:text-brand-accent transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
                <span>Instagram</span>
              </a>
              <a
                href="https://www.linkedin.com/company/brandex-media"
                title="Follow BrandEx Media on LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-sm text-white/70 hover:text-brand-accent transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href="https://wa.me/919010205771"
                title="Chat with BrandEx Media on WhatsApp"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-sm text-white/70 hover:text-brand-accent transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>WhatsApp Desk</span>
              </a>
              <a
                href="mailto:teambrandexmedia@gmail.com"
                title="Email BrandEx Media"
                className="flex items-center gap-2.5 text-sm text-white/70 hover:text-brand-accent transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Direct Email</span>
              </a>
            </div>

            {/* Quick Action */}
            <div className="mt-8 p-4 rounded-2xl bg-white/[0.03] border border-white/10">
              <p className="text-xs text-white/70 mb-3 font-light">Have an urgent campaign brief?</p>
              <Link
                href="/contact"
                title="Start a project with BrandEx Media"
                className="inline-flex items-center justify-center w-full py-2.5 rounded-xl bg-brand-accent text-background-outer font-oswald text-xs uppercase tracking-widest font-bold hover:bg-white transition-colors"
              >
                Start a Project →
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50 font-mono">
          <p className="text-center sm:text-left">© 2026 BrandEx Media. All rights reserved. Registered Creative Agency.</p>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <Link href="/privacy-policy" title="Read the BrandEx Media privacy policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" title="Read the BrandEx Media terms and conditions" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link href="/faq" title="BrandEx Media frequently asked questions" className="hover:text-white transition-colors">
              FAQ
            </Link>
            <a href="/sitemap.xml" title="View the BrandEx Media XML sitemap" className="hover:text-white transition-colors">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
