import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import Script from "next/script";
import CustomCursor from "@/components/CustomCursor";
import QuickContactDock from "@/components/QuickContactDock";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.brandexmarketing.in"),
  title: {
    default: "Digital Marketing Agency in Andhra Pradesh | BrandEx Media",
    template: "%s | BrandEx Media",
  },
  description:
    "BrandEx Media is a digital marketing agency in Andhra Pradesh, India, specialising in content creation, short reels, social media marketing and performance-led digital campaigns.",
  keywords: [
    "BrandEx Media",
    "content creation",
    "short reels",
    "reel marketing",
    "marketing agency",
    "digital marketing",
    "digital marketing agency",
    "digital marketing in Andhra Pradesh",
    "digital marketing agency in Andhra Pradesh",
    "best digital marketing agency in India",
    "popular marketing agency",
    "top 5 digital marketing agency",
    "digital marketing agency in Visakhapatnam",
    "content creation agency",
    "branding agency",
    "video production studio",
    "commercial shoots",
    "reel making",
    "social media growth",
    "creative marketing IND USA",
    "Visakhapatnam marketing agency",
  ],
  authors: [{ name: "BrandEx Media" }, { name: "Pradeep Lenka" }, { name: "Mahesh Arjilli" }],
  creator: "BrandEx Media",
  publisher: "BrandEx Media",
  alternates: {
    canonical: "https://www.brandexmarketing.in",
  },
  openGraph: {
    title: "Digital Marketing Agency in Andhra Pradesh | BrandEx Media",
    description:
      "Content creation, short reels, social media and performance marketing from BrandEx Media in Visakhapatnam, Andhra Pradesh.",
    url: "https://www.brandexmarketing.in",
    siteName: "BrandEx Media",
    images: [
      {
        url: "/IMG_6459.PNG",
        width: 1200,
        height: 630,
        alt: "BrandEx Media Logo & Creative Showcase",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Andhra Pradesh | BrandEx Media",
    description: "Content creation, short reels and measurable digital marketing for ambitious brands across India.",
    images: ["/IMG_6459.PNG"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.brandexmarketing.in/#organization",
      name: "BrandEx Media",
      url: "https://www.brandexmarketing.in",
      logo: "https://www.brandexmarketing.in/IMG_6459.PNG",
      description:
        "BrandEx Media is a digital marketing and content creation agency in Visakhapatnam, Andhra Pradesh, specialising in short reels, social media marketing, performance campaigns, branding and commercial video production.",
      slogan: "We make brands impossible to ignore.",
      knowsAbout: [
        "Digital Marketing",
        "Content Creation",
        "Short Reels",
        "Social Media Marketing",
        "Performance Marketing",
        "Brand Strategy",
        "Video Production",
      ],
      areaServed: [
        { "@type": "State", name: "Andhra Pradesh" },
        { "@type": "Country", name: "India" },
      ],
      founders: [
        {
          "@type": "Person",
          name: "Pradeep Lenka",
          jobTitle: "Founder & Creative Director",
        },
        {
          "@type": "Person",
          name: "Mahesh Arjilli",
          jobTitle: "Founder & Director",
        },
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "43-20-31/49-20-31, Beside Bata Showroom, TSN Colony, Ground Floor, Hotel Sinka Grand, Dondaparthi",
        addressLocality: "Visakhapatnam",
        addressRegion: "Andhra Pradesh",
        postalCode: "530016",
        addressCountry: "IN",
      },
      telephone: ["+919494835771", "+917995138462"],
      email: "teambrandexmedia@gmail.com",
      sameAs: [
        "https://www.instagram.com/brand_exmedia/",
        "https://www.linkedin.com/company/brandex-media",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Digital Marketing and Creative Services",
        itemListElement: [
          "Digital Marketing",
          "Content Creation",
          "Short Reels and Video Production",
          "Social Media Marketing",
          "Branding and Identity",
          "Influencer Marketing",
          "Web Development",
        ].map((name) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://www.brandexmarketing.in/#website",
      url: "https://www.brandexmarketing.in",
      name: "BrandEx Media",
      publisher: {
        "@id": "https://www.brandexmarketing.in/#organization",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased dark"
      suppressHydrationWarning
    >
      <head>
        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-P2VCWVSV');`,
          }}
        />
        {/* End Google Tag Manager */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className="min-h-full flex flex-col font-sans text-white bg-[#070A07] cursor-default selection:bg-brand-accent selection:text-background-outer overflow-x-hidden"
        suppressHydrationWarning
      >
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-P2VCWVSV"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}

        <CustomCursor />
        {/* Google tag (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-18435565332"
          strategy="afterInteractive"
        />
        <Script id="google-tag-aw-18435565332" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'AW-18435565332');
          `}
        </Script>

        {/* Google tag (gtag.js) - Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-TVGCM10V91"
          strategy="afterInteractive"
        />
        <Script id="google-analytics-tvgcm10v91" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-TVGCM10V91');
          `}
        </Script>

        <ScrollProgress />
        <Header />
        <div className="flex-grow">{children}</div>
        <Footer />
        <QuickContactDock />

        {/* Mobile Sticky CTA Bar */}
        <div className="hidden">
          <Link
            href="/contact"
            className="pointer-events-auto w-full bg-brand-accent text-background-outer font-oswald uppercase tracking-[.14em] font-bold py-3 px-5 rounded-full flex items-center justify-between shadow-[0_10px_30px_rgba(0,0,0,0.6),0_0_25px_rgba(196,232,109,0.25)] border border-brand-accent active:scale-[.98] transition-transform text-[11px]"
          >
            <span>Start a Project with BrandEx</span>
            <div className="w-8 h-8 rounded-xl bg-background-outer text-brand-accent flex items-center justify-center">
              <ArrowRight className="w-4 h-4" />
            </div>
          </Link>
        </div>
      </body>
    </html>
  );
}
