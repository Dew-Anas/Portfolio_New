import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

const words = ["I", "build", "reliable", "web", "apps", "end", "to", "end."];
const italicWord = "reliable";

export default function Hero() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const numberY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[100svh] items-center overflow-hidden px-4 pb-12 pt-24 sm:px-6 sm:pb-16 sm:pt-28 md:px-8 md:py-24 lg:px-10"
    >
      {/* Decorative background number */}
      <motion.span
        aria-hidden="true"
        style={{
          y: numberY,
          color: "transparent",
          WebkitTextStroke: "1px var(--color-border)",
        }}
        className="pointer-events-none absolute right-0 top-20 select-none font-display text-[8rem] font-extrabold leading-none opacity-50 sm:right-2 sm:text-[12rem] md:-right-2 md:top-16 md:text-[17rem] lg:right-0 lg:text-[22rem]"
      >
        01
      </motion.span>

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 sm:gap-10 md:grid-cols-12 md:gap-8 lg:gap-12">
        {/* Text content */}
        <motion.div
          style={{ y: textY, opacity: fade }}
          className="relative z-10 min-w-0 md:col-span-7"
        >
          <p className="max-w-full break-words font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-muted sm:text-xs sm:tracking-widest">
            <span className="text-lime">[ Mohemad Anas ]</span> — Full-stack
            developer, Sri Lanka
          </p>

          <h1 className="mt-5 max-w-full font-display text-[clamp(2.65rem,8vw,7rem)] font-extrabold leading-[0.98] tracking-tight sm:mt-6">
            {words.map((word, i) => (
              <span
                key={i}
                className="mr-[0.2em] inline-block overflow-hidden align-bottom"
              >
                <motion.span
                  className={
                    word === italicWord
                      ? "inline-block font-serif font-normal italic text-violet"
                      : "inline-block"
                  }
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: 0.8,
                    delay: 0.15 + i * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="mt-5 max-w-xl text-base leading-7 text-muted sm:mt-7 sm:text-lg sm:leading-8 md:mt-8"
          >
            MERN developer. I completed a 6-month internship at Aptron Solutions
            and I'm now looking for my first full-time role.
          </motion.p>
        </motion.div>

        {/* Responsive profile picture */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.9,
            delay: 0.3,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative z-10 flex min-w-0 justify-center md:col-span-5 md:justify-end"
        >
          <div className="aspect-square w-[min(68vw,250px)] overflow-hidden rounded-full border-2 border-border/70 p-1.5 sm:w-[min(60vw,300px)] md:w-full md:max-w-[320px] lg:max-w-[380px] xl:max-w-[400px]">
            <img
              src="/images/Picture1.png"
              alt="Mohemad Anas — Full-stack developer"
              loading="eager"
              fetchPriority="high"
              className="h-full w-full rounded-full object-cover object-top"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
