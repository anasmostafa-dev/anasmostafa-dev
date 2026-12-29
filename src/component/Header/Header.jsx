import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { useEffect, useState } from "react";

const navigationLinks = [
  { label: "Work", href: "#projects" },
  { label: "About", href: "#About" },
  { label: "What I Build", href: "#what-i-build" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("#projects");

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";

    const closeOnEscape = (/** @type {KeyboardEvent} */ event) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const sectionIds = navigationLinks.map((item) => item.href.slice(1));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((element) => element !== null);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          setActiveHash(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0.1, 0.5] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header className="sticky top-0 z-[1000] mx-auto mb-8 grid min-h-[82px] w-[min(1200px,calc(100%_-_48px))] grid-cols-[160px_1fr_auto] items-center border-b border-white/10 px-0 backdrop-blur-[18px] max-[1000px]:grid-cols-[130px_1fr_auto] max-[860px]:min-h-[68px] max-[860px]:w-[calc(100%_-_36px)] max-[860px]:grid-cols-[1fr_auto_auto]">
        <a
          className="w-fit text-[22px] font-extrabold tracking-[-0.6px] text-white no-underline"
          href="#Home"
          onClick={() => setActiveHash("#projects")}
          aria-label="Anas Mostafa home"
        >
          ANAS<span className="text-[#00e89a]">.</span>
        </a>

        <button
          className="order-3 hidden h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-transparent text-[#f4f7f5] transition hover:border-[#00e89a] hover:text-[#00e89a] max-[860px]:inline-flex"
          type="button"
          aria-label={
            isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={isMobileMenuOpen}
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
        >
          {isMobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>

        <nav
          aria-label="Primary navigation"
          className="flex items-center justify-end gap-8 max-[1000px]:gap-5 max-[860px]:hidden"
        >
          {navigationLinks.map(({ label, href }) => {
            const isActive = activeHash === href;
            return (
              <a
                key={label}
                href={href}
                onClick={() => setActiveHash(href)}
                className={`text-[12px] font-medium no-underline transition-colors hover:text-[#00e89a] ${
                  isActive ? "font-bold text-[#00e89a]" : "text-[#b8bfbc]"
                }`}
              >
                {label}
              </a>
            );
          })}
        </nav>

        <a
          className="ml-8 inline-flex min-h-10 items-center gap-2.5 rounded-full border border-white/15 px-4 text-[12px] font-medium text-white no-underline transition-colors hover:border-[#00e89a] hover:bg-[#00e89a]/5 max-[1000px]:ml-5 max-[860px]:ml-0 max-[680px]:px-3 max-[680px]:text-xs"
          href="#contact"
        >
          <span className="h-2 w-2 rounded-full bg-[#00e89a] shadow-[0_0_10px_rgba(0,232,154,0.7)]" />
          Let&apos;s talk
        </a>
      </header>

      {/* Right Side Drawer */}
      {isMobileMenuOpen && (
        <div
          className="drawer-backdrop fixed inset-0 z-[2000] flex justify-end bg-black/65 backdrop-blur-xs min-[861px]:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Navigation drawer"
            onClick={(e) => e.stopPropagation()}
            className="drawer-panel relative flex h-full w-[60%] min-w-[280px] max-w-[605px] flex-col justify-center gap-3 border-l border-[rgba(0,232,154,0.10)] bg-[#050908] bg-[radial-gradient(circle_at_70%_45%,rgba(0,232,154,0.13),transparent_38%)] px-8 pb-20 max-[520px]:w-[60%] max-[520px]:min-w-0 max-[520px]:px-5"
          >
            <button
              className="absolute top-4 right-4 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-transparent text-white transition hover:border-[#00e89a] hover:text-[#00e89a]"
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <CloseIcon />
            </button>

            <p className="absolute top-7 left-8 text-[11px] font-extrabold tracking-[0.18em] text-[#00e89a] uppercase max-[520px]:left-6">
              Navigation
            </p>

            {navigationLinks.map(({ label, href }) => {
              const isActive = activeHash === href;
              return (
                <a
                  key={label}
                  href={href}
                  onClick={() => {
                    setActiveHash(href);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full border-b border-white/10 py-3 text-[22px] leading-tight font-bold no-underline transition-colors max-[520px]:text-[20px] ${
                    isActive
                      ? "text-[#00e89a]"
                      : "text-[#b8bfbc] hover:text-[#00e89a]"
                  }`}
                >
                  {label}
                </a>
              );
            })}
          </aside>
        </div>
      )}
    </>
  );
}
