import ServiceDetailPage from "./ServiceDetailPage";

const page = {
  eyebrow: "Service",
  title: "Content",
  accentTitle: "Strategy",
  description:
    "A clear content roadmap built around your audience, positioning, offers, and growth goals. This turns random posting into a repeatable brand system.",
  features: [
    "Audience and competitor research",
    "Brand positioning and messaging pillars",
    "Monthly content calendar planning",
    "Platform-specific content direction",
    "Campaign ideas and content themes",
    "Content funnel and CTA mapping",
    "Performance review and optimization",
    "Team workflow and publishing structure",
  ],
  tools: ["Content Calendar", "Audience Research", "Trend Analysis", "Notion", "Google Sheets", "Analytics", "Brand Voice", "KPIs", "Campaigns", "Reporting"],
  relatedProjects: [
    {
      category: "Content Strategy",
      title: "Brand Visibility Sprint",
      description: "A strategy sprint built to clarify messaging, content pillars, and high-value campaign topics.",
      tags: ["Strategy", "Pillars", "Growth"],
    },
    {
      category: "Planning",
      title: "Monthly Content System",
      description: "A repeatable calendar structure for posts, reels, long-form ideas, and campaign calls to action.",
      tags: ["Calendar", "Workflow", "KPIs"],
    },
    {
      category: "Positioning",
      title: "Founder Authority Plan",
      description: "A thought-leadership strategy to make founder expertise easier to understand and trust.",
      tags: ["Authority", "LinkedIn", "Brand"],
    },
  ],
  benefits: [
    { title: "Clear Direction", description: "Your content has a strategy behind it instead of scattered ideas." },
    { title: "Consistent Execution", description: "A practical system helps your team publish without confusion." },
    { title: "Better Messaging", description: "Every post supports your positioning, offer, and audience needs." },
    { title: "Measurable Growth", description: "Performance reviews help refine what to post next." },
  ],
  cta: {
    title: "Ready to Build a Content System?",
    description: "Let's create a strategy that makes your brand clearer, stronger, and easier to scale.",
    button: "Start Strategy",
  },
};

export default function ContentStrategy() {
  return <ServiceDetailPage {...page} />;
}
