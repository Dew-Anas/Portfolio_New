
const links = [
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  return (

    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-bg">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6" >
            <a href="#top" className="font-mono text-sm text-ink">
                anas<span className="text-lime">.</span>dev
            </a>

            <ul className="hidden gap-8 md:flex">
          {links.map((link, ) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className="group font-mono text-xs uppercase tracking-widest text-muted transition-colors hover:text-ink"
              >
                
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        </nav>

    </header>



  );

}