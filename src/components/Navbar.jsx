
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  LuArrowUpRight,
  LuMenu,
  LuX,
} from "react-icons/lu";

const links = [
  { id: "work", label: "Work", number: "01" },
  { id: "skills", label: "Skills", number: "02" },
  { id: "about", label: "About", number: "03" },
  { id: "contact", label: "Contact", number: "04" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("work");
  const [menuOpen, setMenuOpen] = useState(false);

  // Detect the active section while scrolling
  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => b.intersectionRatio - a.intersectionRatio
          );

        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: [0, 0.15, 0.3, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  // Close the mobile menu after navigation
  const handleLinkClick = (id) => {
    setActiveSection(id);
    setMenuOpen(false);
  };

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Navbar background */}
      <div className="absolute inset-0 border-b border-white/[0.07] bg-[#080F1A]/90 shadow-lg shadow-black/10 backdrop-blur-2xl" />

      <nav className="relative mx-auto flex h-[74px] max-w-7xl items-center justify-between px-5 sm:h-[80px] sm:px-8 lg:px-12">

        {/* Brand Logo */}
        <a
          href="#top"
          onClick={() => handleLinkClick("work")}
          aria-label="Anas - Back to home"
          className="group relative z-10 flex shrink-0 items-center"
        >
          <div className="flex h-12 w-28 items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-105 sm:h-14 sm:w-32">
            <img
              src="/images/logo.png"
              alt="Anas Software Engineer"
              className="h-full w-full object-contain"
            />
          </div>
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden items-center gap-2 md:flex lg:gap-3">
          {links.map((link) => {
            const isActive = activeSection === link.id;

            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={() => handleLinkClick(link.id)}
                  className={`group relative flex items-center gap-2 rounded-full px-5 py-3 font-mono text-[12px] font-semibold uppercase tracking-[0.12em] transition-all duration-300 lg:px-6 lg:text-[13px] ${
                    isActive
                      ? "bg-lime-400/[0.09] text-lime-400"
                      : "text-slate-400 hover:bg-white/[0.05] hover:text-white"
                  }`}
                >
                  <span>{link.label}</span>

                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-dot"
                      className="h-1.5 w-1.5 rounded-full bg-lime-400 shadow-[0_0_10px_rgba(163,230,53,0.8)]"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 28,
                      }}
                    />
                  )}

                  <motion.span
                    layoutId="navbar-active-indicator"
                    className={`absolute bottom-1 left-5 right-5 h-[2px] rounded-full bg-lime-400 shadow-[0_0_14px_rgba(163,230,53,0.65)] ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 30,
                    }}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        {/* Desktop CTA */}
        <a
          href="#contact"
          onClick={() => handleLinkClick("contact")}
          className="group hidden min-h-11 items-center gap-2 rounded-full border border-lime-400/30 bg-lime-400/[0.09] px-6 py-3 text-[13px] font-semibold tracking-wide text-lime-400 shadow-[0_0_20px_rgba(163,230,53,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-lime-400 hover:bg-lime-400 hover:text-[#080F1A] hover:shadow-[0_0_24px_rgba(163,230,53,0.16)] md:inline-flex"
        >
          Let's Talk

          <LuArrowUpRight
            size={16}
            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </a>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          className="relative z-10 flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white transition-all duration-300 hover:border-lime-400/40 hover:bg-lime-400/[0.08] hover:text-lime-400 md:hidden"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={menuOpen ? "close" : "menu"}
              initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
              transition={{ duration: 0.18 }}
            >
              {menuOpen ? <LuX size={22} /> : <LuMenu size={22} />}
            </motion.span>
          </AnimatePresence>
        </button>
      </nav>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="relative overflow-hidden border-b border-white/[0.08] bg-[#080F1A]/[0.98] backdrop-blur-2xl md:hidden"
          >
            <div className="mx-auto max-w-7xl px-5 pb-6 pt-5 sm:px-8">

              <div className="mb-5 flex items-center justify-between">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                  Navigation
                </p>

                <span className="font-mono text-[10px] text-lime-400">
                  ANAS.DEV
                </span>
              </div>

              <div className="space-y-2">
                {links.map((link, index) => {
                  const isActive = activeSection === link.id;

                  return (
                    <motion.a
                      key={link.id}
                      href={`#${link.id}`}
                      onClick={() => handleLinkClick(link.id)}
                      initial={{ opacity: 0, x: -15 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: index * 0.05,
                        duration: 0.25,
                      }}
                      className={`flex min-h-[58px] items-center justify-between rounded-xl border px-5 py-3 transition-all duration-300 ${
                        isActive
                          ? "border-lime-400/20 bg-lime-400/[0.08] text-lime-400"
                          : "border-white/[0.05] bg-white/[0.02] text-slate-300 hover:border-white/15 hover:bg-white/[0.05] hover:text-white"
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <span className="font-mono text-[10px] text-slate-500">
                          {link.number}
                        </span>

                        <span className="text-sm font-semibold tracking-wide">
                          {link.label}
                        </span>
                      </div>

                      <LuArrowUpRight
                        size={18}
                        className={isActive ? "text-lime-400" : "text-slate-500"}
                      />
                    </motion.a>
                  );
                })}
              </div>

              <a
                href="#contact"
                onClick={() => handleLinkClick("contact")}
                className="mt-5 flex min-h-12 items-center justify-center gap-2 rounded-xl bg-lime-400 px-5 py-3 text-sm font-bold text-[#080F1A] transition-all duration-300 hover:bg-lime-300"
              >
                Let's Talk
                <LuArrowUpRight size={17} />
              </a>

              <p className="mt-5 text-center font-mono text-[9px] uppercase tracking-[0.18em] text-slate-600">
                Building Digital Experiences
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
