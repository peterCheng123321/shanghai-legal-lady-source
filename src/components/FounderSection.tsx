import founderPhoto from "@/assets/hero-portrait.jpg";
import { Globe, GraduationCap, Scale } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useLanguage } from "@/contexts/LanguageContext";

const content = {
  cn: {
    sectionLabel: "01 — 创始人",
    name: "秦童",
    nameSub: "Qin Tong",
    role: "首席法律顾问 · 创始人",
    roleSub: "Chief Legal Consultant · Founder",
    bio: "中英双语法律专家，精通英国法律体系，拥有丰富的跨境法律服务经验。专注于非诉讼阶段的法律咨询，致力于为客户提供高效、专业、全面的法律解决方案。",
    expertise: [
      { icon: Globe, label: "中英双语", sub: "Bilingual Expert" },
      { icon: GraduationCap, label: "英国法律", sub: "UK Law System" },
      { icon: Scale, label: "非诉专家", sub: "Non-litigation" },
    ],
    badgeRole: "首席法律顾问",
  },
  en: {
    sectionLabel: "01 — Founder",
    name: "Qin Tong",
    nameSub: "秦童",
    role: "Chief Legal Consultant · Founder",
    roleSub: "首席法律顾问 · 创始人",
    bio: "A bilingual Chinese-English legal expert with deep UK law expertise and extensive cross-border legal service experience. Specialising in the pre-litigation advisory phase, Qin Tong is dedicated to delivering efficient, professional, and comprehensive legal solutions for every client.",
    expertise: [
      { icon: Globe, label: "Bilingual Expert", sub: "中英双语" },
      { icon: GraduationCap, label: "UK Law Specialist", sub: "英国法律" },
      { icon: Scale, label: "Non-litigation", sub: "非诉专家" },
    ],
    badgeRole: "Chief Legal Consultant",
  },
} as const;

const FounderSection = () => {
  const sectionRef = useScrollAnimation();
  const { lang } = useLanguage();
  const t = content[lang];

  return (
    <section id="founder" className="py-32 bg-background overflow-hidden" ref={sectionRef}>
      <div className="container mx-auto px-8">

        {/* Section label */}
        <div className="scroll-reveal flex items-center gap-5 mb-24">
          <span className="section-label">{t.sectionLabel}</span>
          <div className="flex-1 h-px bg-border" />
        </div>

        <div className="grid lg:grid-cols-[1fr_380px] xl:grid-cols-[1fr_420px] gap-16 xl:gap-28 items-center">

          {/* Left — Text */}
          <div className="space-y-10 scroll-reveal-left order-2 lg:order-1">
            <div>
              <h2 className="font-display text-6xl xl:text-7xl font-bold text-foreground leading-none tracking-tight">
                {t.name}
              </h2>
              <p className="font-display text-xl text-muted-foreground mt-2">{t.nameSub}</p>
            </div>

            <div className="space-y-1">
              <p className="font-body font-medium text-foreground text-sm tracking-wide">{t.role}</p>
              <p className="font-body text-xs text-muted-foreground tracking-[0.1em]">{t.roleSub}</p>
            </div>

            <div className="w-10 h-[2px] bg-accent" />

            <p className="font-body text-muted-foreground leading-relaxed text-[1.0625rem] max-w-lg">
              {t.bio}
            </p>

            <div className="flex flex-wrap gap-8 pt-2">
              {t.expertise.map(({ icon: Icon, label, sub }, index) => (
                <div key={index} className="flex items-center gap-3">
                  <Icon className="w-4 h-4 text-foreground/55 shrink-0" strokeWidth={1.25} />
                  <div className="flex flex-col leading-tight">
                    <span className="font-display text-base text-foreground">{label}</span>
                    <span className="font-body text-[10px] text-foreground/45 tracking-[0.18em] uppercase">{sub}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Photo */}
          <div className="scroll-reveal-right order-1 lg:order-2 flex justify-center lg:justify-end">
            <figure className="relative">
              <img
                src={founderPhoto}
                alt={`${t.name} — ${t.role}`}
                className="relative w-72 lg:w-80 xl:w-[380px] h-[440px] xl:h-[500px] object-cover object-top"
              />
              <figcaption className="mt-5 space-y-1">
                <p className="font-display text-xl text-foreground leading-none">{t.name}</p>
                <p className="font-body text-[10px] text-foreground/55 tracking-[0.22em] uppercase mt-1">
                  {t.badgeRole}
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FounderSection;
