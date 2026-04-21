import { Phone, Mail, MessageCircle } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useLanguage } from "@/contexts/LanguageContext";

const content = {
  cn: {
    sectionLabel: "05 — 专业团队",
    heading1: "专业",
    heading2: "团队",
    sub: "汇集法律与商务领域多元专业人才，为您提供权威、高效的法律咨询服务。",
  },
  en: {
    sectionLabel: "05 — Team",
    heading1: "Our",
    heading2: "Team",
    sub: "A multidisciplinary team of legal and business professionals, delivering authoritative and efficient legal consulting services.",
  },
} as const;

const team = [
  {
    name: "秦童", nameEn: "Qin Tong",
    cn: { role: "首席法律顾问 · 创始人", roleEn: "Chief Legal Consultant · Founder", highlights: ["中英双语法律专家", "UK Legal System Expert", "国际案件处理", "非诉法律全流程"] },
    en: { role: "Chief Legal Consultant · Founder", roleEn: "首席法律顾问 · 创始人", highlights: ["Bilingual Legal Expert", "UK Law Specialist", "International Cases", "Full Non-litigation Process"] },
    initials: "秦", avatarBg: "linear-gradient(135deg, #C9963A 0%, #8B6520 100%)",
    phone: "173-0216-0366", email: "coverforyouking@163.com", wechat: "Jessica_QinTong",
  },
  {
    name: "孔祥瑞", nameEn: "Kong Xiangrui",
    cn: { role: "高级法务专员", roleEn: "Senior Legal Specialist", highlights: ["客户关系管理", "法律服务咨询", "方案定制"] },
    en: { role: "Senior Legal Specialist", roleEn: "高级法务专员", highlights: ["Client Relationship Management", "Legal Service Consulting", "Custom Solutions"] },
    initials: "孔", avatarBg: "linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)",
    phone: "132-0676-3563", email: "13206763563@163.com",
  },
  {
    name: "孙昱航", nameEn: "Sun Yuhang",
    cn: { role: "高级法务专员", roleEn: "Senior Legal Specialist", highlights: ["客户开拓", "案件咨询", "Risk Assessment"] },
    en: { role: "Senior Legal Specialist", roleEn: "高级法务专员", highlights: ["Client Development", "Case Consulting", "Risk Assessment"] },
    initials: "孙", avatarBg: "linear-gradient(135deg, #10B981 0%, #065F46 100%)",
    phone: "178-3337-3433", email: "2489871657@qq.com",
  },
  {
    name: "许非寒", nameEn: "Frank Xu",
    cn: { role: "市场总监 · 技术负责人", roleEn: "Marketing Director · Tech Lead", highlights: ["品牌策略与推广", "品牌构建", "客户增长策略"] },
    en: { role: "Marketing Director · Tech Lead", roleEn: "市场总监 · 技术负责人", highlights: ["Brand Strategy & Growth", "Brand Development", "Client Acquisition"] },
    initials: "许", avatarBg: "linear-gradient(135deg, #8B5CF6 0%, #4C1D95 100%)",
    phone: "177-4085-6446", email: "frankchig@qq.com",
  },
];

const TeamSection = () => {
  const sectionRef = useScrollAnimation();
  const { lang } = useLanguage();
  const t = content[lang];

  return (
    <section id="team" className="py-32 bg-background overflow-hidden" ref={sectionRef}>
      <div className="container mx-auto px-8">

        <div className="scroll-reveal flex items-center gap-5 mb-24">
          <span className="section-label">{t.sectionLabel}</span>
          <div className="flex-1 h-px bg-border" />
        </div>

        <div className="scroll-reveal mb-16">
          <h2 className="font-display font-bold text-foreground leading-none tracking-tight">
            <span className="block text-5xl xl:text-6xl">{t.heading1}</span>
            <span className="block text-5xl xl:text-6xl text-gradient-gold">{t.heading2}</span>
          </h2>
          <p className="font-body text-muted-foreground mt-5 max-w-md text-sm leading-relaxed">{t.sub}</p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-5">
          {team.map((member, index) => {
            const m = member[lang];
            return (
              <div
                key={member.name}
                className={`scroll-reveal stagger-${index + 1} group bg-card border border-border hover:border-accent/35 hover:shadow-xl hover:shadow-black/8 transition-all duration-500 hover:-translate-y-1 p-7`}
              >
                <div className="w-14 h-14 flex items-center justify-center mb-6 shadow-md" style={{ background: member.avatarBg }}>
                  <span className="font-display text-2xl font-bold text-white">{member.initials}</span>
                </div>

                <h3 className="font-display text-2xl font-bold text-foreground leading-none">
                  {lang === "cn" ? member.name : member.nameEn}
                </h3>
                <p className="font-body text-xs text-accent tracking-wide mt-1">
                  {lang === "cn" ? member.nameEn : member.name}
                </p>

                <div className="w-7 h-px bg-accent my-4" />

                <p className="font-body text-sm font-medium text-foreground leading-snug">{m.role}</p>
                <p className="font-body text-[11px] text-muted-foreground mt-0.5">{m.roleEn}</p>

                <div className="mt-5 space-y-2">
                  {m.highlights.map((h) => (
                    <div key={h} className="flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-accent/60 shrink-0" />
                      <span className="font-body text-xs text-muted-foreground">{h}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-7 pt-5 border-t border-border space-y-2.5">
                  <a href={`tel:${member.phone.replace(/-/g, "")}`} className="flex items-center gap-2.5 text-[11px] text-muted-foreground hover:text-accent transition-colors">
                    <Phone className="w-3.5 h-3.5 shrink-0" />
                    <span className="font-body">{member.phone}</span>
                  </a>
                  <a href={`mailto:${member.email}`} className="flex items-center gap-2.5 text-[11px] text-muted-foreground hover:text-accent transition-colors">
                    <Mail className="w-3.5 h-3.5 shrink-0" />
                    <span className="font-body truncate">{member.email}</span>
                  </a>
                  {"wechat" in member && member.wechat && (
                    <div className="flex items-center gap-2.5 text-[11px] text-muted-foreground">
                      <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                      <span className="font-body">{member.wechat}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
