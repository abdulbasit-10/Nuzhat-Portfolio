import { Link } from "react-router-dom";
import { motion as Motion } from "framer-motion";
// import ctaFrame from "../assets/portfolio/testimonials-cta-frame.png";
import image from "../assets/portfolio/image.png";
import { Reveal } from "./MotionPrimitives";

function ArrowIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M5 12H19M12 19L19 12L12 5"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="white"
      />
    </svg>
  );
}

export default function ScaleCta() {
  return (
    <Reveal as="section" className="relative overflow-hidden  px-6 py-16 sm:py-20">
      <div className="relative mx-auto max-w-7xl pt-20 md:pt-12">
        <Motion.div
          initial={{ opacity: 0, x: -120 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute bottom-0 left-10 z-20 hidden h-[285px] w-[38%] md:block lg:left-20 lg:h-[390px]"
        >
          <img
            src={image}
            alt=""
            aria-hidden="true"
            className="absolute bottom-0 left-0 h-auto max-h-full w-auto max-w-full object-contain object-bottom"
          />
        </Motion.div>

        <div
          className="relative overflow-hidden rounded-3xl px-6 py-10 text-center  sm:px-10 sm:py-12 md:min-h-[270px] md:pl-[46%] md:pr-12 md:text-left"
          style={{
            background:
              "linear-gradient(94.52deg, rgba(255, 255, 255, 0.04) 0%, rgba(108, 43, 255, 0.12) 0.01%, rgba(255, 46, 159, 0.11) 97.9%)",
          }}
        >
          <div className="relative z-10 ml-auto max-w-xl">
            <h2 className="text-3xl font-black leading-tight text-white sm:text-4xl">
              Let’s work together
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-xs leading-6 text-[#e8e0ff] sm:text-base md:mx-0">
              Ready to grow your brand with content that performs?
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row md:justify-start">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-gradient py-2 px-6 text-xs font-bold text-white transition-colors hover:bg-brand-gradient-hover sm:text-sm"
              >
                Book a Call{" "}
                <span>
                  <ArrowIcon />
                </span>
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-full border border-white bg-[#1e1b3a]/35 px-6 py-2.5 text-xs font-bold text-white transition-colors hover:border-white/80 sm:text-sm"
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