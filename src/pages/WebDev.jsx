import ServiceDetailPage from "./ServiceDetailPage";

const page = {
  eyebrow: "Service",
  title: "Web",
  accentTitle: "Development",
  description:
    "Modern, responsive websites built for performance, brand credibility, and conversion. From landing pages to business platforms, every page is structured to guide visitors toward action.",
  features: [
    "Responsive design for all devices",
    "Landing pages and business websites",
    "Custom React website development",
    "Website copy and conversion structure",
    "SEO-friendly page architecture",
    "Speed and performance optimization",
    "CMS-ready content sections",
    "Contact and lead-generation flows",
  ],
  tools: ["React", "Vite", "Tailwind CSS", "JavaScript", "HTML", "CSS", "SEO", "Forms", "Analytics", "Performance"],
  relatedProjects: [
    {
      category: "Web Development",
      title: "Conversion Website",
      description: "A sharp, responsive site structure created to turn brand traffic into qualified leads.",
      tags: ["React", "SEO", "Copy"],
    },
    {
      category: "Landing Page",
      title: "Campaign Landing Page",
      description: "Focused landing page sections designed around one clear offer and one clear conversion path.",
      tags: ["Landing", "CTA", "Speed"],
    },
    {
      category: "Website Copy",
      title: "Service Website Content",
      description: "Website sections shaped with persuasive copy, service clarity, and trust-building proof points.",
      tags: ["Content", "UX", "Growth"],
    },
  ],
  benefits: [
    { title: "Better First Impression", description: "A polished website that makes your brand feel credible from the first visit." },
    { title: "Conversion Focus", description: "Pages structured around action, clarity, and measurable leads." },
    { title: "Fast Experience", description: "Clean layouts and optimized assets for smoother browsing across devices." },
    { title: "Scalable Structure", description: "A website foundation that can grow with future campaigns and services." },
  ],
  cta: {
    title: "Ready to Start Your Web Project?",
    description: "Let's turn your offer into a website that looks strong, loads fast, and supports real business growth.",
    button: "Build Website",
  },
};

export default function WebDevelopment() {
  return <ServiceDetailPage {...page} />;
}
