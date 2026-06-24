import ServiceDetailPage from "./ServiceDetailPage";

const page = {
  eyebrow: "Service",
  title: "SEO",
  accentTitle: "Content",
  description:
    "Search-focused content that improves visibility, answers real audience questions, and supports long-term organic growth through clear structure and strategic keywords.",
  features: [
    "Keyword research and topic mapping",
    "SEO blog and article writing",
    "Website content optimization",
    "Search intent and competitor review",
    "Meta titles and descriptions",
    "Internal linking recommendations",
    "Content refresh and improvement",
    "Organic traffic growth planning",
  ],
  tools: ["Keyword Research", "Search Intent", "Google Search", "Analytics", "Meta Tags", "Content Briefs", "Blogs", "On-Page SEO", "Internal Links", "Reporting"],
  relatedProjects: [
    {
      category: "SEO Content",
      title: "Blog Growth Plan",
      description: "A topic cluster plan created to target search intent and support long-term organic visibility.",
      tags: ["Blogs", "Keywords", "Clusters"],
    },
    {
      category: "Website SEO",
      title: "Service Page Optimization",
      description: "Service pages improved with clearer headings, keyword structure, and conversion-focused copy.",
      tags: ["On-Page", "Copy", "Ranking"],
    },
    {
      category: "Content Refresh",
      title: "Existing Content Upgrade",
      description: "Older content refreshed with better structure, stronger search alignment, and clearer CTAs.",
      tags: ["Refresh", "SEO", "CTA"],
    },
  ],
  benefits: [
    { title: "More Visibility", description: "Content is built around what your audience is already searching for." },
    { title: "Better Structure", description: "Pages and blogs become easier for users and search engines to understand." },
    { title: "Long-Term Value", description: "Useful content can continue attracting traffic beyond launch week." },
    { title: "Stronger Trust", description: "Helpful answers make your brand feel more credible and informed." },
  ],
  cta: {
    title: "Ready to Improve Organic Growth?",
    description: "Let's create search-focused content that brings the right people to your brand.",
    button: "Improve Rankings",
  },
};

export default function SEOContent() {
  return <ServiceDetailPage {...page} />;
}
