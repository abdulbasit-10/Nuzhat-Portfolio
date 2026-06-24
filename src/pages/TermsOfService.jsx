const sections = [
  {
    title: "1. Acceptance of Terms",
    body: [
      "By using this website or working with Nuzhat Rasheed for marketing, content, branding, advertising, or digital growth services, you agree to these Terms of Service.",
      "If you do not agree with these terms, please do not use this website or request services through it.",
    ],
  },
  {
    title: "2. Services We Provide",
    body: [
      "Nuzhat Rasheed provides marketing and digital brand growth services for founders, businesses, and organizations.",
    ],
    items: [
      "Content strategy and brand positioning",
      "Social media management and content planning",
      "Copywriting for websites, ads, landing pages, and campaigns",
      "Scriptwriting for reels, TikTok, YouTube, podcasts, and ads",
      "Paid advertising strategy and campaign support",
      "SEO content, blogs, website content, and content optimization",
      "Web development, app planning, and digital project support when agreed in writing",
    ],
  },
  {
    title: "3. Project Scope and Approvals",
    body: [
      "Each project may have its own scope, timeline, deliverables, revisions, and payment terms. These details may be confirmed through email, proposal, invoice, contract, or written conversation.",
      "Any work requested outside the agreed scope may require additional fees, extra time, or a separate agreement.",
    ],
  },
  {
    title: "4. Client Responsibilities",
    body: [
      "To complete work properly, clients are responsible for sharing accurate information, brand assets, access permissions, feedback, approvals, and any required business details on time.",
      "Delays in feedback, content approval, payment, or access may affect timelines and delivery dates.",
    ],
  },
  {
    title: "5. Payments and Refunds",
    body: [
      "Payment terms are confirmed before work begins. Work may start after the agreed deposit or full payment is received.",
      "Because marketing, strategy, writing, and creative services require time, research, and planning, payments for completed work, strategy work, drafts, or time already spent are generally non-refundable.",
      "Refunds, if applicable, are reviewed case by case and depend on the project stage, agreement, and work already delivered.",
    ],
  },
  {
    title: "6. Revisions and Delivery",
    body: [
      "Reasonable revisions are included only when they are part of the agreed project scope. Revisions must relate to the original brief.",
      "Major changes in direction, new concepts, new platforms, or additional deliverables may be treated as new work.",
    ],
  },
  {
    title: "7. Results and Performance",
    body: [
      "Marketing performance can be affected by many factors, including audience behavior, ad budgets, platform algorithms, offer quality, website experience, market conditions, and client execution.",
      "We aim to provide strategic, professional, and high-quality work, but we do not guarantee specific revenue, follower growth, ranking positions, sales numbers, leads, or ad results unless explicitly agreed in writing.",
    ],
  },
  {
    title: "8. Intellectual Property",
    body: [
      "After full payment is received, final approved deliverables created specifically for the client may be used by the client for their business.",
      "Drafts, rejected concepts, strategy frameworks, internal processes, templates, training materials, and reusable methods remain the intellectual property of Nuzhat Rasheed unless otherwise agreed.",
      "Nuzhat Rasheed may showcase completed public work in a portfolio or case study unless the client requests confidentiality in writing.",
    ],
  },
  {
    title: "9. Confidentiality",
    body: [
      "Client business information, private documents, campaign data, login details, and unpublished strategies are treated as confidential.",
      "Clients should only share access through secure methods and may remove access after the project is completed.",
    ],
  },
  {
    title: "10. Third-Party Platforms",
    body: [
      "Services may involve third-party platforms such as Instagram, Facebook, LinkedIn, TikTok, YouTube, Google, Meta Ads, analytics tools, scheduling tools, hosting providers, or website platforms.",
      "We are not responsible for outages, policy changes, account restrictions, algorithm changes, rejected ads, or technical issues caused by third-party platforms.",
    ],
  },
  {
    title: "11. Limitation of Liability",
    body: [
      "To the fullest extent permitted by law, Nuzhat Rasheed will not be liable for indirect, incidental, special, or consequential damages related to website use, marketing performance, platform changes, business losses, or third-party tools.",
    ],
  },
  {
    title: "12. Contact",
    body: [
      "For questions about these Terms of Service, please contact us at nuzhatqureshi.uae@gmail.com or +971 555 832 686.",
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

export default function TermsOfService() {
  return (
    <LegalPage title="Terms of Service" updated="May 15, 2026" sections={sections} />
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
