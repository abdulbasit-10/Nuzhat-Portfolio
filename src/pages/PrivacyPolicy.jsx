const sections = [
  {
    title: "1. Introduction",
    body: [
      "This Privacy Policy explains how Nuzhat Rasheed collects, uses, and protects personal information when you visit this website, submit an inquiry, book a consultation, or work with us on marketing and digital growth services.",
      "We respect your privacy and only collect information that helps us communicate, deliver services, improve the website, and manage client work.",
    ],
  },
  {
    title: "2. Information We Collect",
    body: ["We may collect information that you share directly with us, including:"],
    items: [
      "Name, email address, phone number, and social media handles",
      "Business name, website, industry, location, and project goals",
      "Messages, inquiry details, consultation notes, and feedback",
      "Brand assets, content briefs, campaign information, analytics reports, and platform access shared for a project",
      "Payment, invoice, or billing details when required to process a service",
    ],
  },
  {
    title: "3. Information Collected Automatically",
    body: [
      "When you visit the website, basic technical information may be collected automatically through cookies, analytics tools, browser data, or server logs.",
    ],
    items: [
      "Device type, browser type, and operating system",
      "Pages visited, time spent, referring links, and general traffic behavior",
      "Approximate location based on IP address",
      "Interactions with website forms, buttons, or content",
    ],
  },
  {
    title: "4. How We Use Your Information",
    body: ["We use collected information to:"],
    items: [
      "Respond to inquiries and consultation requests",
      "Understand your brand, audience, offer, and marketing needs",
      "Prepare proposals, strategies, content plans, copy, scripts, campaigns, and reports",
      "Manage client communication, approvals, revisions, and project delivery",
      "Improve website content, user experience, and service quality",
      "Send relevant service updates or follow-ups when appropriate",
      "Comply with legal, accounting, or security requirements",
    ],
  },
  {
    title: "5. Sharing of Information",
    body: [
      "We do not sell your personal information. We may share limited information only when needed to deliver services, operate the website, or comply with legal obligations.",
    ],
    items: [
      "With trusted tools or service providers used for email, forms, analytics, scheduling, hosting, payments, or project management",
      "With contractors or collaborators involved in a client project, only when necessary",
      "With legal, accounting, or professional advisors if required",
      "With authorities if required by applicable law",
    ],
  },
  {
    title: "6. Client Data and Platform Access",
    body: [
      "For marketing projects, you may share access to accounts such as Meta Business Suite, Google Analytics, websites, social media accounts, ad accounts, scheduling tools, or shared drives.",
      "Access is used only for the agreed project work. You may remove access after the project ends or whenever it is no longer needed.",
    ],
  },
  {
    title: "7. Data Security",
    body: [
      "We take reasonable steps to protect personal and business information from unauthorized access, misuse, loss, or disclosure.",
      "No online system is completely secure, so clients should avoid sending sensitive passwords through unsecured channels and should use secure access-sharing methods where possible.",
    ],
  },
  {
    title: "8. Data Retention",
    body: [
      "We keep information only as long as needed for communication, project delivery, records, legal requirements, or legitimate business purposes.",
      "You may request deletion of your personal information, subject to any legal, accounting, or contractual obligations.",
    ],
  },
  {
    title: "9. Your Rights",
    body: ["Depending on your location and applicable privacy laws, you may request to:"],
    items: [
      "Access the personal information we hold about you",
      "Correct inaccurate or outdated information",
      "Request deletion of your personal information",
      "Opt out of non-essential communications",
      "Ask questions about how your data is used",
    ],
  },
  {
    title: "10. Contact",
    body: [
      "For privacy questions or data requests, contact us at nuzhatqureshi.uae@gmail.com or +971 555 832 686.",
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

export default function PrivacyPolicy() {
  return (
    <LegalPage title="Privacy Policy" updated="May 15, 2026" sections={sections} />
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
