import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, CheckCircle2, Play } from "lucide-react";
import { notFound } from "next/navigation";

interface CaseStudy {
  slug: string;
  title: string;
  client: string;
  category: string;
  overview: string;
  challenge: string;
  strategy: string;
  servicesUsed: string[];
  results: { metric: string; label: string }[];
  heroImage?: string;
  imagePosition?: string;
  heroVideo?: string;
  gallery: string[];
}

const caseStudies: Record<string, CaseStudy> = {
  "premium-posters": {
    slug: "premium-posters",
    title: "Premium Poster Making & Visual Campaign",
    client: "BrandEx Campaign Series",
    category: "Branding & Art Direction",
    overview:
      "A comprehensive design and visual art campaign engineered to establish unmistakable category dominance through high-contrast graphic architecture.",
    challenge:
      "In a saturated digital landscape dominated by generic Canva templates, the brand suffered from audience fatigue, weak brand recall, and low interaction rates on social marketing assets.",
    strategy:
      "We rebuilt their visual design language from the ground up—implementing high-contrast typography hierarchy, bespoke cinema lighting references, and intentional color gradients derived strictly from brand guidelines.",
    servicesUsed: ["Branding", "Content Creation", "Graphic Design", "Social Media"],
    results: [
      { metric: "+180%", label: "Engagement Growth" },
      { metric: "2.4x", label: "Share Multiplier" },
      { metric: "100%", label: "Custom Visuals" },
    ],
    heroImage: "/brandex_media_content_creation.webp",
    gallery: [
      "/brandex_media_content_creation.webp",
      "/brandex_media_brand_identity.webp",
      "/brandex_media_studio_production.webp",
      "/brandex_media_logo.png",
    ],
  },
  "product-shoot": {
    slug: "product-shoot",
    title: "Editorial Product & Lifestyle Shoot",
    client: "Luxury Consumer Lifestyle",
    category: "Commercial Photography",
    overview:
      "A cinema-grade studio product showcase engineered to highlight textures, premium materials, and tactile luxury.",
    challenge:
      "The client struggled to communicate the exquisite physical quality and craftsmanship of their offerings through standard e-commerce photography, resulting in lower conversion rates and price resistance.",
    strategy:
      "We designed customized architectural studio sets featuring directional rim lighting, macro lens choreography, and atmospheric reflections to showcase the product as an art piece.",
    servicesUsed: ["Commercial Photography", "Content Creation", "Studio Sets", "Art Direction"],
    results: [
      { metric: "3.2M+", label: "Organic Reach" },
      { metric: "+95%", label: "Click-Through Rate" },
      { metric: "4K", label: "Cinema Master" },
    ],
    heroImage: "/brandex_media_product_styling.webp",
    gallery: [
      "/brandex_media_product_styling.webp",
      "/brandex_media_product_shoot_frame_01.webp",
      "/brandex_media_product_shoot_frame_02.webp",
      "/brandex_media_product_photography.webp",
    ],
  },
  "professional-reels": {
    slug: "professional-reels",
    title: "Viral Short-Form Reel Making",
    client: "Modern D2C Brands",
    category: "Short-Form Video Production",
    overview:
      "High-velocity vertical video production engineered specifically for social algorithm distribution and viewer retention.",
    challenge:
      "The brand's social channels suffered from falling reach and sub-3-second drop-offs, making it difficult to acquire new customers organically through Instagram Reels and YouTube Shorts.",
    strategy:
      "We deployed a structured hook-retain-convert framework—scripting sub-30-second narratives with dynamic pacing, synchronized sound design, and irresistible visual curiosity cues.",
    servicesUsed: ["Reel Making", "Video Production", "Social Media Management", "Digital Marketing"],
    results: [
      { metric: "5M+", label: "Video Views" },
      { metric: "+220%", label: "Follower Growth" },
      { metric: "84%", label: "Average Retention" },
    ],
    heroImage: "/brandex_media_short_reels.webp",
    heroVideo: "/brandex_media_commercial_showreel.mp4",
    gallery: [
      "/brandex_media_short_reels.webp",
      "/brandex_media_fashion_model.webp",
      "/brandex_media_social_media.webp",
    ],
  },
  "model-shoots": {
    slug: "model-shoots",
    title: "Lifestyle & Model Shoots",
    client: "Apparel & Lifestyle Campaign",
    category: "Fashion & Lifestyle Production",
    overview:
      "Bringing brand identity and aesthetic lifestyle to life through authentic human emotion and cinema-grade lighting.",
    challenge:
      "The client needed to shift their market perception from an everyday functional supplier into a desirable, culturally relevant lifestyle brand that customers proudly associate with.",
    strategy:
      "BrandEx orchestrated complete model casting, location scouting, wardrobe styling, and lighting choreography to capture natural, aspirational moments that form immediate emotional resonance.",
    servicesUsed: ["Model Casting", "Location Cinematography", "Content Creation", "Brand Creatives"],
    results: [
      { metric: "42%", label: "Lead Growth" },
      { metric: "+150%", label: "Direct Inquiries" },
      { metric: "High-End", label: "Aesthetic Repositioning" },
    ],
    heroImage: "/brandex_media_lifestyle_campaign.webp",
    gallery: [
      "/brandex_media_lifestyle_campaign.webp",
      "/brandex_media_social_media.webp",
      "/brandex_media_lifestyle_shoot_frame_01.webp",
      "/brandex_media_lifestyle_shoot_frame_02.webp",
    ],
  },
  "creator-influencer-management": {
    slug: "creator-influencer-management",
    title: "1.6 Million Shivanna & Creator Network Campaigns",
    client: "Shivanna & BrandEx Creator Roster",
    category: "Influencer Marketing & Creator Management",
    overview:
      "Strategic creator partnerships and milestone campaigns engineered to command massive regional attention, authentic audience trust, and high-velocity viral distribution.",
    challenge:
      "Brands frequently struggle to source genuine creators with high-converting engagement rather than inflated vanity metrics, while ensuring sponsored messaging feels authentic to regional audiences.",
    strategy:
      "BrandEx curated a multi-tier creator roster—spanning mega creators like 1.6M Shivanna, urban lifestyle trendsetters, ethnic heritage creators, and grassroots rural storytellers. We engineered high-impact milestone visuals and managed coordinated cross-platform releases.",
    servicesUsed: ["Influencer Marketing", "Creator Management", "Creative Direction", "Viral Distribution"],
    results: [
      { metric: "1.6M+", label: "Milestone Reached" },
      { metric: "10M+", label: "Total Impressions" },
      { metric: "5.4%", label: "Average Engagement" },
    ],
    heroImage: "/influencers/shivanna-1-6m.jpeg",
    gallery: [
      "/influencers/shivanna-1-6m.jpeg",
      "/influencers/music-video-brandex.jpeg",
      "/influencers/creator-fashion-male.jpeg",
      "/influencers/creator-traditional-female.jpeg",
      "/influencers/creator-rural-lifestyle.jpeg",
    ],
  },
  "brandex-music-video-production": {
    slug: "brandex-music-video-production",
    title: "Gaalishwasam Bandhamalle // Music Video Production",
    client: "BrandEx Media & Sinka Studios",
    category: "Celebrity & Music Production",
    overview:
      "Official cinema-grade music video production starring Ishak Sinka, Nekkanti Divya, and Allari Apsara, directed by Swami Patnaik, with complete visual identity, poster architecture, and launch promotion by BrandEx Media.",
    challenge:
      "Executing high-budget cinematic visual storytelling, emotional character depth, and multi-cast choreography within tight production timelines and coordinated digital launch schedules.",
    strategy:
      "BrandEx coordinated full production execution—from creative screenplay alignment and DOP art capture to poster visual architecture, dubbing/SFX integration, and pre-release digital buzz campaigns.",
    servicesUsed: ["Video Production", "Art Direction", "Actor & Creator Casting", "Digital Promotion"],
    results: [
      { metric: "Official", label: "Music Video Release" },
      { metric: "Multi-Star", label: "Regional Cast" },
      { metric: "4K Cinema", label: "Master Quality" },
    ],
    heroImage: "/influencers/music-video-brandex.jpeg",
    gallery: [
      "/influencers/music-video-brandex.jpeg",
      "/influencers/shivanna-1-6m.jpeg",
      "/influencers/creator-traditional-female.jpeg",
      "/brandex_media_short_reels.webp",
    ],
  },
  "showreel-commercial": {
    slug: "showreel-commercial",
    title: "Commercial Film Showreel",
    client: "BrandEx Media Studio",
    category: "Cinematic Production",
    overview: "A high-octane compilation of our best commercial cinematography, sound design, and narrative brand storytelling.",
    challenge: "We needed a singular, powerful showcase to demonstrate our studio's capacity for high-end cinematic production and dynamic editing.",
    strategy: "Curating the most visually striking moments from a year of productions, edited to a custom soundbed that highlights pacing, emotion, and technical prowess.",
    servicesUsed: ["Video Editing", "Cinematography", "Sound Design", "Color Grading"],
    results: [
      { metric: "Viral", label: "Showcase" },
      { metric: "100+", label: "New Leads" },
      { metric: "4K", label: "Master" }
    ],
    heroVideo: "/brandex_media_commercial_showreel.mp4",
    heroImage: "/brandex_media_content_creation.webp",
    gallery: ["/brandex_media_content_creation.webp", "/brandex_media_brand_identity.webp"]
  },
  "brand-identity-system": {
    slug: "brand-identity-system",
    title: "Identity Design & Brand Book",
    client: "Fintech & Retail Venture",
    category: "Identity System",
    overview: "A unified typographic and visual design system built to scale across omnichannel touchpoints.",
    challenge: "The client possessed a fragmented identity that lacked consistency across physical retail spaces and their digital app interface.",
    strategy: "Developed a comprehensive brand book including custom typography rules, strict color hierarchies, and versatile logo lockups ensuring 100% coherence.",
    servicesUsed: ["Brand Identity", "Graphic Design", "Brand Guidelines", "UI/UX Consultation"],
    results: [
      { metric: "100%", label: "Cohesive Rebrand" },
      { metric: "Omnichannel", label: "System" },
      { metric: "+45%", label: "Brand Trust" }
    ],
    heroImage: "/brandex_media_brand_identity.webp",
    gallery: ["/brandex_media_brand_identity.webp", "/brandex_media_logo.png"]
  },
  "digital-marketing-growth": {
    slug: "digital-marketing-growth",
    title: "Omnichannel Growth & Meta Ads",
    client: "E-Commerce Partners",
    category: "Performance Marketing",
    overview: "High-ROI advertising funnels paired with creative retargeting and real-time conversion tracking.",
    challenge: "The client's previous agency was delivering high impressions but failing to track or deliver actual bottom-line conversions and ROAS.",
    strategy: "We implemented advanced Pixel tracking, dynamic catalog ads, and A/B tested creative hooks to dramatically lower Customer Acquisition Cost.",
    servicesUsed: ["Performance Marketing", "Meta Ads", "Conversion Tracking", "Copywriting"],
    results: [
      { metric: "3.8x", label: "ROAS" },
      { metric: "-40%", label: "CAC" },
      { metric: "2.1M", label: "Tracked Sales" }
    ],
    heroImage: "/brandex_media_product_photography.webp",
    gallery: ["/brandex_media_product_photography.webp", "/brandex_media_studio_production.webp"]
  },
  "custom-web-platform": {
    slug: "custom-web-platform",
    title: "Next.js Digital Experience",
    client: "BrandEx Digital Experience",
    category: "Digital Systems & Web",
    overview: "Sub-second load times, fluid micro-interactions, and conversion-optimized visual architecture built on Next.js.",
    challenge: "Standard WordPress templates were too slow and creatively limiting to represent a premium digital agency.",
    strategy: "Built a headless Next.js architecture with Tailwind CSS and Framer Motion for completely custom, highly performant user interactions.",
    servicesUsed: ["Web Development", "UI/UX Design", "Next.js", "Performance Optimization"],
    results: [
      { metric: "100", label: "Performance Score" },
      { metric: "<1s", label: "Load Time" },
      { metric: "Bespoke", label: "Animations" }
    ],
    heroImage: "/brandex_media_web_development.webp",
    gallery: ["/brandex_media_web_development.webp", "/brandex_media_brand_identity.webp"]
  },
  "fashion-lifestyle-creator-network": {
    slug: "fashion-lifestyle-creator-network",
    title: "Urban Fashion Creator Roster",
    client: "D2C Brands & Grooming",
    category: "Lifestyle & Grooming",
    overview: "High-aesthetic lookbooks and styling partnerships connecting brands with style-conscious audiences.",
    challenge: "A men's grooming brand struggled to find authentic male voices who could naturally integrate their products into high-fashion lifestyle content.",
    strategy: "We partnered them with our urban fashion creators to produce sleek, high-retention lookbook Reels that placed the product natively in morning routines.",
    servicesUsed: ["Influencer Marketing", "Content Strategy", "Video Production", "Creator Contracting"],
    results: [
      { metric: "High-Intent", label: "Reach" },
      { metric: "150K+", label: "Active Engagement" },
      { metric: "Sold Out", label: "Key SKUs" }
    ],
    heroImage: "/influencers/creator-fashion-male.jpeg",
    gallery: ["/influencers/creator-fashion-male.jpeg", "/brandex_media_lifestyle_campaign.webp"]
  },
  "ethnic-cultural-influencer-campaigns": {
    slug: "ethnic-cultural-influencer-campaigns",
    title: "Cultural & Festive Creators",
    client: "Regional Retail & Heritage Brands",
    category: "Ethnic & Heritage Campaigns",
    overview: "Deep cultural resonance and high-converting festive storytelling across regional consumer markets.",
    challenge: "During peak festive seasons, a heritage saree brand's traditional ads were getting drowned out by competitors with larger media budgets.",
    strategy: "Instead of fighting in ad auctions, we deployed cultural ambassadors for organic, narrative-driven store walkthroughs and styling sessions.",
    servicesUsed: ["Influencer Management", "Regional Marketing", "Content Creation", "Event Promotion"],
    results: [
      { metric: "+240%", label: "Brand Recall" },
      { metric: "250K+", label: "Regional Reach" },
      { metric: "3x", label: "Footfall Increase" }
    ],
    heroImage: "/influencers/creator-traditional-female.jpeg",
    gallery: ["/influencers/creator-traditional-female.jpeg", "/influencers/shivanna-1-6m.jpeg"]
  },
  "grassroots-regional-creators": {
    slug: "grassroots-regional-creators",
    title: "Regional Grassroots Creators",
    client: "Mass Consumer Brands",
    category: "Grassroots Viral Reach",
    overview: "Hyper-authentic regional comedy and community storytelling delivering massive organic visibility.",
    challenge: "Mass consumer brands often fail to build trust outside urban hubs because their polished advertising feels alien to rural and regional demographics.",
    strategy: "We integrated the brand natively into relatable, everyday comedic scenarios performed by trusted grassroots creators, ensuring organic engagement.",
    servicesUsed: ["Influencer Marketing", "Regional Casting", "Script Writing", "Viral Distribution"],
    results: [
      { metric: "100%", label: "Organic Reach" },
      { metric: "500K+", label: "Viral Views" },
      { metric: "Hyper", label: "Authentic" }
    ],
    heroImage: "/influencers/creator-rural-lifestyle.jpeg",
    imagePosition: "object-[50%_80%]",
    gallery: [
      "/influencers/creator-rural-lifestyle.jpeg",
      "/influencers/creator-traditional-female.jpeg",
      "/influencers/shivanna-1-6m.jpeg"
    ]
  }
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = caseStudies[slug];
  if (!study) {
    return {
      title: "Case Study | BrandEx Media",
    };
  }
  return {
    title: `${study.title} | Case Study | BrandEx Media`,
    description: study.overview,
  };
}

