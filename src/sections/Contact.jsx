
import { motion } from "motion/react";
import { email, socials } from "../data/contact";

export default function Contact() {
  return (
    <section
      id="contact"
      className="overflow-hidden px-4 pb-16 pt-20 sm:px-6 sm:pb-20 sm:pt-24 md:px-8 md:pb-24 md:pt-28 lg:px-10 lg:pt-32"
    >
      <div className="mx-auto w-full max-w-6xl">
        {/* Section label */}
        <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted sm:text-xs sm:tracking-widest">
          <span className="text-lime">04</span> — Contact
        </p>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-5 break-words font-display text-[clamp(2.75rem,9vw,8rem)] font-extrabold leading-[0.98] tracking-tight sm:mt-6"
        >
          Let's{" "}
          <span className="font-serif font-normal italic text-violet">
            talk
          </span>
        </motion.h2>

        {/* Description */}
        <p className="mt-5 max-w-xl text-base leading-7 text-muted sm:mt-7 sm:text-lg sm:leading-8">
          I'm looking for my first full-time role as a MERN developer.
          If you have an opening or a project, write to me.
        </p>

        {/* Email link */}
        <a
          href={`mailto:${email}`}
          className="mt-7 inline-block max-w-full break-all border-b border-lime pb-2 font-display text-lg font-medium leading-relaxed text-lime transition-opacity hover:opacity-70 sm:mt-9 sm:text-2xl md:text-3xl lg:text-4xl"
        >
          {email}
        </a>

        {/* Social links */}
        <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-4 font-mono text-[10px] uppercase tracking-wider sm:mt-12 sm:gap-x-8 sm:text-xs sm:tracking-widest">
          {socials.map((social) => (
            <li key={social.label} className="min-w-0">
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block break-words text-muted transition-colors duration-200 hover:text-ink"
              >
                {social.label} ↗
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
