import { Phone, Mail, MapPin, MessageCircle, ArrowUp } from "lucide-react";
import { Link } from "react-router-dom";
import logoImage from "@/assets/logo-scales.png";
import { useLanguage } from "@/contexts/LanguageContext";

const content = {
  cn: {
    tagline: "中英双语非诉法律咨询服务，精通英国法律体系，致力于为客户提供高效专业的法律解决方案。",
    navTitle: "快速导航",
    contactTitle: "联系方式",
    links: [
      { href: "#founder", label: "创始人介绍" },
      { href: "#services", label: "服务领域" },
      { href: "#testimonials", label: "客户案例" },
      { href: "#team", label: "专业团队" },
      { href: "#insights", label: "专业洞察" },
      { href: "#contact", label: "联系我们" },
    ],
    backToTop: "回到顶部",
    copyright: "汉律堂 Justice Bridge. All rights reserved.",
  },
  en: {
    tagline: "Bilingual Chinese-English non-litigation legal consulting. Deep UK law expertise. Committed to efficient and professional legal solutions.",
    navTitle: "Navigation",
    contactTitle: "Contact",
    links: [
      { href: "#founder", label: "Founder" },
      { href: "#services", label: "Services" },
      { href: "#testimonials", label: "Results" },
      { href: "#team", label: "Team" },
      { href: "#insights", label: "Insights" },
      { href: "#contact", label: "Contact" },
    ],
    backToTop: "Back to top",
    copyright: "Justice Bridge 汉律堂. All rights reserved.",
  },
} as const;

const Footer = () => {
  const { lang } = useLanguage();
  const t = content[lang];

  return (
    <footer className="bg-[#0D0D0D]">
      <div className="h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

      <div className="container mx-auto px-8 py-16">
        <div className="grid md:grid-cols-3 gap-12 lg:gap-20">

          {/* Brand */}
          <div className="space-y-5">
            <Link to="/" className="inline-flex items-center gap-3">
              <img src={logoImage} alt="Logo" className="w-7 h-7" style={{ filter: "brightness(0) invert(1) opacity(0.6)" }} />
              <div className="leading-none">
                <p className="font-display font-bold text-white text-[1.1rem] leading-none">汉律堂</p>
                <p className="font-body text-[9px] text-white/28 tracking-[0.22em] uppercase mt-[3px]">Justice Bridge</p>
              </div>
            </Link>
            <p className="font-body text-white/30 text-xs leading-relaxed max-w-[240px]">{t.tagline}</p>
          </div>

          {/* Quick links */}
          <div className="space-y-5">
            <h4 className="font-body text-white/35 text-[10px] tracking-[0.18em] uppercase">{t.navTitle}</h4>
            <nav className="flex flex-col gap-3">
              {t.links.map((link) => (
                <a key={link.href} href={link.href} className="font-body text-sm text-white/30 hover:text-white/65 transition-colors duration-200">
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div className="space-y-5">
            <h4 className="font-body text-white/35 text-[10px] tracking-[0.18em] uppercase">{t.contactTitle}</h4>
            <div className="space-y-3.5">
              <a href="tel:17302160366" className="flex items-center gap-3 text-white/30 hover:text-white/65 font-body text-sm transition-colors">
                <Phone className="w-3.5 h-3.5 shrink-0" />173-0216-0366
              </a>
              <a href="mailto:coverforyouking@163.com" className="flex items-center gap-3 text-white/30 hover:text-white/65 font-body text-sm transition-colors">
                <Mail className="w-3.5 h-3.5 shrink-0" />coverforyouking@163.com
              </a>
              <div className="flex items-center gap-3 text-white/30 font-body text-sm">
                <MessageCircle className="w-3.5 h-3.5 shrink-0" />WeChat: Jessica_QinTong
              </div>
              <div className="flex items-center gap-3 text-white/30 font-body text-sm">
                <MapPin className="w-3.5 h-3.5 shrink-0" />上海 Shanghai
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/[0.07] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-white/18 text-xs">
            © {new Date().getFullYear()} {t.copyright}
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group flex items-center gap-2 font-body text-white/18 hover:text-white/45 text-xs transition-colors"
          >
            {t.backToTop}
            <div className="w-6 h-6 rounded-full border border-white/10 group-hover:border-white/28 flex items-center justify-center transition-colors">
              <ArrowUp className="w-3 h-3" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
