
import { useEffect, useState } from "react";
import {
  LuArrowUpRight,
  LuMapPin,
  LuClock,
  LuHeart,
} from "react-icons/lu";

function colomboTime() {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Colombo",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date());
}

export default function Footer() {
  const [time, setTime] = useState(colomboTime());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(colomboTime());
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#080F1A] px-5 py-8 sm:px-8 lg:px-12">

      <div className="mx-auto max-w-7xl">

        {/* Main Footer */}
        <div className="flex flex-col gap-7 md:flex-row md:items-center md:justify-between">

          {/* Copyright */}
          <div className="space-y-2">
            <p className="font-semibold tracking-tight text-white">
              Mohemad Anas
              <span className="ml-2 text-blue-400">.</span>
            </p>

            <p className="text-xs leading-relaxed text-slate-500">
              © {new Date().getFullYear()} Mohemad Anas. All rights reserved.
            </p>
          </div>

          {/* Location & Time */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">

            <div className="flex items-center gap-2 text-xs text-slate-400">
              <LuMapPin className="text-blue-400" size={14} />
              <span>Colombo, Sri Lanka</span>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>

              <LuClock size={13} className="text-slate-500" />
              <span className="font-mono tabular-nums">{time} SLST</span>
            </div>

          </div>

          {/* Social Links */}
          <div className="flex items-center gap-5">

            <a
              href="https://github.com/Dew-Anas"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-1.5 text-xs text-slate-400 transition-colors hover:text-white"
            >
              GitHub
              <LuArrowUpRight
                size={13}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-1.5 text-xs text-slate-400 transition-colors hover:text-white"
            >
              LinkedIn
              <LuArrowUpRight
                size={13}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>

          </div>

        </div>

        {/* Bottom Line */}
        <div className="mt-7 flex flex-col gap-3 border-t border-white/[0.07] pt-5 sm:flex-row sm:items-center sm:justify-between">

          <p className="flex items-center gap-1.5 text-[11px] text-slate-500">
            Designed & developed with
            <LuHeart size={12} className="fill-rose-500 text-rose-500" />
            using React & Tailwind CSS
          </p>

          <a
            href="#top"
            className="w-fit text-[11px] text-slate-500 transition-colors hover:text-blue-400"
          >
            Back to top ↑
          </a>

        </div>

      </div>
    </footer>
  );
}
