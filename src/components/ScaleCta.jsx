import { Link } from "react-router-dom";
import { motion as Motion } from "framer-motion";
// import ctaFrame from "../assets/portfolio/testimonials-cta-frame.png";
import image from "../assets/portfolio/Mask-group.svg";
import { Reveal } from "./MotionPrimitives";
export default function ScaleCta() {
  return (
    <Reveal as="section" className="relative overflow-hidden bg-[#0d0720] px-6 py-16 sm:py-20">
      <div className="relative mx-auto max-w-6xl pt-20 md:pt-12">
        <Motion.div
          initial={{ opacity: 0, x: -120 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute bottom-0 left-6 z-20 hidden h-[285px] w-[38%] md:block lg:left-10 lg:h-[315px]"
        >
          <img
            src={image}
            alt=""
            aria-hidden="true"
            className="absolute bottom-0 left-0 h-auto max-h-full w-auto max-w-full object-contain object-bottom"
          />
        </Motion.div>

        <div
          className="relative overflow-hidden rounded-2xl px-6 py-10 text-center shadow-[0_24px_90px_rgba(124,58,237,.24)] sm:px-10 sm:py-12 md:min-h-[270px] md:pl-[46%] md:pr-12 md:text-left"
          style={{
            background:
              "radial-gradient(circle at 20% 50%, rgba(124,58,237,.62), transparent 34%), linear-gradient(110deg, #8b1c9e 0%, #6b20c8 52%, #4721d0 100%)",
          }}
        >
          <div className="relative z-10 ml-auto max-w-xl">
            <h2 className="text-3xl font-black leading-tight text-white sm:text-4xl">
              Ready to scale your brand?
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-xs leading-6 text-[#e8e0ff] sm:text-sm md:mx-0">
              Let&apos;s build a content system that drives real growth, not just likes.
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row md:justify-start">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-transparent bg-gradient-to-r from-[#7c3aed] to-[#e040fb] px-6 py-2.5 text-xs font-bold text-white transition-colors hover:border-[#e8e0ff]/85 sm:text-sm"
              >
                Book a Call <span aria-hidden="true">-&gt;</span>
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-full border border-white/40 bg-[#1e1b3a]/35 px-6 py-2.5 text-xs font-bold text-white transition-colors hover:border-white/80 sm:text-sm"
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
