import { useEffect, useState } from "react";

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
    const id = setInterval(() => setTime(colomboTime()), 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="border-t border-border px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 font-mono text-xs text-muted md:flex-row md:justify-between">
        <span>© 2026 Mohemad Anas</span>
        <span>Colombo, Sri Lanka — {time}</span>
        <span>Built with React, Tailwind & Motion</span>
      </div>
    </footer>
  );
}