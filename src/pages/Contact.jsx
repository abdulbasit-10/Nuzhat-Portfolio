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
  .contact-card { transition: border-color .3s; 
   border-color: rgba(168,85,247,.55);
  }
  // .contact-card:hover {
  //   border-color: rgba(168,85,247,.55);
  // }
 
 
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
    <main className="min-h-screen overflow-hidden bg-[#140730] pt-[68px] text-[#e8e0ff]">
  <style>{pageStyles}</style>

  <Reveal as="section" className="relative  px-0 pb-14 pt-8 sm:px-6 sm:pb-20 sm:pt-12">
    {/* <Glow className="glow-float-reverse left-[-120px] top-1/2 h-[260px] w-[260px] bg-[#7c3aed] sm:left-[120px] sm:h-[360px] sm:w-[360px]" /> */}

    <div className="relative  z-10 mx-auto w-full max-w-6xl pt-10 sm:pt-[70px]">
      {/* Heading */}
      <div className="fade-up mx-auto mb-8 max-w-3xl text-center sm:mb-10">
        <div className="contact-heading rounded-sm px-3 py-3 sm:px-4 md:px-8 md:py-4">
          <h1 className="mb-5 bg-brand-gradient bg-clip-text text-2xl font-black leading-tight text-transparent sm:mb-8 md:text-5xl">
            Let&apos;s Build Something Great Together
          </h1>
          <p className="mx-auto mt-3 mb-6 max-w-xl text-sm leading-6 text-[#FFFFFF80] sm:mb-10 sm:text-base sm:leading-7">
            Ready to start your project? Get in touch today and let&apos;s discuss
            how we can bring your vision to life.
          </p>
        </div>
      </div>

      {/* Layout */}
      <div className="contact-layout sm:mb-10  grid w-full grid-cols-1 gap-8 rounded-2xl p-0 sm:p-5 md:p-8 lg:grid-cols-2 lg:gap-10">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          action={formspreeEndpoint}
          method="POST"
        className="contact-card fade-up delay-1  order-2 w-full max-w-none rounded-xl border-0 bg-[#E8E0FF14] p-4 sm:border-2 sm:border-[#A855F7] sm:p-6 md:p-8"
        >
          <input type="hidden" name="_subject" value="New portfolio contact message" />
          <input type="hidden" name="recipient" value={recipientEmail} />

          <label className="block text-sm font-semibold text-[#e8e0ff]" htmlFor="name">
            Name *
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
            className="mt-5 flex w-full cursor-pointer items-center justify-center gap-3 rounded-xl border border-transparent bg-[#A855F7E5] px-6 py-2.5 text-base font-semibold text-[#e8e0ff] transition-colors hover:border-[#e8e0ff]/85 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Sending..." : "Send Message"}
            <SendIcon />
          </button>
        </form>

        {/* Contact info */}
        <div className="fade-up delay-2 order-1 w-full min-w-0 lg:pt-2  px-7 sm:px-0">
          <h2 className="text-[16px] sm:text-left text-center font-black text-white sm:text-4xl">Get in touch</h2>
          <p className="mt-4 max-w-xl sm:text-left text-center  text-sm leading-6 text-[#FFFFFFB2] mb-10 sm:text-base">
            We&apos;re here to answer any questions you may have about services,
            campaigns, and content strategy. Reach out and we&apos;ll respond
            <br className="hidden sm:block" /> as soon as we can.
          </p>

          <div className="mt-6 space-y-6 sm:space-y-8 ">
            {contactCards.map((card) => (
              <div key={card.label} className="flex items-start gap-4 sm:gap-6 ">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl  sm:h-14 sm:w-14"
                style={{background: "linear-gradient(142.64deg, rgba(108, 43, 255, 0.35) 14.66%, rgba(255, 46, 159, 0.35) 84.23%)"}}>
                  {card.icon()}
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-bold text-white sm:text-lg">{card.label}</h3>
                  <p className="mt-1 break-words text-sm text-[#FFFFFFB2] sm:mt-2 sm:text-[15px]">
                    {card.value}
                  </p>
                  {card.note && (
                    <p className="mt-1 text-xs text-[#A855F7] sm:mt-2 sm:text-sm">{card.note}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center sm:mt-14 sm:text-left ">
            <h3 className="text-lg font-bold sm:text-2xl">Follow us</h3>
            <div className="mt-4 flex flex-wrap justify-center gap-4 sm:justify-start sm:gap-6">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#A855F7] bg-gray-800 sm:h-14 sm:w-14"
                >
                  {social.icon()}
                </a>
              ))}
            </div>
          </div>
          <Glow className="glow-float-reverse left-[-100px] top-100 h-[260px] w-[260px] rounded-full bg-[linear-gradient(180deg,rgba(108,43,255,0.2)_0%,rgba(255,46,159,0.3)_100%)] blur-[40px] sm:left-[100px] sm:h-[360px] sm:w-[360px]" />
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
