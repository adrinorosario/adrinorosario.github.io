import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

// TODO: ensure /public/cv.pdf exists. Without it, this link 404s silently.
const items = [
  { label: "Home", href: "/", anchor: "top" },
  { label: "Projects", href: "/projects", anchor: "work" },
  { label: "Research", href: "/research", anchor: "research" },
  { label: "About", href: "/about", anchor: "about" },
  { label: "CV", href: "/cv.pdf", external: true },
  { label: "Contact", href: "/contact", anchor: "contact" },
];

export const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const onHome = location.pathname === "/";
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: (typeof items)[number],
  ) => {
    if (item.external) return;
    if (onHome && item.anchor) {
      e.preventDefault();
      const target =
        item.anchor === "top"
          ? document.body
          : document.getElementById(item.anchor);
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (item.anchor && item.anchor !== "top") {
      e.preventDefault();
      navigate("/", { state: { scrollTo: item.anchor } });
    }
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-colors duration-300",
        scrolled
          ? "bg-paper/85 backdrop-blur-sm border-b border-border"
          : "bg-transparent",
      )}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
        <Link
          to="/"
          className="font-display text-xl font-extrabold tracking-tight text-ink hover:text-accent-ai transition-colors"
        >
          Portfolio<span className="text-accent-ai">.</span>
        </Link>
        <nav className="flex items-center gap-1 md:gap-2">
          {items.map((item) => {
            const active =
              !item.external &&
              (item.href === location.pathname ||
                (item.href === "/projects" &&
                  location.pathname.startsWith("/projects")));
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleClick(e, item)}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noreferrer" : undefined}
                className={cn(
                  "relative px-2 md:px-3 py-1.5 text-[13px] font-medium text-ink-secondary hover:text-ink transition-colors",
                  active && "text-ink",
                )}
              >
                {item.label}
                <span
                  className={cn(
                    "absolute left-2 right-2 -bottom-0.5 h-px bg-ink transition-transform origin-left",
                    active ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
};