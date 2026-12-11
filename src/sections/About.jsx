
import { motion } from "motion/react";
import {
  LuBriefcase,
  LuCheck,
  LuArrowUpRight,
} from "react-icons/lu";

import { aboutParagraphs, aboutFacts } from "../data/about";

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-10% 0px" },
  transition: {
    duration: 0.7,
    ease: [0.22, 1, 0.36, 1],
  },
};

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden px-5 py-20 sm:px-8 sm:py-24 md:px-10 md:py-28 lg:px-12 lg:py-32"
    >
      {/* Background Decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-20 h-80 w-80 rounded-full bg-violet/5 blur-[110px]"
      />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-12 md:grid-cols-12 md:gap-10 lg:gap-16">

        {/* LEFT CONTENT */}
        <div className="min-w-0 md:col-span-5">

          {/* Section Label */}
          <motion.p
            {...reveal}
            className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted sm:text-xs"
          >
            <span className="text-lime">03</span> — About Me
          </motion.p>

          {/* Heading */}
          <motion.h2
            {...reveal}
            transition={{ ...reveal.transition, delay: 0.1 }}
            className="mt-5 max-w-lg break-words font-display text-[clamp(2.5rem,6vw,5rem)] font-extrabold leading-[1.02] tracking-[-0.05em] text-ink"
          >
            A little about{" "}
            <span className="font-serif font-normal italic text-violet">
              me.
            </span>
          </motion.h2>

          {/* Short Intro */}
          <motion.p
            {...reveal}
            transition={{ ...reveal.transition, delay: 0.2 }}
            className="mt-6 max-w-md text-sm leading-7 text-muted sm:text-base sm:leading-8"
          >
            A passionate developer focused on creating meaningful digital
            experiences through clean code, thoughtful design and continuous
            learning.
          </motion.p>

          {/* Personal Facts */}
          <motion.div
            {...reveal}
            transition={{ ...reveal.transition, delay: 0.3 }}
            className="mt-10 border-y border-border"
          >
            <dl>
              {aboutFacts.map((fact, index) => (
                <div
                  key={fact.label}
                  className="grid grid-cols-[minmax(100px,0.8fr)_1.5fr] gap-3 border-b border-border py-4 last:border-b-0 sm:gap-5"
                >
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-muted sm:text-xs">
                    {fact.label}
                  </dt>

                  <dd className="break-words text-right text-sm font-medium leading-6 text-ink sm:text-left">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="min-w-0 md:col-span-7 md:pt-16 lg:pt-24">

          {/* Internship Experience Card */}
          <motion.div
            {...reveal}
            transition={{ ...reveal.transition, delay: 0.15 }}
            className="group relative mb-10 overflow-hidden rounded-2xl border border-border bg-surface p-5 shadow-xl shadow-black/10 transition-all duration-500 hover:border-lime/30 sm:p-7"
          >
            {/* Card Glow */}
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-lime/5 blur-3xl transition-opacity duration-500 group-hover:bg-lime/10" />

            <div className="relative">

              {/* Card Header */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.15em] text-muted sm:text-xs">
                  <LuBriefcase size={15} className="text-lime" />
                  Professional Experience
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-lime/20 bg-lime/5 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-lime">
                  <LuCheck size={12} />
                  Completed
                </span>
              </div>

              {/* Company */}
              <div className="mt-7">
                <p className="font-mono text-xs uppercase tracking-wider text-muted">
                  Internship
                </p>

                <h3 className="mt-2 break-words font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                  Aptron Solutions
                </h3>

                <p className="mt-2 text-sm leading-6 text-muted">
                  Professional Internship Experience
                </p>
              </div>

              {/* Duration */}
              <div className="mt-7 flex flex-wrap items-end justify-between gap-4 border-t border-border pt-5">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted">
                    Duration
                  </p>

                  <p className="mt-1 font-display text-2xl font-bold text-lime">
                    6 Months
                  </p>
                </div>

                <div className="flex items-center gap-2 text-xs font-medium text-muted">
                  <span className="h-2 w-2 rounded-full bg-lime" />
                  Successfully Completed
                </div>
              </div>
            </div>
          </motion.div>

          {/* About Paragraphs */}
          <div className="space-y-7 sm:space-y-9">
            {aboutParagraphs.map((text, index) => (
              <motion.p
                key={index}
                {...reveal}
                transition={{
                  ...reveal.transition,
                  delay: 0.2 + index * 0.12,
                }}
                className={
                  index === 0
                    ? "max-w-2xl font-serif text-2xl italic leading-snug text-ink sm:text-3xl md:text-4xl"
                    : "max-w-xl text-sm leading-8 text-muted sm:text-base sm:leading-8"
                }
              >
                {text}
              </motion.p>
            ))}
          </div>

          {/* Bottom Highlight */}
          <motion.div
            {...reveal}
            transition={{ ...reveal.transition, delay: 0.4 }}
            className="mt-10 flex items-center gap-3 border-t border-border pt-6"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-lime/20 bg-lime/5 text-lime">
              <LuArrowUpRight size={18} />
            </span>

            <p className="text-xs leading-6 text-muted sm:text-sm">
              Always learning, building and improving as a developer.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
