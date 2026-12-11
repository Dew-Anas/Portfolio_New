import { useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
} from "motion/react";

import {
  LuArrowUpRight,
  LuCode,
  LuDownload,
  LuFileText,
  LuMapPin,
  LuSparkles,
  LuBriefcase,
} from "react-icons/lu";

import CVModal, { CV_URL, CV_FILE_NAME } from "./CVModal";

const technologies = ["React", "Node.js", "Express", "MongoDB"];

export default function Hero() {
  const ref = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const [cvOpen, setCvOpen] = useState(false);

  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0 },
  };

  const transition = {
    duration: 0.7,
    ease: [0.22, 1, 0.36, 1],
  };

  return (
    <section
      id="top"
      ref={ref}
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-bg px-5 pb-20 pt-28 sm:px-8 sm:pb-24 sm:pt-32 lg:px-12"
    >
      {/* Background effects */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -right-32 top-0 h-[320px] w-[320px] rounded-full bg-violet/15 blur-[120px] sm:h-[500px] sm:w-[500px]" />

        <div className="absolute -bottom-40 -left-32 h-[320px] w-[320px] rounded-full bg-lime/10 blur-[120px] sm:h-[450px] sm:w-[450px]" />

        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] bg-[size:60px_60px] opacity-[0.10] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      </div>

      {/* Main content */}
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 md:grid-cols-12 md:gap-8 lg:gap-16">

        {/* Profile image - first on mobile, right on desktop */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94, x: 25 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ ...transition, delay: 0.15 }}
          className="relative order-1 mx-auto w-full max-w-[280px] sm:max-w-[340px] md:order-2 md:col-span-5 md:max-w-none lg:col-span-5"
        >
          <div className="relative mx-auto aspect-[0.88/1] w-full max-w-[290px] sm:max-w-[350px] lg:max-w-[410px]">

            {/* Image glow */}
            <div className="absolute inset-8 rounded-full bg-violet/15 blur-[65px]" />

            {/* Outer decorative ring */}
            <motion.div
              animate={shouldReduceMotion ? {} : { rotate: 360 }}
              transition={{
                duration: 40,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-0 rounded-[48%] border border-dashed border-lime/30"
            />

            {/* Inner decorative ring */}
            <div className="absolute inset-[3%] rounded-[48%] border border-violet/20" />

            {/* Profile image */}
            <div className="absolute inset-[7%] overflow-hidden rounded-[46%] border border-white/10 bg-surface p-2 shadow-2xl shadow-black/40">
              <div className="h-full w-full overflow-hidden rounded-[46%] bg-bg">
                <img
                  src="/images/h1.png"
                  alt="Mohemad Anas - MERN Stack Developer"
                  loading="eager"
                  fetchPriority="high"
                  className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>

            {/* Floating specialty card */}
            <motion.div
              animate={shouldReduceMotion ? {} : { y: [0, -9, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -left-3 top-[22%] flex items-center gap-2.5 rounded-xl border border-border bg-surface/95 px-3 py-3 shadow-xl backdrop-blur-xl sm:-left-8 sm:px-4"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-lime/10 text-lime">
                <LuCode size={18} />
              </span>

              <div>
                <p className="font-mono text-[9px] uppercase tracking-wider text-muted">
                  Speciality
                </p>
                <p className="mt-0.5 text-xs font-bold text-ink">
                  MERN Stack
                </p>
              </div>
            </motion.div>

            {/* Internship card */}
            <motion.div
              animate={shouldReduceMotion ? {} : { y: [0, 9, 0] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -right-2 bottom-[17%] rounded-xl border border-border bg-surface/95 px-3 py-3 shadow-xl backdrop-blur-xl sm:-right-7 sm:px-4"
            >
              <div className="flex items-center gap-2">
                <LuBriefcase size={14} className="text-lime" />
                <span className="font-mono text-[9px] uppercase tracking-wider text-muted">
                  Experience
                </span>
              </div>

              <p className="mt-1.5 font-display text-xl font-bold text-ink">
                6 Months
              </p>

              <p className="mt-0.5 text-[10px] text-muted">
                Aptron Solutions
              </p>
            </motion.div>

            {/* Decorative accent */}
            <span className="absolute right-[13%] top-[12%] h-3 w-3 rounded-full bg-lime shadow-[0_0_20px_rgba(163,230,53,0.8)]" />

            <span className="absolute bottom-[12%] left-[12%] h-2 w-2 rounded-full bg-violet shadow-[0_0_16px_rgba(167,139,250,0.8)]" />
          </div>
        </motion.div>

        {/* Introduction - below image on mobile, left on desktop */}
        <div className="relative z-10 order-2 min-w-0 md:order-1 md:col-span-7 lg:col-span-7">

          {/* Role and location */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ ...transition, delay: 0.25 }}
            className="mb-7 flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-lime/20 bg-lime/[0.06] px-3.5 py-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-50" />
                <span className="relative h-2 w-2 rounded-full bg-lime" />
              </span>

              <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-lime sm:text-xs">
                MERN Stack Developer
              </span>
            </span>

            <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted sm:text-xs">
              <LuMapPin size={13} />
              Sri Lanka
            </span>
          </motion.div>

          {/* Name */}
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ ...transition, delay: 0.35 }}
            className="font-mono text-xs uppercase tracking-[0.18em] text-muted sm:text-sm"
          >
            Hello, I'm{" "}
            <span className="font-semibold text-lime">
              Mohemad Anas
            </span>
          </motion.p>

          {/* Main headline */}
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ ...transition, delay: 0.45 }}
            className="mt-5 max-w-4xl font-display text-[clamp(3.2rem,8vw,7.2rem)] font-extrabold leading-[0.94] tracking-[-0.065em] text-ink sm:mt-7"
          >
            I build
            <br />

            <span className="relative inline-block font-serif font-normal italic tracking-[-0.045em] text-violet">
              digital
              <span className="absolute -bottom-1 left-0 h-[3px] w-[72%] rounded-full bg-lime/70" />
            </span>

            <br />

            experiences<span className="text-lime">.</span>
          </motion.h1>

          {/* Short description */}
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ ...transition, delay: 0.6 }}
            className="mt-6 max-w-xl text-sm leading-7 text-muted sm:mt-8 sm:text-base sm:leading-8 lg:text-lg"
          >
            I create modern, responsive web applications
            with a focus on clean design, practical functionality
            and meaningful user experiences.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ ...transition, delay: 0.75 }}
            className="mt-8 flex flex-col gap-3 min-[520px]:flex-row min-[520px]:flex-wrap min-[520px]:items-center sm:mt-10"
          >
            {/* Primary */}
            <motion.a
              href="#work"
              whileHover={shouldReduceMotion ? {} : { y: -4 }}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-lime px-7 py-3.5 text-sm font-bold text-bg transition-all duration-300 hover:shadow-[0_8px_35px_rgba(163,230,53,0.2)]"
            >
              Explore My Work

              <LuArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </motion.a>

            {/* CV split button: View | Download */}
            <div className="inline-flex min-h-12 items-stretch overflow-hidden rounded-full border border-border bg-white/[0.02] transition-colors duration-300 hover:border-lime/40">
              <button
                type="button"
                onClick={() => setCvOpen(true)}
                className="group flex flex-1 items-center justify-center gap-2.5 px-6 text-sm font-semibold text-ink transition-colors duration-300 hover:bg-lime/[0.05] hover:text-lime"
              >
                <LuFileText size={16} className="text-lime" />
                View CV
              </button>

              <span aria-hidden="true" className="w-px self-stretch bg-border" />

              <a
                href={CV_URL}
                download={CV_FILE_NAME}
                aria-label="Download CV"
                title="Download CV"
                className="group flex w-14 items-center justify-center text-muted transition-colors duration-300 hover:bg-lime hover:text-bg"
              >
                <LuDownload
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-y-0.5"
                />
              </a>
            </div>

            {/* Tertiary */}
            <a
              href="#contact"
              className="group inline-flex min-h-12 items-center justify-center gap-2 px-2 text-sm font-semibold text-muted transition-colors duration-300 hover:text-lime"
            >
              <span className="border-b border-transparent pb-0.5 transition-colors duration-300 group-hover:border-lime/60">
                Let's Connect
              </span>

              <LuArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </motion.div>

          {/* Technology stack */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ ...transition, delay: 0.9 }}
            className="mt-10 border-t border-border/70 pt-6 sm:mt-12"
          >
            <div className="flex flex-wrap items-center gap-x-5 gap-y-4">
              <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-muted">
                <LuSparkles size={14} className="text-lime" />
                Tech Stack
              </span>

              {technologies.map((tech) => (
                <span
                  key={tech}
                  className="text-xs font-medium text-muted transition-colors duration-300 hover:text-lime sm:text-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#work"
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted transition-colors hover:text-lime sm:flex"
      >
        <span className="font-mono text-[9px] uppercase tracking-[0.2em]">
          Scroll to explore
        </span>

        <motion.span
          animate={shouldReduceMotion ? {} : { y: [0, 6, 0] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <LuArrowUpRight size={16} className="rotate-45" />
        </motion.span>
      </motion.a>

      {/* CV preview modal */}
      <CVModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </section>
  );
}