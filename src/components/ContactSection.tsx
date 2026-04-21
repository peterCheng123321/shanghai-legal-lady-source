import { useState } from "react";
import { Phone, Mail, MapPin, CheckCircle, Lock } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useLanguage } from "@/contexts/LanguageContext";
import { ctaPrimary, EditorialArrow, ARROW_CLS } from "@/components/ui/cta";

const content = {
  cn: {
    sectionLabel: "07 — 联系我们",
    bannerHeading: "开始您的免费法律评估",
    bannerDesc: "30分钟免费案情评估——我们将回顾您的情况、梳理法律选项并提供清晰的行动路线图，完全无附加义务。",
    bannerCta: "立即咨询",
    formHeading1: "发送",
    formHeading2: "咨询",
    formSub: "填写以下表单，我们将在 24小时 内与您联系。",
    nameLabel: "姓名",
    contactLabel: "联系方式",
    namePlaceholder: "您的姓名 / Your Name",
    contactPlaceholder: "手机号或邮箱 / Phone or Email",
    areaLabel: "咨询领域",
    areaPlaceholder: "请选择咨询类型 / Select area of need",
    areas: ["民事法律咨询 — Civil", "刑事法律咨询 — Criminal", "劳动争议咨询 — Labor", "企业法务外包 — Corporate", "英国国际案件 — UK International", "综合非诉服务 — Non-litigation", "其他 — Other"],
    messageLabel: "简述情况",
    messageSub: "(选填)",
    messagePlaceholder: "简要描述您的法律问题或诉求…",
    confidential: "您提交的所有信息受严格保密约束，仅用于联系您并了解您的法律需求。汉律堂遵守职业保密准则。",
    confidentialSub: "All submissions are strictly confidential and protected by professional secrecy obligations.",
    submit: "提交咨询",
    submitting: "提交中…",
    successTitle: "提交成功！",
    successDesc: "感谢您的咨询。我们的团队将在24小时内通过您填写的联系方式与您联系。",
    successSub: "Thank you. Our team will be in touch within 24 hours.",
    submitAgain: "再次提交 / Submit another",
    infoHeading1: "联系",
    infoHeading2: "我们",
    infoSub: "欢迎通过以下方式直接联系",
    phone: "电话 Phone",
    email: "邮件 Email",
    location: "地址 Location",
    locationVal: "上海 Shanghai",
    wechatLabel: "微信咨询 WeChat:",
    wechatSub: "Add on WeChat for faster response",
  },
  en: {
    sectionLabel: "07 — Contact",
    bannerHeading: "Start Your Complimentary Case Evaluation",
    bannerDesc: "In 30 minutes, we'll review your situation, outline your legal options, and provide a clear roadmap — with zero obligation to proceed.",
    bannerCta: "Call Now",
    formHeading1: "Send a",
    formHeading2: "Message",
    formSub: "Fill in the form below. We will be in touch within 24 hours.",
    nameLabel: "Full Name",
    contactLabel: "Contact",
    namePlaceholder: "Your Name / 您的姓名",
    contactPlaceholder: "Phone or Email / 手机号或邮箱",
    areaLabel: "Area of Need",
    areaPlaceholder: "Select area of need / 请选择咨询类型",
    areas: ["Civil Legal — 民事法律咨询", "Criminal Legal — 刑事法律咨询", "Labor Dispute — 劳动争议咨询", "Corporate Legal — 企业法务外包", "UK International — 英国国际案件", "Non-litigation — 综合非诉服务", "Other — 其他"],
    messageLabel: "Brief Description",
    messageSub: "(optional)",
    messagePlaceholder: "Briefly describe your legal situation or question…",
    confidential: "All information you submit is strictly confidential, used only to understand your legal needs and contact you. Justice Bridge adheres to professional secrecy obligations.",
    confidentialSub: "所有提交信息均受严格保密约束。",
    submit: "Submit Enquiry",
    submitting: "Submitting…",
    successTitle: "Message Sent!",
    successDesc: "Thank you for your enquiry. Our team will be in touch within 24 hours via the contact details you provided.",
    successSub: "感谢您的咨询，我们将在24小时内联系您。",
    submitAgain: "Submit another / 再次提交",
    infoHeading1: "Contact",
    infoHeading2: "Us",
    infoSub: "Reach us directly through any of the channels below",
    phone: "Phone",
    email: "Email",
    location: "Location",
    locationVal: "Shanghai, China",
    wechatLabel: "WeChat:",
    wechatSub: "Add on WeChat for faster response",
  },
} as const;

