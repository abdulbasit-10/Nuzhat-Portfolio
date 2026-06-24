const sections = [
  {
    title: "1. What Cookies Are",
    body: [
      "Cookies are small files stored on your device when you visit a website. They help websites remember basic preferences, understand visitor behavior, and improve performance.",
      "This Cookie Policy explains how cookies and similar technologies may be used on the Nuzhat Rasheed website.",
    ],
  },
  {
    title: "2. How We Use Cookies",
    body: ["We may use cookies and similar tracking technologies to:"],
    items: [
      "Keep the website working properly",
      "Understand how visitors use pages, forms, buttons, and content",
      "Improve website performance, layout, and user experience",
      "Measure interest in services such as content strategy, social media, paid ads, SEO, copywriting, and web projects",
      "Support analytics, remarketing, or campaign measurement where applicable",
    ],
  },
  {
    title: "3. Essential Cookies",
    body: [
      "Essential cookies help the website function correctly. These may support page loading, security, contact forms, navigation, and basic site behavior.",
      "Without these cookies, some parts of the website may not work as expected.",
    ],
  },
  {
    title: "4. Analytics Cookies",
    body: [
      "Analytics cookies help us understand website traffic and visitor behavior. This may include which pages are visited, how long visitors stay, what content is useful, and where visitors come from.",
      "This information helps improve the website and make service pages more relevant for potential clients.",
    ],
  },
  {
    title: "5. Marketing and Advertising Cookies",
    body: [
      "Marketing cookies may be used to understand the effectiveness of campaigns, measure conversions, or support remarketing on platforms such as Meta, Google, TikTok, LinkedIn, or similar advertising tools.",
      "These cookies may help show relevant content or ads based on previous website interactions, depending on your browser settings and platform preferences.",
    ],
  },
  {
    title: "6. Functional Cookies",
    body: [
      "Functional cookies may remember preferences or improve website interactions, such as form behavior, embedded content, or social media features.",
      "Some embedded content from third-party platforms may also use cookies according to that platform's own policy.",
    ],
  },
  {
    title: "7. Third-Party Tools",
    body: [
      "This website may use third-party services for analytics, forms, social media links, embedded media, scheduling, hosting, or marketing measurement.",
      "These third parties may set their own cookies or collect data according to their own privacy and cookie policies.",
    ],
  },
  {
    title: "8. How to Control Cookies",
    body: [
      "You can manage or delete cookies through your browser settings. You can also block cookies, clear existing cookies, or set your browser to notify you before cookies are stored.",
      "Blocking cookies may affect some website features, forms, embedded content, or analytics behavior.",
    ],
    items: [
      "Chrome: Settings > Privacy and security > Cookies and other site data",
      "Firefox: Settings > Privacy & Security > Cookies and Site Data",
      "Safari: Settings > Privacy > Manage Website Data",
      "Edge: Settings > Cookies and site permissions",
    ],
  },
  {
    title: "9. Updates to This Cookie Policy",
    body: [
      "We may update this Cookie Policy from time to time if website tools, analytics, marketing platforms, or legal requirements change.",
      "The latest version will always be posted on this page with an updated date.",
    ],
  },
  {
    title: "10. Contact",
    body: [
      "For questions about this Cookie Policy, contact us at nuzhatqureshi.uae@gmail.com or +971 555 832 686.",
    ],
  },
];

const legalStyles = `
  @keyframes legalFadeUp {
    from { opacity: 0; transform: translateY(24px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .legal-fade,
  .legal-section {
    animation: legalFadeUp 0.75s cubic-bezier(.22,1,.36,1) both;
  }

  .legal-delay-1 { animation-delay: 0.08s; }
  .legal-delay-2 { animation-delay: 0.18s; }
  .legal-delay-3 { animation-delay: 0.28s; }

  @media (prefers-reduced-motion: reduce) {
    .legal-fade,
    .legal-section {
      animation: none;
    }
  }
`;

export default function CookiePolicy() {
  return (
    <LegalPage title="Cookie Policy" updated="May 15, 2026" sections={sections} />
  );
}

function LegalPage({ title, updated, sections }) {
  return (
    <>
      <style>{legalStyles}</style>
      <main className="min-h-screen overflow-hidden bg-[#0d0720] pt-24 text-[#e8e0ff]">
        <section className="px-6 py-16">
          <div className="mx-auto max-w-4xl">
            <h1 className="legal-fade legal-delay-1 mb-4 text-4xl font-bold md:text-5xl">{title}</h1>
            <p className="legal-fade legal-delay-2 mb-8 text-sm text-[#c9bdf0]">Last updated: {updated}</p>
            <div className="legal-fade legal-delay-3 p-0">
              {sections.map((section, index) => (
              <section
                key={section.title}
                className="legal-section mb-8 last:mb-0"
                style={{ animationDelay: `${0.08 * index + 0.34}s` }}
              >
                <h2 className="mb-4 text-2xl font-bold text-[#e8e0ff]">{section.title}</h2>
                {section.body.map((paragraph) => (
                  <p key={paragraph} className="mb-4 leading-7 text-[#c9bdf0]">
                    {paragraph}
                  </p>
                ))}
                {section.items && (
                  <ul className="list-disc space-y-2 pl-6 text-[#c9bdf0]">
                    {section.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
