import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  LuDownload,
  LuExternalLink,
  LuFileText,
  LuX,
} from "react-icons/lu";

export const CV_URL = "/cv/Mohemad-Anas-CV.pdf";
export const CV_FILE_NAME = "Mohemad-Anas-CV.pdf";

export default function CVModal({ open, onClose }) {
  const closeRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKeyDown);
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] flex items-end justify-center bg-black/70 p-0 backdrop-blur-md sm:items-center sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Curriculum Vitae preview"
        >
          <motion.div
            initial={
              shouldReduceMotion ? false : { opacity: 0, y: 40, scale: 0.97 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 30, scale: 0.98 }
            }
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex h-[92svh] w-full max-w-5xl flex-col overflow-hidden rounded-t-3xl border border-border bg-surface shadow-2xl shadow-black/60 sm:h-[88svh] sm:rounded-3xl"
          >
            {/* Soft glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-violet/15 blur-[90px]"
            />

            {/* Header */}
            <header className="relative flex items-center justify-between gap-3 border-b border-border/70 px-4 py-4 sm:px-6">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-lime/20 bg-lime/[0.07] text-lime">
                  <LuFileText size={20} />
                </span>

                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                    Curriculum Vitae
                  </p>
                  <p className="truncate font-display text-sm font-bold text-ink sm:text-base">
                    Mohemad Anas
                    <span className="font-normal text-muted"> · MERN Stack Developer</span>
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <a
                  href={CV_URL}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Open CV in new tab"
                  className="hidden h-10 w-10 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-lime/50 hover:text-lime sm:flex"
                >
                  <LuExternalLink size={16} />
                </a>

                <a
                  href={CV_URL}
                  download={CV_FILE_NAME}
                  className="group inline-flex h-10 items-center gap-2 rounded-full bg-lime px-4 text-xs font-bold text-bg transition-all duration-300 hover:shadow-[0_8px_30px_rgba(163,230,53,0.25)] sm:px-5 sm:text-sm"
                >
                  <LuDownload
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-y-0.5"
                  />
                  Download
                </a>

                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close CV preview"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-white/30 hover:text-ink"
                >
                  <LuX size={17} />
                </button>
              </div>
            </header>

            {/* Body */}
            <div className="relative flex-1 bg-bg">
              {/* Desktop / tablet: inline preview */}
              <div className="absolute inset-0 hidden md:block">
                <div className="absolute inset-0 flex items-center justify-center font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  Loading CV...
                </div>
                <iframe
                  title="Mohemad Anas CV"
                  src={`${CV_URL}#toolbar=0&navpanes=0&view=FitH`}
                  className="relative h-full w-full border-0"
                />
              </div>

              {/* Mobile: PDF inline preview support kammi, so clean fallback */}
              <div className="flex h-full flex-col items-center justify-center gap-6 px-6 text-center md:hidden">
                <span className="flex h-20 w-20 items-center justify-center rounded-3xl border border-lime/20 bg-lime/[0.06] text-lime">
                  <LuFileText size={34} />
                </span>

                <div>
                  <p className="font-display text-xl font-bold text-ink">
                    My Curriculum Vitae
                  </p>
                  <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-muted">
                    Open it in your phone's PDF viewer, or save a copy to keep.
                  </p>
                </div>

                <div className="flex w-full max-w-xs flex-col gap-3">
                  <a
                    href={CV_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border px-6 text-sm font-semibold text-ink transition-colors hover:border-lime/50 hover:text-lime"
                  >
                    <LuExternalLink size={16} />
                    Open CV
                  </a>

                  <a
                    href={CV_URL}
                    download={CV_FILE_NAME}
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-lime px-6 text-sm font-bold text-bg"
                  >
                    <LuDownload size={16} />
                    Download PDF
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}