import ServiceDetailPage from "./ServiceDetailPage";

const page = {
  eyebrow: "Service",
  title: "Social Media",
  accentTitle: "Management",
  description:
    "End-to-end social media management that keeps your brand active, consistent, and aligned with business goals across the right platforms.",
  features: [
    "Instagram and Facebook content management",
    "Content scheduling and publishing",
    "Caption writing and creative direction",
    "Community engagement support",
    "Monthly performance reporting",
    "Reels and short-form content planning",
    "Campaign launch support",
    "Brand voice consistency",
  ],
  tools: ["Instagram", "Facebook", "LinkedIn", "TikTok", "Meta Business", "Canva", "Analytics", "Scheduling", "Reports", "Content Calendar"],
  relatedProjects: [
    {
      category: "Social Media",
      title: "Instagram Growth System",
      description: "A consistent content and engagement workflow designed to improve visibility and audience trust.",
      tags: ["Instagram", "Growth", "Engagement"],
    },
    {
      category: "Creative Direction",
      title: "Reels Content Plan",
      description: "Short-form video ideas and caption structures created for retention and brand recall.",
      tags: ["Reels", "Hooks", "Captions"],
    },
    {
      category: "Brand Management",
      title: "Monthly Social Calendar",
      description: "A planned social calendar balancing education, authority, offers, and community posts.",
      tags: ["Calendar", "Brand", "Reporting"],
    },
  ],
  benefits: [
    { title: "Consistent Presence", description: "Your pages stay active with content that supports your goals." },
    { title: "Stronger Engagement", description: "Content is planned around audience needs and platform behavior." },
    { title: "Less Overwhelm", description: "Planning, posting, and reporting are handled through one clear system." },
    { title: "Brand Alignment", description: "Your voice, visuals, and offers feel consistent across platforms." },
  ],
  cta: {
    title: "Ready to Manage Social Better?",
    description: "Let's build a social presence that looks consistent and works harder for your brand.",
    button: "Plan Social Media",
  },
};

export default function SocialMediaManagement() {
  return <ServiceDetailPage {...page} />;
}
