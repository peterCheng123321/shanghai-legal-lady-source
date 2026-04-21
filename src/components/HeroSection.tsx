import heroBg from "@/assets/hero-bridge.jpg";
import heroOffice from "@/assets/hero-office.jpg";
import { Phone } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { ctaPrimary, ctaGhost, EditorialArrow, ARROW_CLS } from "@/components/ui/cta";

const content = {
  cn: {
    location: "上海 · Shanghai",
    heading1: "专业法律",
    heading2: "咨询服务",
    desc: "中英双语法律顾问，精通英国法律体系。专注非诉阶段，为您提供民事、刑事、劳动争议及企业法务等全方位咨询服务。",
    tagline: "Non-litigation Legal Consulting & Cross-border Advisory",
    cta1: "预约免费评估",
    cta1Sub: "30分钟 · 无附加义务",
    cta2: "173-0216-0366",
    stats: [
      { value: "200+", label: "信赖客户", sub: "Trusted Clients" },
      { value: "中·英", label: "双语服务", sub: "Bilingual" },
      { value: "100%", label: "专业保障", sub: "Professional" },
    ],
  },
  en: {
    location: "Shanghai, China",
    heading1: "Professional",
    heading2: "Legal Consulting",
    desc: "Bilingual Chinese-English legal consultants with deep UK law expertise. Specialising in the pre-litigation phase — civil, criminal, labor, corporate, and cross-border matters.",
    tagline: "Non-litigation Legal Consulting & Cross-border Advisory",
    cta1: "Book Free Evaluation",
    cta1Sub: "30 min · Zero obligation",
    cta2: "173-0216-0366",
    stats: [
      { value: "200+", label: "Clients Served", sub: "信赖客户" },
      { value: "EN·CN", label: "Bilingual", sub: "双语服务" },
      { value: "100%", label: "Professional", sub: "专业保障" },
    ],
  },
} as const;

const HeroSection = () => {
  const { lang } = useLanguage();
  const t = content[lang];

  return (
    <section className="relative min-h-[88vh] lg:min-h-screen flex flex-col overflow-hidden bg-background">

      {/* Main content */}
      <div className="container relative z-10 mx-auto px-6 sm:px-8 flex-1 flex items-center">
        <div className="grid lg:grid-cols-[3fr_2fr] gap-12 xl:gap-20 items-center w-full pt-24 sm:pt-28 lg:pt-32 pb-16 lg:pb-20">

          {/* Left */}
          <div className="space-y-10 max-w-2xl">

            {/* Location label — hairline rule instead of pill */}
            <div
              className="flex items-center gap-4"
              style={{ animation: "fadeUp 0.7s ease-out both" }}
            >
              <span className="w-10 h-px bg-foreground/40" />
              <span className="font-body text-[10px] text-foreground/55 tracking-[0.22em] uppercase">
                {t.location}
              </span>
            </div>

            {/* Headline */}
            <div style={{ animation: "fadeUp 0.7s ease-out 0.1s both" }}>
              <h1 className="font-display leading-[1.02] tracking-tight">
                <span className="block text-[2.75rem] sm:text-[3.5rem] lg:text-[5.25rem] xl:text-[6.25rem] text-foreground font-medium">
                  {t.heading1}
                </span>
                <span className="block text-[2.75rem] sm:text-[3.5rem] lg:text-[5.25rem] xl:text-[6.25rem] text-gradient-gold">
                  {t.heading2}
                </span>
              </h1>
            </div>

            {/* Description */}
            <div className="space-y-3 max-w-lg" style={{ animation: "fadeUp 0.7s ease-out 0.2s both" }}>
              <p className="font-body text-foreground/65 text-base leading-relaxed">
                {t.desc}
              </p>
              <p className="font-display italic text-foreground/45 text-lg">{t.tagline}</p>
            </div>

            {/* CTAs — editorial: ink button + hairline-underlined link */}
            <div className="space-y-4" style={{ animation: "fadeUp 0.7s ease-out 0.3s both" }}>
              <div className="flex flex-wrap items-center gap-6">
                <a href="#contact" className={ctaPrimary}>
                  {t.cta1}
                  <EditorialArrow className={ARROW_CLS} />
                </a>
                <a href="tel:17302160366" className={ctaGhost}>
                  <Phone className="w-3.5 h-3.5" strokeWidth={1.5} />
                  {t.cta2}
                </a>
              </div>
              <p className="font-display italic text-foreground/40 text-sm">
                {t.cta1Sub}
              </p>
            </div>
          </div>

          {/* Right — portrait (flat, no offset box) */}
          <div
            className="hidden lg:flex justify-end"
            style={{ animation: "fadeIn 1.2s ease-out 0.45s both" }}
          >
            <figure className="relative w-[280px] xl:w-[320px]">
              <img
                src={heroOffice}
                alt="Professional Legal Office"
                className="relative w-full h-[420px] xl:h-[480px] object-cover"
              />
              <figcaption className="mt-5 flex items-center gap-3">
                <span className="w-6 h-px bg-foreground/40" />
                <span className="font-body text-[10px] text-foreground/55 tracking-[0.22em] uppercase">
                  汉律堂 · Justice Bridge
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      {/* Stats bar — hairline rules, ink on ivory */}
      <div
        className="relative z-10 border-t border-border"
        style={{ animation: "fadeUp 0.7s ease-out 0.55s both" }}
      >
        <div className="container mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-3">
            {t.stats.map((stat, i) => (
              <div
                key={stat.label}
                className="relative py-7 sm:py-10 px-3 sm:px-8 flex flex-col sm:flex-row sm:items-baseline sm:gap-6"
              >
                {/* Partial-height divider between cells (not first) */}
                {i > 0 && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 h-8 w-px bg-border" aria-hidden />
                )}

                {/* Tick overline + value */}
                <div className="flex flex-col gap-2">
                  <span className="w-5 h-px bg-foreground/40" aria-hidden />
                  <span className="font-display text-2xl sm:text-3xl lg:text-4xl text-foreground leading-none font-medium">
                    {stat.value}
                  </span>
                </div>

                <div className="mt-2 sm:mt-0">
                  <p className="font-body text-[9px] sm:text-[10px] text-foreground/55 uppercase tracking-[0.18em] sm:tracking-[0.22em]">{stat.label}</p>
                  <p className="font-display italic text-[11px] text-foreground/35 hidden sm:block mt-0.5">{stat.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
