import type { Metadata } from "next";
import PortfolioShowcase from "@/components/PortfolioShowcase";
import Team from "@/components/Team";

export const metadata: Metadata = {
  title: "Creative Portfolio & Case Studies",
  description: "Explore BrandEx Media's digital marketing, branding, content production and creator campaigns. See selected work from our Visakhapatnam creative studio.",
  alternates: { canonical: "/portfolio" },
  openGraph: {
    title: "BrandEx Media Portfolio | Creative Campaigns & Case Studies",
    description: "Explore digital marketing, branding, content production and creator campaigns by BrandEx Media.",
    url: "/portfolio",
    siteName: "BrandEx Media",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "BrandEx Media Portfolio | Creative Campaigns & Case Studies",
    description: "Selected digital marketing, branding, production and creator work by BrandEx Media.",
    images: ["/portfolio/opengraph-image"],
  },
};

const pageUrl = "https://www.brandexmarketing.in/portfolio";
const structuredData = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${pageUrl}#webpage`,
  url: pageUrl,
  name: "BrandEx Media Creative Portfolio & Case Studies",
  description: "Selected digital marketing, branding, content production and creator campaigns by BrandEx Media.",
  isPartOf: { "@id": "https://www.brandexmarketing.in/#website" },
  publisher: { "@id": "https://www.brandexmarketing.in/#organization" },
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.brandexmarketing.in/" },
      { "@type": "ListItem", position: 2, name: "Portfolio", item: pageUrl },
    ],
  },
};

export default function PortfolioPage() {
  return (
    <main className="w-full min-h-screen bg-[#050705] text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <PortfolioShowcase />
      <Team />
    </main>
  );
}
