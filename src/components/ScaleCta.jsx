import { Link } from "react-router-dom";
import { motion as Motion } from "framer-motion";
// import ctaFrame from "../assets/portfolio/testimonials-cta-frame.png";
import image from "../assets/portfolio/Mask-group.svg";
import { Reveal } from "./MotionPrimitives";
export default function ScaleCta() {
  return (
    <Reveal as="section" className="relative overflow-hidden bg-[#0d0720] px-6 py-16">
      <div className="relative mx-auto max-w-6xl pt-24 md:pt-16">
        <Motion.div
          initial={{ opacity: 0, x: -120 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute bottom-0 left-6 z-20 hidden h-[300px] w-[38%] md:block lg:left-10 lg:h-[315px]"
        >
          <img
            src={image}
            alt=""
            aria-hidden="true"
            className="absolute bottom-0 left-0 h-auto max-h-full w-auto max-w-full object-contain object-bottom"
          />
        </Motion.div>

        <div
          className="relative overflow-hidden rounded-[28px] px-6 py-10 text-center shadow-[0_24px_90px_rgba(124,58,237,.24)] md:min-h-[270px] md:pl-[46%] md:pr-12 md:text-left"
          style={{
            background:
              "radial-gradient(circle at 22% 50%, rgba(124,58,237,.48), transparent 34%), linear-gradient(135deg, #3a0b66 0%, #7a1580 55%, #4a0d73 100%)",
          }}
        >
          <div className="relative z-10 ml-auto max-w-xl">
            <h2 className="text-2xl font-bold text-[#e8e0ff] md:text-3xl">
              Ready to scale your brand?
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[#e8e0ff]/80 md:mx-0">
              Let&apos;s build a content system that drives real growth, not just likes.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-4 sm:flex-row md:justify-start">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-transparent bg-gradient-to-r from-[#8b3bd1] to-[#e040fb] px-7 py-3 text-sm font-semibold text-white transition-colors hover:border-[#e8e0ff]/85"
              >
                Book a Call <span aria-hidden="true">-&gt;</span>
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-full border border-[#e8e0ff]/22 bg-[#1e1b3a]/35 px-7 py-3 text-sm font-semibold text-[#e8e0ff] transition-colors hover:border-[#e8e0ff]/60"
              >
                Contact Me
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
