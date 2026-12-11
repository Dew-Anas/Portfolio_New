
import { motion } from "motion/react";
import {
  LuArrowUpRight,
  LuMail,
  LuMessageCircle,
  LuSparkles,
} from "react-icons/lu";
import { email, socials } from "../data/contact";

const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
};

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden px-4 py-24 sm:px-6 sm:py-28 md:px-8 lg:px-10 lg:py-36"
    >
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-40 top-10 h-80 w-80 rounded-full bg-violet/10 blur-[120px]" />
        <div className="absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-lime/10 blur-[120px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      </div>

      <div className="mx-auto w-full max-w-6xl">
        {/* Section heading */}
        <motion.div {...reveal}>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted sm:text-xs">
            <span className="text-lime">04</span> — Get in touch
          </p>

          <div className="mt-8 grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-9">
              <h2 className="font-display text-[clamp(3.5rem,10vw,8.5rem)] font-extrabold leading-[0.88] tracking-[-0.07em]">
                Have a project
                <br />
                <span className="font-serif font-normal italic tracking-[-0.04em] text-violet">
                  in mind?
                </span>
              </h2>
            </div>

            <div className="md:col-span-3 md:pb-2">
              <p className="max-w-xs text-sm leading-7 text-muted sm:text-base">
                Great ideas start with a conversation. Let's connect and
                explore what we can build together.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Main contact card */}
        <motion.div
          {...reveal}
          transition={{ ...reveal.transition, delay: 0.12 }}
          className="relative mt-14 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101B2A]/80 p-6 shadow-2xl shadow-black/20 backdrop-blur-xl sm:mt-20 sm:rounded-3xl sm:p-10 md:p-14"
        >
          {/* Card glow */}
          <div className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full bg-violet/10 blur-[90px]" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-lime/10 blur-[90px]" />

          <div className="relative grid gap-12 md:grid-cols-12 md:items-center">
            {/* Left content */}
            <div className="md:col-span-7">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted sm:text-xs">
                <LuMail className="text-lime" size={15} />
                Direct contact
              </div>

              <h3 className="mt-6 max-w-xl font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl">
                Let's turn your
                <span className="font-serif font-normal italic text-lime">
                  {" "}ideas
                </span>
                {" "}into reality.
              </h3>

              <p className="mt-5 max-w-md text-sm leading-7 text-muted sm:text-base sm:leading-8">
                I'm currently looking for opportunities as a MERN Stack
                Developer. Whether it's a full-time role, collaboration,
                or an interesting project, I'd love to hear from you.
              </p>

              {/* Email CTA */}
              <motion.a
                href={`mailto:${email}`}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                className="group mt-8 inline-flex max-w-full items-center gap-4 rounded-full bg-lime px-5 py-3.5 text-sm font-semibold text-[#08111D] transition-shadow duration-300 hover:shadow-[0_0_35px_rgba(190,242,100,0.2)] sm:px-7 sm:py-4 sm:text-base"
              >
                <span className="break-all">Let's talk</span>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#08111D]/10 transition-transform duration-300 group-hover:rotate-45">
                  <LuArrowUpRight size={19} />
                </span>
              </motion.a>
            </div>

            {/* Right content */}
            <div className="relative md:col-span-5">
              <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5 sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
                    Contact details
                  </span>
                  <LuSparkles className="text-violet" size={18} />
                </div>

                <div className="mt-8">
                  <p className="text-xs text-muted">Email address</p>
                  <a
                    href={`mailto:${email}`}
                    className="mt-2 block break-all text-sm font-medium text-ink transition-colors hover:text-lime sm:text-base"
                  >
                    {email}
                  </a>
                </div>

                <div className="my-7 h-px bg-white/[0.08]" />

                <div className="flex items-center gap-3">
                  <span className="relative flex h-2.5 w-2.5 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-50" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-lime" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-ink">
                      Open to opportunities
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      Available for professional connections
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2 px-2 text-xs text-muted">
                <LuMessageCircle size={14} className="text-lime" />
                Usually happy to hear from you.
              </div>
            </div>
          </div>
        </motion.div>

        {/* Social links */}
        <motion.div
          {...reveal}
          transition={{ ...reveal.transition, delay: 0.2 }}
          className="mt-12 flex flex-col justify-between gap-6 sm:mt-16 md:flex-row md:items-center"
        >
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              Find me online
            </p>
            <p className="mt-2 text-sm text-ink">
              Let's connect beyond email.
            </p>
          </div>

          <ul className="flex flex-wrap gap-3">
            {socials.map((social, index) => (
              <motion.li
                key={social.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
              >
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 rounded-full border border-white/[0.09] bg-white/[0.025] px-4 py-3 text-xs font-medium text-muted transition-all duration-300 hover:border-lime/40 hover:bg-lime/[0.06] hover:text-lime sm:text-sm"
                >
                  {social.label}
                  <LuArrowUpRight
                    size={15}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Bottom decoration */}
        <div className="mt-16 h-px bg-gradient-to-r from-transparent via-border to-transparent sm:mt-20" />
      </div>
    </section>
  );
}
