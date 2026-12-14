import Hero from "@/components/Hero";
import IntroStatement from "@/components/IntroStatement";
import Services from "@/components/Services";
import Work from "@/components/Work";
import TrustedBy from "@/components/TrustedBy";
import WhyBrandEx from "@/components/WhyBrandEx";
import Steps from "@/components/Steps";
import SocialFeed from "@/components/SocialFeed";
import Team from "@/components/Team";
import TestimonialsSection from "@/components/TestimonialsSection";
import InsightsPreview from "@/components/InsightsPreview";
import ContactForm from "@/components/ContactForm";
import { MapPin, Mail, Phone } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Digital Marketing Agency in Andhra Pradesh, India",
  description:
    "Grow with BrandEx Media, a digital marketing agency in Andhra Pradesh offering content creation, short reels, social media marketing, paid campaigns and brand strategy across India.",
  keywords: [
    "content creation",
    "short reels",
    "marketing",
    "digital marketing",
    "digital marketing in Andhra Pradesh",
    "best digital marketing agency in India",
    "popular marketing agency",
    "top 5 digital marketing agency",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Digital Marketing Agency in Andhra Pradesh | BrandEx Media",
    description:
      "Content creation, short reels and performance-led digital marketing for brands in Andhra Pradesh and across India.",
    url: "/",
  },
};

export default function Home() {
  return (
    <main id="main-content" className="w-full overflow-x-hidden">
      {/* 1. Cinematic Hero Section */}
      <Hero />

      {/* 3. Brand Statement & Real Metrics */}
      <IntroStatement />

      {/* Real brand imagery as an editorial bridge */}
      <section aria-label="BrandEx creative work" className="editorial-image-band">
        <div className="editorial-image-band__copy">
          <span className="section-kicker">From the studio</span>
          <p>Ideas made visible.<br /><em>Brands made memorable.</em></p>
        </div>
        <div className="editorial-image-band__image editorial-image-band__image--one"><Image src="/brandex_media_product_photography.webp" alt="Styled_beverage_product_photography_by_BrandEx_Media" title="BrandEx_Media_product_content_creation_shoot" fill sizes="(max-width: 768px) 100vw, 390px" /></div>
        <div className="editorial-image-band__image editorial-image-band__image--two"><Image src="/brandex_media_lifestyle_campaign.webp" alt="Lifestyle_campaign_visual_by_BrandEx_Media" title="BrandEx_Media_lifestyle_marketing_campaign" fill sizes="(max-width: 768px) 50vw, 330px" /></div>
        <div className="editorial-image-band__image editorial-image-band__image--three"><Image src="/brandex_media_studio_production.webp" alt="Cinematic_studio_production_by_BrandEx_Media" title="BrandEx_Media_production_studio" fill sizes="(max-width: 768px) 50vw, 230px" /></div>
        <span className="editorial-image-band__index">01 — 03 &nbsp; Selected frames</span>
      </section>

      {/* 3. Interactive Services Rows */}
      <Services />

      <section className="creative-manifesto">
        <div><span className="section-kicker">One team, full picture</span><h2>Make the story.<br /><em>Make it travel.</em></h2></div>
        <p>We bring your brand from the first clear idea to the final campaign—strategy, identity, production, creators and digital growth working together.</p>
        <a href="/services" title="Explore BrandEx Media services" className="manifesto-link">Explore our capabilities <span aria-hidden="true">↗</span></a>
      </section>

      <section className="seo-service-intro" aria-labelledby="seo-service-title">
        <div className="seo-service-intro__heading">
          <span className="section-kicker">Digital growth from Andhra Pradesh</span>
          <h2 id="seo-service-title">
            Content creation, short reels &amp; digital marketing that move brands forward.
          </h2>
        </div>
        <div className="seo-service-intro__copy">
          <p>
            BrandEx Media is a full-service <strong>digital marketing agency in Andhra Pradesh</strong>, helping businesses in Visakhapatnam and across India turn attention into measurable growth. Our team combines brand strategy, social media marketing, paid advertising and campaign optimisation in one connected system.
          </p>
          <p>
            From high-impact <strong>content creation</strong> and scroll-stopping <strong>short reels</strong> to performance-led digital marketing, every campaign is designed around your audience and commercial goals. If you are comparing the best digital marketing agencies in India, explore our work, process and transparent results before choosing your growth partner.
          </p>
          <div className="seo-service-intro__links">
            <a href="/services/digital-marketing" title="Digital marketing services in Andhra Pradesh">Explore digital marketing <span aria-hidden="true">↗</span></a>
            <a href="/services/content-creation" title="Content creation services by BrandEx Media">Explore content creation <span aria-hidden="true">↗</span></a>
            <a href="/services/reels-and-short-form-video" title="Short reels and short-form video services">Explore short reels <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>

      {/* 4. Selected Work & Asymmetric Case Studies */}
      <Work />

      {/* 5. Client Trust Bar */}
      <TrustedBy />

      {/* 6. Why BrandEx (4 Selling Pillars) */}
      <WhyBrandEx />

      {/* 7. Brand Journey Timeline */}
      <Steps />

      {/* 8. Instagram & BTS Feed */}
      <SocialFeed />

      {/* 9. Founders & Creative Directors */}
      <Team />

      {/* 10. Client Testimonials Slider */}
      <TestimonialsSection />

      {/* 11. Insights & Thought Leadership */}
      <InsightsPreview />

      {/* 12. Structured Enquiry & Conversion Section */}
      <section className="w-full py-24 md:py-36 bg-[#070A07] relative overflow-hidden border-t border-white/10" id="contact">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Heading & Value Proposition */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-6 h-px bg-brand-accent" />
                <span className="text-[11px] uppercase tracking-[0.22em] text-brand-accent font-semibold">
                  Start a Project
                </span>
              </div>
              <h2 className="font-oswald text-5xl sm:text-6xl md:text-7xl font-bold uppercase tracking-tight text-white mb-6 leading-[0.95]">
                HAVE A PROJECT <span className="text-brand-accent block">IN MIND?</span>
              </h2>
              <p className="text-foreground-muted text-lg md:text-xl font-light leading-relaxed mb-10">
                &ldquo;Let&apos;s turn your next idea into something people remember.&rdquo;
              </p>

              <div className="space-y-5 pt-6 border-t border-white/10 text-sm text-foreground-muted">
                <div className="flex items-start gap-4">
                  <MapPin className="w-4 h-4 text-brand-accent flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="text-white font-semibold mb-1">Visakhapatnam Studio</h4>
                    <p className="text-xs text-white/60 leading-relaxed">
                      4-61-2, Lawsons Bay Colony, Pedda Waltair, Visakhapatnam, Andhra Pradesh 530017
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="w-4 h-4 text-brand-accent flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="text-white font-semibold mb-0.5">Direct Lines</h4>
                    <p className="text-xs text-white/60 font-mono">+91 9494835771 / +91 7995138462</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="w-4 h-4 text-brand-accent flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="text-white font-semibold mb-0.5">Agency Desk</h4>
                    <p className="text-xs text-white/60 font-mono">teambrandexmedia@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Multi-Step Interactive Form */}
            <div className="lg:col-span-7 glass-panel p-6 sm:p-10 md:p-12 rounded-2xl">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