export default async function PortfolioDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = caseStudies[slug];

  if (!study) {
    notFound();
  }

  return (
    <main className="w-full min-h-screen bg-background-outer text-white overflow-x-hidden">
      {/* Top Breadcrumb */}
      <div className="max-w-6xl mx-auto px-6 pt-12">
        <Link
          href="/portfolio"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-brand-accent hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Portfolio</span>
        </Link>
      </div>

      {/* Case Study Hero */}
      <section className="max-w-6xl mx-auto px-6 py-16 md:py-24 border-b border-white/10">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="px-3 py-1 rounded-full bg-brand-accent/20 border border-brand-accent/40 text-xs font-mono text-brand-accent font-bold uppercase tracking-widest">
            {study.category}
          </span>
          <span className="text-xs font-mono uppercase tracking-widest text-white/50">
            Client: <strong className="text-white">{study.client}</strong>
          </span>
        </div>

        <h1 className="font-oswald text-5xl sm:text-7xl md:text-8xl font-bold uppercase tracking-tight text-white mb-8 leading-[0.95]">
          {study.title}
        </h1>

        <p className="text-xl sm:text-2xl text-foreground-muted font-light max-w-4xl leading-relaxed">
          {study.overview}
        </p>

        {/* Featured Media Container */}
        <div className="mt-12 w-full rounded-3xl overflow-hidden glass-panel border border-white/15 shadow-2xl relative">
          {study.heroVideo ? (
            <div className="aspect-video w-full relative bg-black flex items-center justify-center">
              <video
                src={study.heroVideo}
                autoPlay
                controls
                loop
                muted
                playsInline
                className="w-full h-full object-contain"
              />
            </div>
          ) : (
            <div className="aspect-[16/9] w-full relative">
              <Image
                src={study.heroImage || "/brandex_media_logo.png"}
                alt={study.title}
                fill
                priority
                className={`object-cover ${study.imagePosition || "object-top"}`}
                sizes="1200px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background-outer via-transparent to-transparent opacity-60" />
            </div>
          )}
        </div>
      </section>

      {/* The Challenge & Strategy & Execution Grid */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 border-b border-white/10">
        {/* Editorial Story Column */}
        <div className="lg:col-span-8 space-y-12">
          {/* The Challenge */}
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-brand-accent font-bold block mb-3">
              01 · The Challenge
            </span>
            <h2 className="font-oswald text-3xl sm:text-4xl font-bold uppercase text-white mb-4">
              Overcoming The Plateau
            </h2>
            <p className="text-base sm:text-lg text-foreground-muted font-light leading-relaxed">
              {study.challenge}
            </p>
          </div>

          {/* The Strategy */}
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-brand-accent font-bold block mb-3">
              02 · The Strategy
            </span>
            <h2 className="font-oswald text-3xl sm:text-4xl font-bold uppercase text-white mb-4">
              BrandEx Precision Direction
            </h2>
            <p className="text-base sm:text-lg text-foreground-muted font-light leading-relaxed">
              {study.strategy}
            </p>
          </div>

          {/* Services Used */}
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-brand-accent font-bold block mb-3">
              03 · Execution Disciplines
            </span>
            <h2 className="font-oswald text-2xl font-bold uppercase text-white mb-4">
              Disciplines Deployed
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {study.servicesUsed.map((svc) => (
                <span
                  key={svc}
                  className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-white font-medium flex items-center gap-2"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-brand-accent" />
                  {svc}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Real Results Sticky Column */}
        <div className="lg:col-span-4">
          <div className="glass-panel p-8 rounded-3xl border border-brand-accent/30 sticky top-32 shadow-2xl">
            <span className="text-xs font-mono uppercase tracking-widest text-brand-accent font-bold block mb-2">
              Verified Metrics
            </span>
            <h3 className="font-oswald text-3xl font-bold uppercase text-white mb-8 pb-4 border-b border-white/10">
              The Results
            </h3>

            <div className="space-y-8">
              {study.results.map((res, i) => (
                <div key={i}>
                  <p className="font-oswald text-5xl font-extrabold text-brand-accent tracking-tight mb-1">
                    {res.metric}
                  </p>
                  <p className="font-mono text-xs uppercase tracking-wider text-white/70">
                    {res.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-white/10">
              <Link
                href="/contact"
                className="w-full py-3.5 rounded-xl bg-brand-accent text-background-outer font-oswald text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2 hover:bg-white transition-all shadow-[0_0_20px_rgba(196,232,109,0.3)]"
              >
                <span>Replicate These Results</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Campaign Gallery */}
      <section className="max-w-6xl mx-auto px-6 py-20 border-b border-white/10">
        <span className="text-xs font-mono uppercase tracking-widest text-brand-accent font-bold block mb-3">
          // Visual Assets
        </span>
        <h2 className="font-oswald text-3xl sm:text-5xl font-bold uppercase text-white mb-10">
          Campaign Gallery
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {study.gallery.map((imgSrc, idx) => (
            <div
              key={idx}
              className="relative aspect-[4/5] rounded-2xl overflow-hidden glass-panel border border-white/10 group shadow-lg"
            >
              <Image
                src={imgSrc}
                alt={`${study.title} Frame ${idx + 1}`}
                fill
                className={`object-cover ${study.imagePosition || "object-top"} group-hover:scale-105 transition-transform duration-500`}
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-6xl mx-auto px-6 py-24 text-center">
        <div className="glass-panel p-10 sm:p-16 rounded-2xl border border-white/15">
          <h2 className="font-oswald text-4xl sm:text-6xl font-bold uppercase text-white mb-4">
            Have a project like this?
          </h2>
          <p className="text-foreground-muted text-base sm:text-lg max-w-xl mx-auto mb-8 font-light">
            Let us design, shoot, and scale your next landmark campaign.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-brand-accent text-background-outer font-oswald text-sm uppercase tracking-widest font-bold hover:bg-white transition-all"
          >
            <span>Start a Conversation</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
