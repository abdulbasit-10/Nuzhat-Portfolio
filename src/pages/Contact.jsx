import { useState } from "react";
import ScaleCta from "../components/ScaleCta";
import { Reveal } from "../components/MotionPrimitives";

const contactCards = [
  { label: "Email", value: "ceo@nuzhatqureshi.com", icon: MailIcon },
  { label: "Address", value: "Dubai, UAE / Pakistan", note: "Available for remote and regional projects", icon: MapPinIcon },
];

const formspreeEndpoint = "https://formspree.io/f/xbdbjrgw";
const recipientEmail = "nuzhatqureshi.uae@gmail.com";

const socials = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/nuzhat-rasheed967/", icon: LinkedInIcon },
  { name: "Instagram", href: "https://www.instagram.com/nuzhat_qureshii?igsh=a2k1bDk3dGhycXlr", icon: InstagramIcon },
  { name: "Twitter", href: "https://x.com/Nuzhat_Qureshii", icon: TwitterIcon },
  { name: "Facebook", href: "https://www.facebook.com/share/1Cc2wVqx8J/", icon: FacebookIcon },
];

const pageStyles = `
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(26px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes glowFloat {
    0%, 100% { transform: translate(0, 0) scale(1); }
    50% { transform: translate(12px, -14px) scale(1.06); }
  }
  @keyframes glowFloatReverse {
    0%, 100% { transform: translate(0, 0) scale(1); }
    50% { transform: translate(-10px, 12px) scale(1.05); }
  }
  .fade-up { animation: fadeUp .72s ease both; }
  .delay-1 { animation-delay: .08s; }
  .delay-2 { animation-delay: .18s; }
  .delay-3 { animation-delay: .28s; }
  .delay-4 { animation-delay: .38s; }
  .glow-float { animation: glowFloat 10s ease-in-out infinite; }
  .glow-float-reverse { animation: glowFloatReverse 13s ease-in-out infinite; }
  .contact-card { transition: border-color .3s; }
  .contact-card:hover {
    border-color: rgba(168,85,247,.55);
  }
 
 
`;

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [formStatus, setFormStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = (event) => {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setFormStatus({ type: "error", message: "Please fill in all fields before sending." });
      return;
    }

    if (formspreeEndpoint.includes("YOUR_FORM_ID")) {
      setFormStatus({
        type: "error",
        message: "Add your Formspree form endpoint in Contact.jsx first.",
      });
      return;
    }

    setIsSubmitting(true);
    setFormStatus({ type: "", message: "" });

    try {
      const response = await fetch(formspreeEndpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          _replyto: form.email,
          _subject: "New portfolio contact message",
          recipient: recipientEmail,
        }),
      });

      if (!response.ok) {
        throw new Error("Message could not be sent.");
      }

      setForm({ name: "", email: "", message: "" });
      setFormStatus({ type: "success", message: "Message sent successfully. I will get back to you soon." });
    } catch {
      setFormStatus({ type: "error", message: "Something went wrong. Please try again or email directly." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#0d0720] text-[#e8e0ff] pt-17">
      <style>{pageStyles}</style>
      <Reveal as="section" className="relative px-6 pb-20 pt-12">
        {/* <Glow className="glow-float left-1/2 top-[-180px] h-[360px] w-[420px] -translate-x-1/2 bg-[#7c3aed]" /> */}
        <Glow className="glow-float-reverse left-[120px] top-1/2 h-[360px] w-[360px] bg-[#7c3aed]" />
        {/* <Glow className="glow-float left-[10px] bottom-0 h-[500px] w-[500px] bg-gradient-to-b from-[#6c2bff]/30 to-[#ff2e9f]/30 border-2" /> */}

        <div className="relative z-10 mx-auto max-w-6xl pt-[70px] ">
          <div className="fade-up mx-auto mb-10 max-w-3xl text-center ">
            <div className="contact-heading rounded-sm px-4 py-3 md:px-8 md:py-4">
              <h1 className="text-3xl font-black leading-tight mb-8 bg-brand-gradient bg-clip-text text-transparent md:text-5xl">
                Let&apos;s Build Something Great Together
              </h1>
              <p className="mx-auto mt-3 max-w-xl text-base leading-7 text-[#FFFFFF80] mb-10">
              Ready to start your project? Get in touch today and let&apos;s discuss how we can bring your vision to life.
              </p>
            </div>
          </div>

          <div className="contact-layout grid grid-cols-1 gap-8 rounded-2xl p-5 md:p-8 lg:grid-cols-[1fr_1fr] lg:gap-10 mb-10">
            <form
              onSubmit={handleSubmit}
              action={formspreeEndpoint}
              method="POST"
              className=" contact-card bg-[#FFFFFF1A] fade-up delay-1 order-2 rounded-xl border-2 border-[#A855F7]  p-6 md:p-8 lg:order-2"
            >
              {/* <h2 className="text-xl font-black bg-brand-gradient bg-clip-text text-transparent">Send us a message</h2> */}
              <input type="hidden" name="_subject" value="New portfolio contact message" />
              <input type="hidden" name="recipient" value={recipientEmail} />

              <label className="mt-5 block text-sm font-semibold text-[#e8e0ff]" htmlFor="name">
              Home *
              </label>
              <input
                id="name"
                name="name"
                value={form.name}
                onChange={updateField}
                placeholder="John Doe"
                required
                className="mt-2 w-full rounded-xl border border-[#A855F7E5] bg-[#0000001A] px-4 py-3 text-sm text-[#e8e0ff] outline-none transition focus:border-[#a855f7]"
              />

              <label className="mt-4 block text-sm font-semibold text-[#e8e0ff]" htmlFor="email">
                Email Address *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={updateField}
                placeholder="john@example.com"
                required
                className="mt-2 w-full rounded-xl border border-[#A855F7E5] bg-[#0000001A] px-4 py-3 text-sm text-[#e8e0ff] outline-none transition focus:border-[#a855f7]"
              />

              <label className="mt-4 block text-sm font-semibold text-[#e8e0ff]" htmlFor="message">
                Your Message *
              </label>
              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={updateField}
                placeholder="Tell us about your project..."
                rows={6}
                required
                className="mt-2 w-full resize-none rounded-xl border border-[#A855F7E5] bg-[#0000001A] px-4 py-3 text-sm text-[#e8e0ff] outline-none transition focus:border-[#a855f7]"
              />

              {formStatus.message && (
                <p
                  className={`mt-4 rounded-xl border px-4 py-3 text-sm ${
                    formStatus.type === "success"
                      ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-100"
                      : "border-[#e040fb]/30 bg-[#e040fb]/10 text-[#ffd6ff]"
                  }`}
                >
                  {formStatus.message}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-5 flex w-full items-center justify-center cursor-pointer gap-4 rounded-xl border border-transparent bg-[#A855F7E5] px-6 py-2.5 text-base font-semibold text-[#e8e0ff] transition-colors hover:border-[#e8e0ff]/85 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
                <SendIcon />
              </button>
            </form>

            <div className="fade-up w-[473px] delay-2 order-1 lg:order-1 lg:pt-2 ">
              <h2 className="text-4xl text[#FFFFFF]  font-black ">Get in touch</h2>
              <p className="mt-4 max-w-xl text-base leading-6 text-[#FFFFFFB2]">
               We're here to answer any questions you may have about services, campaigns, and content strategy. Reach out and we'll respond <br /> as soon as we can.
              </p>

              <div className="mt-6 space-y-8 ">
                {contactCards.map((card) => (
                  <div
                    key={card.label}
                    className=" flex items-start gap-6"
                  >
                    <div className="bg-brand-gradient rounded-2xl flex h-14 w-14  shrink-0 items-center justify-center">
                      {card.icon()}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">{card.label}</h3>
                      <p className="mt-2 text-[15px] text-[#FFFFFFB2]">{card.value}</p>
                      {card.note && <p className="mt-2 text-sm text-[#A855F7]">{card.note}</p>}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-14">
                <h3 className="text-2xl font-bold ">Follow us</h3>
                <div className="mt-4 flex flex-wrap gap-6">
                  {socials.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.name}
                      title={social.name}
                      className="rounded-full flex bg-gray-800 border border-[#A855F7] h-14 w-14  items-center justify-center"
                    >
                      {social.icon()}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
      <ScaleCta />
    </main>
  );
}

function Badge({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border border-[#a855f7]/35 bg-[#a855f7]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#a855f7]">
      {children}
    </span>
  );
}

function Glow({ className }) {
  return <div className={`pointer-events-none absolute rounded-full opacity-25 blur-[95px] ${className}`} />;
}

function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function SendIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="m22 2-7 20-4-9-9-4Z" />
      <path d="M22 2 11 13" />
    </svg>
  );
}

function InstagramIcon() {
  return <SmallIcon path="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm5 6a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm5.5-.5h.01" />;
}

function LinkedInIcon() {
  return <SmallIcon path="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2zM4 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z" />;
}

function TwitterIcon() {
  return <SmallIcon path="M22 4.01c-.8.35-1.66.58-2.56.69a4.48 4.48 0 0 0 1.96-2.47 8.9 8.9 0 0 1-2.83 1.08A4.46 4.46 0 0 0 11 7.37c0 .35.04.69.11 1.01A12.65 12.65 0 0 1 1.92 3.72a4.46 4.46 0 0 0 1.38 5.95 4.43 4.43 0 0 1-2.02-.56v.06a4.46 4.46 0 0 0 3.58 4.37 4.5 4.5 0 0 1-2.01.08 4.47 4.47 0 0 0 4.16 3.09A8.94 8.94 0 0 1 1.47 18.6c-.36 0-.72-.02-1.07-.06A12.62 12.62 0 0 0 7.24 20.5c8.21 0 12.7-6.8 12.7-12.7v-.58A9.05 9.05 0 0 0 22 4.01Z" />;
}

function FacebookIcon() {
  return <SmallIcon path="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3Z" />;
}

function SmallIcon({ path }) {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={path} />
    </svg>
  );
}
