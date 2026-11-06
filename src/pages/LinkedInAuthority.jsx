import ServiceDetailPage from "./ServiceDetailPage";

const page = {
  title: "LinkedIn",
  accentTitle: "Authority Branding",
  description:
    "Strategic LinkedIn positioning that builds your credibility, grows your professional network, and turns your expertise into opportunities.",
  features: [
    "LinkedIn profile optimization",
    "Personal brand positioning strategy",
    "Thought leadership post writing",
    "Content scheduling and publishing",
    "Carousel and document post design",
    "Connection and outreach strategy",
    "Monthly performance reporting",
    "Brand voice consistency",
  ],
  tools: [
    "LinkedIn", "LinkedIn Analytics", "Canva", "Scheduling", "Content Calendar",
    "Sales Navigator", "Reports", "Analytics", "ChatGPT", "Notion",
  ],
  relatedProjects: [
    {
      category: "Personal Branding",
      title: "Executive Profile Makeover",
      description: "A complete profile rewrite with a strong headline, About section, and featured content built to attract the right audience.",
      tags: ["LinkedIn", "Profile", "Positioning"],
    },
    {
      category: "Thought Leadership",
      title: "Authority Content Series",
      description: "A weekly series of insight-driven posts and carousels that showcase expertise and spark meaningful conversations.",
      tags: ["Posts", "Carousels", "Insights"],
    },
    {
      category: "Brand Management",
      title: "Monthly LinkedIn Calendar",
      description: "A planned content calendar balancing storytelling, expertise, case studies, and engagement posts.",
      tags: ["Calendar", "Brand", "Reporting"],
    },
  ],
  benefits: [
    { title: "Stronger Credibility", description: "People see you as a trusted expert in your industry." },
    { title: "More Opportunities", description: "Your profile attracts leads, partnerships, and job offers." },
    { title: "Consistent Visibility", description: "Regular, valuable content keeps you top of mind." },
    { title: "Clear Positioning", description: "Your message, story, and expertise stay aligned everywhere." },
  ],
};

export default function LinkedInAuthority() {
  return <ServiceDetailPage {...page} />;
}
