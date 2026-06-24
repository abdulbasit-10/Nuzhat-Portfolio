import ServiceDetailPage from "./ServiceDetailPage";

const page = {
  eyebrow: "Service",
  title: "Paid",
  accentTitle: "Advertising",
  description:
    "Performance-focused campaigns for Meta, Google, and TikTok. We align targeting, messaging, creative, and landing pages so ad spend has a clearer path to ROI.",
  features: [
    "Meta, Google, and TikTok campaigns",
    "Campaign strategy and funnel planning",
    "Audience targeting and segmentation",
    "Creative angle and ad copy testing",
    "Landing page conversion guidance",
    "Budget allocation and scaling plan",
    "Weekly performance optimization",
    "Reporting with practical next steps",
  ],
  tools: ["Meta Ads", "Google Ads", "TikTok Ads", "Pixel", "Analytics", "A/B Testing", "Ad Copy", "Creatives", "Landing Pages", "Reports"],
  relatedProjects: [
    {
      category: "Paid Ads",
      title: "Meta Lead Campaign",
      description: "A campaign structure built around clear audience segments, creative testing, and lead quality.",
      tags: ["Meta", "Leads", "Testing"],
    },
    {
      category: "Ad Creative",
      title: "Creative Angle Sprint",
      description: "Multiple ad angles created to test hooks, pain points, and offer clarity.",
      tags: ["Creative", "Hooks", "Offers"],
    },
    {
      category: "Performance",
      title: "Conversion Optimization",
      description: "Campaign and landing page recommendations shaped around cost, quality, and intent.",
      tags: ["ROI", "Landing", "Scale"],
    },
  ],
  benefits: [
    { title: "Smarter Spend", description: "Budget is guided by performance signals, not guesswork." },
    { title: "Better Testing", description: "Campaigns are built to learn which audiences and creatives work." },
    { title: "Clear Reporting", description: "You see what happened, why it happened, and what comes next." },
    { title: "Scale Potential", description: "Winning angles and audiences can be expanded with confidence." },
  ],
  cta: {
    title: "Ready to Launch Better Campaigns?",
    description: "Let's build paid campaigns with clearer targeting, stronger creative, and measurable next steps.",
    button: "Launch Campaign",
  },
};

export default function PaidAdvertising() {
  return <ServiceDetailPage {...page} />;
}
