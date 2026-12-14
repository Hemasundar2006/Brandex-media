"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Menu, X, ArrowUpRight, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 25,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Lock/unlock body scroll when mobile menu opens/closes
  useEffect(() => {
    if (menuOpen) {
      document.body.classList.add("menu-open");
    } else {
      document.body.classList.remove("menu-open");
    }
    return () => {
      document.body.classList.remove("menu-open");
    };
  }, [menuOpen]);

  // Close menu on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuOpen) setMenuOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const navLinks = [
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Works", path: "/portfolio" },
    { name: "FAQ", path: "/faq" },
    { name: "Book Demo", path: "/contact" },
  ];

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? "bg-[#070A07]/95 border-b border-white/10 py-3.5 backdrop-blur-md"
            : "bg-transparent py-5"
        }`}
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 md:px-16 flex items-center justify-between">
          {/* BrandEx Logo */}
          <Link href="/" title="BrandEx Media Home" className="inline-flex flex-col items-end group cursor-pointer">
            <div className="relative w-28 h-7 md:w-32 md:h-8 flex items-center">
              <Image
                src="/brandex_media_logo.png"
                alt="BrandEx Media"
                title="BrandEx Media digital marketing agency"
                fill
                priority
                className="object-contain object-left transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 768px) 112px, 144px"
              />
            </div>
            <span className="text-[7px] md:text-[7.5px] font-mono uppercase tracking-[0.2em] text-brand-accent/90 font-semibold leading-none mt-0.5 pr-1">
              IND | USA
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav
            className="hidden md:flex items-center gap-8"
            aria-label="Primary navigation"
          >
            {navLinks.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.name}
                  href={item.path}
                title={`Visit ${item.name} page`}
                  className={`relative text-[11px] uppercase tracking-[.18em] font-semibold transition-colors py-1 ${
                    isActive ? "text-brand-accent" : "text-white/85 hover:text-brand-accent"
                  }`}
                  aria-current={isActive ? "page" : undefined}
                >
                  <span>{item.name}</span>
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute -bottom-0.5 left-0 right-0 h-px bg-brand-accent"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Hamburger Toggle */}
          <button
            suppressHydrationWarning
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden relative z-50 inline-flex items-center gap-2 px-3 py-2 text-white hover:text-brand-accent transition-colors rounded-lg border border-white/15 bg-[#070A07]/60"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <X aria-hidden="true" className="w-5 h-5 text-brand-accent" /> : <Menu aria-hidden="true" className="w-5 h-5" />}
            <span className="text-[11px] font-semibold uppercase tracking-[.12em]">{menuOpen ? "Close" : "Menu"}</span>
          </button>
        </div>

        {/* Thin Scroll Progress Bar directly under the Header */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-white/[0.04] overflow-hidden pointer-events-none">
          <motion.div
            className="h-full bg-brand-accent origin-left"
            style={{ scaleX }}
          />
        </div>
      </motion.header>

      {/* Full-Screen Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            className="fixed inset-0 z-40 bg-[#070A07]/98 backdrop-blur-xl flex flex-col justify-between px-6 sm:px-8 pt-24 pb-8 md:hidden overflow-y-auto"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex flex-col gap-5">
              <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
                {navLinks.map((item, i) => {
                  const isActive = pathname === item.path;
                  return (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, x: -25 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * i, duration: 0.4 }}
                    >
                      <Link
                        href={item.path}
                        title={`Visit ${item.name} page`}
                        className={`flex items-center justify-between text-3xl sm:text-4xl font-oswald uppercase tracking-tight transition-colors px-4 py-5 rounded-2xl border-b border-white/10 min-h-[72px] ${isActive ? "text-brand-accent font-bold bg-white/[0.04]" : "text-white/80 hover:text-white hover:bg-white/[0.03]"
                          }`}
                        onClick={() => setMenuOpen(false)}
                        aria-current={isActive ? "page" : undefined}
                      >
                        <span>{item.name}</span>
                        <ArrowUpRight className={`w-6 h-6 flex-shrink-0 ${isActive ? "text-brand-accent" : "text-white/30"}`} />
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>
            </div>

            <div className="mt-8 pt-7 border-t border-white/10 flex flex-col gap-5">
              <Link
                href="/contact"
                title="Start a project with BrandEx Media"
                onClick={() => setMenuOpen(false)}
                className="w-full px-6 py-5 rounded-2xl bg-brand-accent text-background-outer font-oswald text-base uppercase tracking-widest font-bold flex items-center justify-center gap-3 shadow-[0_10px_30px_rgba(196,232,109,0.3)] min-h-[64px]"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <div className="flex flex-col sm:flex-row sm:justify-between items-start sm:items-center gap-2 px-1 text-xs text-white/50 font-mono">
                <span className="break-all">teambrandexmedia@gmail.com</span>
                <span>IND | USA</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
