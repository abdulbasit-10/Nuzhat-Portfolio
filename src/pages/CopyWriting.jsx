import ServiceDetailPage from "./ServiceDetailPage";

const page = {
  eyebrow: "Service",
  title: "Copy",
  accentTitle: "Writing",
  description:
    "Conversion-focused copy for websites, ads, landing pages, emails, and social content. The goal is simple: make your offer clearer and easier to act on.",
  features: [
    "Website and landing page copy",
    "Ad copy for paid campaigns",
    "Email and nurture sequence copy",
    "Sales page and offer messaging",
    "Brand voice and tone refinement",
    "CTA and conversion flow writing",
    "Product and service descriptions",
    "Social media captions and hooks",
  ],
  tools: ["Brand Voice", "Offer Messaging", "AIDA", "PAS", "CTA Mapping", "Landing Pages", "Email Copy", "Ad Copy", "Editing", "Testing"],
  relatedProjects: [
    {
      category: "Copywriting",
      title: "Website Copy Refresh",
      description: "Service page copy rewritten to clarify the offer, reduce friction, and improve inquiry quality.",
      tags: ["Website", "CTA", "Messaging"],
    },
    {
      category: "Ad Copy",
      title: "Campaign Message Set",
      description: "Multiple hooks, headlines, and body copy angles prepared for testing paid campaigns.",
      tags: ["Ads", "Hooks", "Testing"],
    },
    {
      category: "Sales Copy",
      title: "Landing Page Offer",
      description: "A persuasive landing page narrative shaped around pain points, proof, and clear action.",
      tags: ["Landing", "Offer", "Sales"],
    },
  ],
  benefits: [
    { title: "Clearer Offers", description: "Your audience understands what you do and why it matters faster." },
    { title: "Better Conversions", description: "Copy is written to move readers from interest to action." },
    { title: "Stronger Voice", description: "Your brand sounds consistent, confident, and human." },
    { title: "Less Guesswork", description: "Messaging is structured around audience pain points and objections." },
  ],
  cta: {
    title: "Need Copy That Converts?",
    description: "Let's sharpen your words so your brand becomes easier to understand, trust, and buy from.",
    button: "Start Copy Project",
  },
};

export default function Copywriting() {
  return <ServiceDetailPage {...page} />;
}