type FormState = { name: string; contact: string; area: string; message: string };

const ContactSection = () => {
  const sectionRef = useScrollAnimation();
  const { lang } = useLanguage();
  const t = content[lang];

  const [form, setForm] = useState<FormState>({ name: "", contact: "", area: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1200);
  };

  const isValid = form.name.trim() && form.contact.trim() && form.area;

  return (
    <section id="contact" className="py-32 bg-background overflow-hidden" ref={sectionRef}>
      <div className="container mx-auto px-8">

        {/* Section label */}
        <div className="scroll-reveal flex items-center gap-5 mb-24">
          <span className="section-label">{t.sectionLabel}</span>
          <div className="flex-1 h-px bg-border" />
        </div>

        {/* CTA Banner */}
        <div className="scroll-reveal mb-24 relative overflow-hidden bg-[#0D0D0D] p-12 lg:p-16">
          <div className="absolute top-0 right-0 w-72 h-72 bg-accent/12 rounded-full blur-3xl -translate-y-1/3 translate-x-1/4 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-56 h-56 bg-navy/30 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4 pointer-events-none" />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/35 to-transparent" />

          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
            <div className="space-y-3">
              <h3 className="font-display font-bold text-white text-3xl xl:text-4xl leading-tight">
                {t.bannerHeading}
              </h3>
              <p className="font-body text-white/40 text-sm max-w-lg leading-relaxed">
                {t.bannerDesc}
              </p>
            </div>
            <a
              href="tel:17302160366"
              className="group shrink-0 inline-flex items-center gap-4 pl-7 pr-6 py-4 bg-background text-foreground font-body font-medium text-[0.8125rem] tracking-[0.08em] uppercase hover:bg-background/90 transition-all duration-300"
            >
              <Phone className="w-3.5 h-3.5" strokeWidth={1.5} />
              {t.bannerCta}
              <EditorialArrow className={ARROW_CLS} />
            </a>
          </div>
        </div>

        {/* Split: form left, info right */}
        <div className="grid lg:grid-cols-[1fr_320px] xl:grid-cols-[1fr_360px] gap-16 xl:gap-24">

          {/* Form */}
          <div className="scroll-reveal-left">
            <div className="mb-10">
              <h2 className="font-display font-bold text-foreground leading-none tracking-tight">
                <span className="block text-4xl xl:text-5xl">{t.formHeading1}</span>
                <span className="block text-4xl xl:text-5xl text-gradient-gold">{t.formHeading2}</span>
              </h2>
              <p className="font-body text-muted-foreground text-sm mt-4">
                {t.formSub.split("24小时").join("").split("24 hours").join("") !== t.formSub
                  ? <>{t.formSub.split(lang === "cn" ? "24小时" : "24 hours")[0]}<strong className="text-foreground">{lang === "cn" ? "24小时" : "24 hours"}</strong>{t.formSub.split(lang === "cn" ? "24小时" : "24 hours")[1]}</>
                  : t.formSub}
              </p>
            </div>

            {submitted ? (
              <div className="flex flex-col items-start gap-5 py-12">
                <CheckCircle className="w-10 h-10 text-accent" />
                <div>
                  <p className="font-display text-2xl font-semibold text-foreground">{t.successTitle}</p>
                  <p className="font-body text-muted-foreground text-sm mt-2 max-w-sm">{t.successDesc}</p>
                  <p className="font-body text-muted-foreground/50 text-xs italic mt-1">{t.successSub}</p>
                </div>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: "", contact: "", area: "", message: "" }); }}
                  className="font-body text-xs text-accent hover:text-accent/80 transition-colors underline underline-offset-2"
                >
                  {t.submitAgain}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="font-body text-[11px] text-muted-foreground uppercase tracking-[0.12em]">
                      {t.nameLabel} <span className="text-accent">*</span>
                    </label>
                    <input type="text" name="name" value={form.name} onChange={handleChange} placeholder={t.namePlaceholder} required
                      className="w-full border border-border bg-card px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-accent/60 focus:ring-1 focus:ring-accent/20 transition-colors" />
                  </div>
                  <div className="space-y-2">
                    <label className="font-body text-[11px] text-muted-foreground uppercase tracking-[0.12em]">
                      {t.contactLabel} <span className="text-accent">*</span>
                    </label>
                    <input type="text" name="contact" value={form.contact} onChange={handleChange} placeholder={t.contactPlaceholder} required
                      className="w-full border border-border bg-card px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-accent/60 focus:ring-1 focus:ring-accent/20 transition-colors" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="font-body text-[11px] text-muted-foreground uppercase tracking-[0.12em]">
                    {t.areaLabel} <span className="text-accent">*</span>
                  </label>
                  <select name="area" value={form.area} onChange={handleChange} required
                    className="w-full border border-border bg-card px-4 py-3 font-body text-sm text-foreground focus:outline-none focus:border-accent/60 focus:ring-1 focus:ring-accent/20 transition-colors appearance-none">
                    <option value="" disabled>{t.areaPlaceholder}</option>
                    {t.areas.map((a) => <option key={a} value={a}>{a}</option>)}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="font-body text-[11px] text-muted-foreground uppercase tracking-[0.12em]">
                    {t.messageLabel} <span className="text-muted-foreground/50 normal-case tracking-normal">{t.messageSub}</span>
                  </label>
                  <textarea name="message" value={form.message} onChange={handleChange} rows={4} placeholder={t.messagePlaceholder}
                    className="w-full border border-border bg-card px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-accent/60 focus:ring-1 focus:ring-accent/20 transition-colors resize-none" />
                </div>

                <div className="flex items-start gap-2.5 p-3.5 bg-secondary border border-border">
                  <Lock className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                  <p className="font-body text-[11px] text-muted-foreground leading-relaxed">
                    {t.confidential}
                    <span className="text-muted-foreground/55 block mt-0.5 italic">{t.confidentialSub}</span>
                  </p>
                </div>

                <button type="submit" disabled={!isValid || loading} className={ctaPrimary}>
                  {loading ? (
                    <><span className="w-4 h-4 border-2 border-background/30 border-t-background rounded-full animate-spin" />{t.submitting}</>
                  ) : (
                    <>{t.submit}<EditorialArrow className={ARROW_CLS} /></>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Info */}
          <div className="scroll-reveal-right">
            <div className="mb-10">
              <h2 className="font-display font-bold text-foreground text-4xl xl:text-5xl leading-none tracking-tight">
                {t.infoHeading1}<span className="text-gradient-gold"> {t.infoHeading2}</span>
              </h2>
              <p className="font-body text-muted-foreground text-sm mt-4">{t.infoSub}</p>
            </div>

            <div className="space-y-4">
              <a href="tel:17302160366" className="group flex items-center gap-4 p-5 border border-border bg-card hover:border-accent/40 hover:shadow-md transition-all duration-300">
                <div className="w-10 h-10 bg-accent/10 flex items-center justify-center shrink-0 group-hover:bg-accent/18 transition-colors">
                  <Phone className="w-4 h-4 text-accent" />
                </div>
                <div>
                  <p className="font-body text-[10px] text-muted-foreground uppercase tracking-[0.12em]">{t.phone}</p>
                  <p className="font-display text-base font-semibold text-foreground mt-0.5">173-0216-0366</p>
                </div>
              </a>

              <a href="mailto:coverforyouking@163.com" className="group flex items-center gap-4 p-5 border border-border bg-card hover:border-accent/40 hover:shadow-md transition-all duration-300">
                <div className="w-10 h-10 bg-accent/10 flex items-center justify-center shrink-0 group-hover:bg-accent/18 transition-colors">
                  <Mail className="w-4 h-4 text-accent" />
                </div>
                <div className="min-w-0">
                  <p className="font-body text-[10px] text-muted-foreground uppercase tracking-[0.12em]">{t.email}</p>
                  <p className="font-display text-sm font-semibold text-foreground mt-0.5 truncate">coverforyouking@163.com</p>
                </div>
              </a>

              <div className="flex items-center gap-4 p-5 border border-border bg-card">
                <div className="w-10 h-10 bg-accent/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-accent" />
                </div>
                <div>
                  <p className="font-body text-[10px] text-muted-foreground uppercase tracking-[0.12em]">{t.location}</p>
                  <p className="font-display text-base font-semibold text-foreground mt-0.5">{t.locationVal}</p>
                </div>
              </div>
            </div>

            <div className="mt-5 p-5 border border-border bg-secondary">
              <p className="font-body text-[11px] text-muted-foreground">{t.wechatLabel}</p>
              <p className="font-body text-sm font-medium text-foreground mt-1">Jessica_QinTong</p>
              <p className="font-body text-[10px] text-muted-foreground/60 mt-2 italic">{t.wechatSub}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
