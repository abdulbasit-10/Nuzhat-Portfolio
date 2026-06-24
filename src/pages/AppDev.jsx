import ServiceDetailPage from "./ServiceDetailPage";

const page = {
  eyebrow: "Service",
  title: "App",
  accentTitle: "Development",
  description:
    "User-focused mobile app experiences built with clean flows, strong usability, and scalable features. Ideal for brands that need a smooth product journey beyond a website.",
  features: [
    "Android and iOS app planning",
    "Clean mobile user experience",
    "Feature mapping and user flows",
    "API integration planning",
    "Authentication and profile flows",
    "Push notification strategy",
    "Performance-focused screens",
    "Launch-ready content structure",
  ],
  tools: ["React Native", "Flutter", "Firebase", "APIs", "Figma", "Analytics", "App Store", "Play Store", "UX Writing", "Testing"],
  relatedProjects: [
    {
      category: "Mobile App",
      title: "Service Booking Flow",
      description: "A mobile journey structured for browsing, booking, and completing a service request with fewer taps.",
      tags: ["UX", "Booking", "Mobile"],
    },
    {
      category: "Product Design",
      title: "Customer Dashboard",
      description: "App screens planned around clarity, account actions, and practical customer updates.",
      tags: ["Dashboard", "Flow", "UI"],
    },
    {
      category: "App Content",
      title: "Onboarding Experience",
      description: "Short, helpful onboarding copy and screen hierarchy to reduce confusion for new users.",
      tags: ["Onboarding", "Copy", "Retention"],
    },
  ],
  benefits: [
    { title: "Clear User Journey", description: "Every screen supports the next action instead of adding friction." },
    { title: "Mobile-First Design", description: "Layouts and content shaped for thumb-friendly mobile behavior." },
    { title: "Scalable Planning", description: "Features are mapped so future versions can expand cleanly." },
    { title: "Launch Confidence", description: "A practical structure for testing, feedback, and rollout." },
  ],
  cta: {
    title: "Ready to Build Your App?",
    description: "Let's shape your app idea into a clear, user-friendly product experience.",
    button: "Develop App",
  },
};

export default function AppDevelopment() {
  return <ServiceDetailPage {...page} />;
}
