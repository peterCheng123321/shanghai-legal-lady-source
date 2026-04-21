import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useLanguage } from "@/contexts/LanguageContext";
import { Quote } from "lucide-react";

const content = {
  cn: {
    sectionLabel: "04 — 客户案例",
    heading1: "客户",
    heading2: "案例",
    subRight: "以下案例均已匿名处理，涉及具体信息已作脱敏。",
    subRightSub: "All cases anonymised. Specific details redacted for client confidentiality.",
    disclaimer: "所有案例信息均经客户授权发布，涉及当事人身份、金额等敏感信息已作匿名及脱敏处理。汉律堂严格遵守职业保密义务。",
    cases: [
      {
        outcome: "£2.1M", outcomeLabel: "争议金额",
        tag: "英国跨境商事", tagEn: "UK Cross-border",
        title: "跨境合同纠纷成功化解",
        desc: "代表上海某科技公司，就英国合作伙伴违约问题进行非诉阶段全程法律咨询，协助客户完成证据梳理与谈判策略制定，最终达成友好和解，避免高昂诉讼成本。",
        quote: "秦律师团队对英国法律的深入理解让我们避免了一场旷日持久的跨境诉讼。",
        client: "某上海科技公司 CEO",
      },
      {
        outcome: "3个月", outcomeLabel: "解决周期",
        tag: "劳动争议", tagEn: "Labor Dispute",
        title: "劳动合同纠纷快速仲裁前处理",
        desc: "为一家外资企业处理涉及12名员工的集体劳动争议，提供仲裁前法律意见与谈判方案，协助企业以最低成本达成全员和解协议，整体处理周期仅3个月。",
        quote: "专业、高效，完全理解我们作为外资企业在中国劳动法方面的困境。",
        client: "某欧资企业 HR Director",
      },
      {
        outcome: "60%↓", outcomeLabel: "法律风险降低",
        tag: "企业法务外包", tagEn: "Corporate Legal",
        title: "企业全年法务外包服务",
        desc: "为一家年营收过亿的中型贸易公司提供全年法务外包，涵盖合同审查、供应商协议规范化及合规制度建设，显著降低企业法律风险敞口，节省自建法务团队成本逾40万元。",
        quote: "汉律堂的外包法务服务，让我们用十分之一的成本获得了专业法务团队的支持。",
        client: "某贸易公司 董事长",
      },
    ],
  },
  en: {
    sectionLabel: "04 — Results",
    heading1: "Client",
    heading2: "Results",
    subRight: "All cases have been anonymised and sensitive details redacted.",
    subRightSub: "经客户授权发布，已作匿名及脱敏处理。",
    disclaimer: "All case information is published with client authorisation. Personal identities, amounts, and other sensitive details have been anonymised. Justice Bridge strictly upholds professional confidentiality obligations.",
    cases: [
      {
        outcome: "£2.1M", outcomeLabel: "Dispute Value",
        tag: "UK Cross-border", tagEn: "英国跨境商事",
        title: "Cross-border Contract Dispute Resolved",
        desc: "Representing a Shanghai tech company in a UK partner breach-of-contract matter, we provided full pre-litigation advisory support — evidence review, negotiation strategy, and settlement drafting. A friendly resolution was reached, avoiding costly court proceedings entirely.",
        quote: "Justice Bridge's deep understanding of UK law helped us avoid a prolonged cross-border litigation that would have cost far more.",
        client: "CEO, Shanghai Technology Company",
      },
      {
        outcome: "3 Months", outcomeLabel: "Resolution Time",
        tag: "Labor Dispute", tagEn: "劳动争议",
        title: "Collective Labor Dispute — Pre-arbitration Resolution",
        desc: "Advising a foreign-invested enterprise on a collective labor dispute involving 12 employees, we provided pre-arbitration legal opinions and negotiation strategies, helping the company reach full settlement at minimal cost within three months.",
        quote: "Professional and highly efficient — they understood the unique challenges of Chinese labour law for a foreign-invested enterprise.",
        client: "HR Director, European-invested Enterprise",
      },
      {
        outcome: "60%↓", outcomeLabel: "Legal Risk Reduction",
        tag: "Corporate Legal", tagEn: "企业法务外包",
        title: "Annual Corporate Legal Outsourcing",
        desc: "Providing year-round legal outsourcing for a mid-size trading company with revenues exceeding ¥100M — covering contract review, supplier agreement standardisation, and compliance framework development. Legal risk exposure significantly reduced, saving over ¥400,000 versus an in-house team.",
        quote: "Justice Bridge gave us a full legal team's support at a tenth of the cost.",
        client: "Chairman, Trading Company",
      },
    ],
  },
} as const;

const TestimonialsSection = () => {
  const sectionRef = useScrollAnimation();
  const { lang } = useLanguage();
  const t = content[lang];

  return (
    <section id="testimonials" className="py-32 bg-secondary overflow-hidden" ref={sectionRef}>
      <div className="container mx-auto px-8">

        <div className="scroll-reveal flex items-center gap-5 mb-24">
          <span className="section-label">{t.sectionLabel}</span>
          <div className="flex-1 h-px bg-border" />
        </div>

        <div className="scroll-reveal flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <h2 className="font-display font-bold text-foreground leading-none tracking-tight">
            <span className="block text-5xl xl:text-6xl">{t.heading1}</span>
            <span className="block text-5xl xl:text-6xl text-gradient-gold">{t.heading2}</span>
          </h2>
          <p className="font-body text-muted-foreground text-sm max-w-sm leading-relaxed lg:text-right">
            {t.subRight}<br />
            <span className="text-muted-foreground/60 text-xs italic">{t.subRightSub}</span>
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {t.cases.map((c, index) => (
            <div
              key={index}
              className={`scroll-reveal stagger-${index + 1} group bg-card border border-border hover:border-accent/35 hover:shadow-xl hover:shadow-black/6 transition-all duration-500 hover:-translate-y-1 flex flex-col`}
            >
              <div className="h-[2px] w-0 bg-accent group-hover:w-full transition-all duration-500" />
              <div className="p-8 flex flex-col flex-1">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <span className="font-display text-4xl font-bold text-foreground leading-none">{c.outcome}</span>
                    <p className="font-body text-[10px] text-muted-foreground uppercase tracking-[0.12em] mt-1">{c.outcomeLabel}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="px-2.5 py-1 bg-accent/10 text-accent font-body text-[10px] font-medium tracking-wide uppercase">{c.tag}</span>
                    <span className="font-body text-[9px] text-muted-foreground/60 tracking-wider">{c.tagEn}</span>
                  </div>
                </div>
                <div className="w-8 h-px bg-accent mb-6" />
                <h3 className="font-display text-xl font-semibold text-foreground leading-snug mb-3">{c.title}</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed flex-1">{c.desc}</p>
                <div className="mt-8 pt-6 border-t border-border">
                  <Quote className="w-5 h-5 text-accent/40 mb-3" />
                  <p className="font-display text-base text-foreground/80 leading-snug">"{c.quote}"</p>
                  <p className="font-body text-[11px] text-muted-foreground mt-2">— {c.client}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="scroll-reveal mt-10 font-body text-[11px] text-muted-foreground/50 text-center max-w-2xl mx-auto leading-relaxed">
          {t.disclaimer}
        </p>
      </div>
    </section>
  );
};

export default TestimonialsSection;
