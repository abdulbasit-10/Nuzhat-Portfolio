import ServiceDetailPage from "./ServiceDetailPage";

const page = {
  eyebrow: "Service",
  title: "Script",
  accentTitle: "Writing",
  description:
    "Scripts for reels, TikTok, YouTube, ads, podcasts, and brand storytelling. Each script is shaped around hooks, retention, clarity, and a strong final action.",
  features: [
    "Short-form video scripts",
    "YouTube and long-form outlines",
    "Ad scripts and UGC concepts",
    "Podcast episode structure",
    "Hook and opening line testing",
    "Storytelling flow and pacing",
    "CTA and offer integration",
    "Brand voice adaptation",
  ],
  tools: ["TikTok", "Reels", "YouTube", "UGC", "Podcast", "Hooks", "Retention", "Storytelling", "CTA", "Creative Briefs"],
  relatedProjects: [
    {
      category: "Scriptwriting",
      title: "Reels Script Pack",
      description: "A batch of short-form scripts written with strong hooks, smooth pacing, and clear CTAs.",
      tags: ["Reels", "Hooks", "CTA"],
    },
    {
      category: "Video Strategy",
      title: "YouTube Content Outline",
      description: "Long-form video structures planned around viewer retention and topic clarity.",
      tags: ["YouTube", "Outline", "Retention"],
    },
    {
      category: "Ads",
      title: "UGC Ad Concepts",
      description: "Performance-style scripts that make product benefits feel natural, useful, and believable.",
      tags: ["UGC", "Ads", "Story"],
    },
  ],
  benefits: [
    { title: "Stronger Hooks", description: "Openings are written to earn attention quickly." },
    { title: "Better Retention", description: "Scripts are structured so viewers keep watching." },
    { title: "Clear Messaging", description: "Each idea is simplified without losing the brand voice." },
    { title: "Action-Oriented", description: "Every script naturally leads to the next step you want." },
  ],
  cta: {
    title: "Ready for Better Video Scripts?",
    description: "Let's turn your ideas into scripts that are easier to watch, remember, and act on.",
    button: "Write Scripts",
  },
};

export default function Scriptwriting() {
  return <ServiceDetailPage {...page} />;
}
