import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import logoImage from "@/assets/logo-scales.png";
import { useLanguage } from "@/contexts/LanguageContext";
import { ctaPrimarySm, EditorialArrow, ARROW_CLS_SM } from "@/components/ui/cta";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { lang, toggle } = useLanguage();
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Hero is ivory — navbar is always readable on ivory.
  // `scrolled` just tightens the bar; we no longer use a transparent/dark state.
  const solidNav = true;

  const links =
    lang === "cn"
      ? [
          { href: isHome ? "#founder" : "/#founder", label: "创始人" },
          { href: isHome ? "#services" : "/#services", label: "服务领域" },
          { href: isHome ? "#testimonials" : "/#testimonials", label: "客户案例" },
          { href: isHome ? "#team" : "/#team", label: "团队" },
          { href: isHome ? "#insights" : "/#insights", label: "专业洞察" },
        ]
      : [
          { href: isHome ? "#founder" : "/#founder", label: "Founder" },
          { href: isHome ? "#services" : "/#services", label: "Services" },
          { href: isHome ? "#testimonials" : "/#testimonials", label: "Results" },
          { href: isHome ? "#team" : "/#team", label: "Team" },
          { href: isHome ? "#insights" : "/#insights", label: "Insights" },
        ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 bg-background/90 backdrop-blur-xl border-b border-border ${
        scrolled ? "h-14 shadow-sm" : "h-16"
      }`}
    >
      <div className="container mx-auto px-8 flex items-center justify-between h-full">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <img
            src={logoImage}
            alt="Logo"
            className="transition-all duration-500 w-7 h-7"
            style={{ filter: solidNav ? "none" : "brightness(0) invert(1) opacity(0.85)" }}
          />
          <div className="flex flex-col leading-none">
            <span
              className={`font-display font-bold text-[1.1rem] leading-none transition-colors duration-500 ${
                solidNav ? "text-foreground" : "text-white"
              }`}
            >
              汉律堂
            </span>
            <span
              className={`font-body text-[9px] tracking-[0.22em] uppercase mt-[3px] transition-colors duration-500 ${
                solidNav ? "text-muted-foreground" : "text-white/45"
              }`}
            >
              Justice Bridge
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`relative font-body text-sm font-medium tracking-wide transition-colors duration-300 group ${
                solidNav
                  ? "text-foreground/65 hover:text-foreground"
                  : "text-white/65 hover:text-white"
              }`}
            >
              {l.label}
              <span
                className={`absolute -bottom-0.5 left-0 w-0 h-px transition-all duration-300 group-hover:w-full ${
                  solidNav ? "bg-foreground" : "bg-white"
                }`}
              />
            </a>
          ))}

          {/* Language toggle */}
          <button
            onClick={toggle}
            className={`font-body text-xs font-semibold tracking-[0.12em] px-3 py-1.5 border transition-all duration-300 ${
              solidNav
                ? "border-border text-muted-foreground hover:border-accent/40 hover:text-accent"
                : "border-white/20 text-white/60 hover:border-white/40 hover:text-white"
            }`}
          >
            {lang === "cn" ? "EN" : "中文"}
          </button>

          <a href={isHome ? "#contact" : "/#contact"} className={ctaPrimarySm}>
            {lang === "cn" ? "免费咨询" : "Free Consult"}
            <EditorialArrow className={ARROW_CLS_SM} />
          </a>
        </div>

        {/* Mobile right: lang toggle + hamburger */}
        <div className="lg:hidden flex items-center gap-3">
          <button
            onClick={toggle}
            className={`font-body text-xs font-semibold tracking-wider px-2.5 py-1 border transition-colors ${
              solidNav
                ? "border-border text-muted-foreground"
                : "border-white/20 text-white/60"
            }`}
          >
            {lang === "cn" ? "EN" : "中文"}
          </button>
          <button
            onClick={() => setOpen(!open)}
            className={`transition-colors ${solidNav ? "text-foreground" : "text-white"}`}
            aria-label="Toggle menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 bg-white/98 backdrop-blur-xl border-b border-border ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="container px-8 py-5 space-y-0.5">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-foreground/60 hover:text-foreground font-body text-sm font-medium border-b border-border/50 last:border-0 transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href={isHome ? "#contact" : "/#contact"}
            onClick={() => setOpen(false)}
            className="block mt-4 text-center px-5 py-3 bg-foreground text-background font-body font-medium text-[0.75rem] tracking-[0.08em] uppercase"
          >
            {lang === "cn" ? "免费咨询 Free Consultation" : "Book Free Consultation"}
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
