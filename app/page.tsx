"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Language = "ar" | "en";
type Theme = "light" | "dark";

type OrderFormState = {
  segment: "public" | "bus" | "";
  vehicleType: string;
  plateNumber: string;
  chassisNumber: string;
  phone: string;
  driverName: string;
  civilId: string;
};

const initialOrder: OrderFormState = {
  segment: "",
  vehicleType: "",
  plateNumber: "",
  chassisNumber: "",
  phone: "",
  driverName: "",
  civilId: "",
};

const copy = {
  ar: {
    loginHint: "دخول المسؤولين إلى لوحة التحكم",
    loginEmailPlaceholder: "البريد الإلكتروني للمسؤول",
    loginButton: "تسجيل الدخول",
    heroTitle: "نداء — استجابة طارئة أسرع، بذكاء داخل مركبتك",
    heroSubtitle: "جهاز ذكي يُركّب على لوحة القيادة، يرصد الحوادث فور وقوعها ويبلغ الطوارئ خلال ثوانٍ.",
    heroBadge: "فعّال في الحوادث الصامتة عندما لا يستطيع أحد طلب النجدة.",
    heroText:
      "نداء هو حساس ذكي يُركّب داخل المركبة يراقب قوة الصدمة، يحدد مستوى شدتها (بسيط، متوسط، جسيم)، ثم يرسل بلاغًا آليًا إلى مركز الطوارئ مع موقع الحادث وبيانات المركبة والسائق — دون أي تدخل منك.",
    metrics: [
      "استجابة أسرع للحوادث",
      "تقليل وقت التبليغ الحرِج",
      "دقة عالية في تحديد الموقع",
    ],
    mediaTitle: "كيف يعمل جهاز نداء؟",
    mediaTag: "رصد فوري للحوادث 24/7",
    mediaCaption:
      "تركيب بسيط داخل السيارة، بعده يعمل النظام تلقائيًا دون أي خطوات إضافية من السائق.",
    mediaFooter:
      "يمكنك استبدال هذه الصورة لاحقًا بصورة أو فيديو توضيحي يخص شركتك ومنتج نداء.",
    orderTitle: "طلب جهاز نداء",
    orderSubtitle:
      "املأ بيانات المركبة ليتم تسجيلها في النظام وربطها بجهاز نداء الذكي.",
    segmentLabel: "نوع الاستخدام",
    segmentPlaceholder: "اختر نوع المركبات",
    segmentPublic: "المركبات العامة",
    segmentBus: "الحافلات",
    vehicleType: "نوع المركبة",
    plateNumber: "رقم المركبة",
    chassisNumber: "رقم الشاصي (VIN)",
    phone: "رقم الهاتف للتواصل",
    driverName: "اسم مالك المركبة / السائق",
    civilId: "الرقم المدني",
    submitOrder: "إرسال طلب الجهاز",
    orderHelper:
      "بعد إرسال الطلب، سيقوم فريق نداء بالتواصل معك لتأكيد البيانات وتحديد موعد التركيب.",
    orderSummaryTitle: "مزايا الاشتراك في نداء",
    orderSummaryItems: [
      "إرسال بلاغ آلي لمركز الطوارئ مع موقع الحادث الجغرافي.",
      "تصنيف مستوى شدة الحادث خلال أقل من ثانية.",
      "حفظ بيانات المركبة والسائق لسرعة التواصل.",
      "لوحة تحكم متقدمة للمشغلين لمتابعة البلاغات والمركبات المسجلة.",
    ],
    supportTitle: "الدعم الفني وخدمة العملاء",
    supportSubtitle:
      "فريق نداء متواجد لمساعدتك في التركيب، وربط النظام، والإجابة عن جميع الاستفسارات.",
    supportChannels: {
      phoneLabel: "هاتف الدعم",
      phoneValue: "+968 0000 0000",
      emailLabel: "البريد الإلكتروني",
      emailValue: "support@nidaa.sa",
      portalLabel: "نظام التذاكر",
      portalValue: "فتح تذكرة دعم الآن",
    },
    supportFormTitle: "راسل فريق نداء",
    supportFormPlaceholder: "اكتب وصفًا مختصرًا للمشكلة أو الاستفسار...",
    supportSubmit: "إرسال الطلب إلى الدعم",
    supportNote:
      "يمكن تعديل أرقام التواصل والبريد الإلكتروني لاحقًا بما يتناسب مع بيانات شركتك.",
    footerRights: "جميع الحقوق محفوظة لشركة نداء.",
    footerSystem: "لوحة تحكم متقدمة لمراكز التحكم والطوارئ.",
    langArabic: "عربي",
    langEnglish: "English",
    themeLight: "فاتح",
    themeDark: "داكن",
    toastOrder: "تم استلام طلبك بنجاح كتجربة واجهة. يمكنك ربطه لاحقًا بقاعدة البيانات.",
  },
  en: {
    loginHint: "Admin access to the NIDAA control dashboard.",
    loginEmailPlaceholder: "Admin email",
    loginButton: "Log in",
    heroTitle: "NIDAA – Faster emergency response from inside your vehicle",
    heroSubtitle:
      "A smart in-vehicle device that detects collisions instantly and alerts emergency services within seconds.",
    heroBadge:
      "Designed for silent accidents when no one is able to make the emergency call.",
    heroText:
      "NIDAA is an intelligent sensor installed on the dashboard. It measures impact severity (minor, medium, severe) and automatically sends a rich incident report with GPS location, vehicle details, and driver data to emergency centers — with zero driver action.",
    metrics: [
      "Faster emergency response",
      "Critical delay in reporting eliminated",
      "High accuracy GPS location",
    ],
    mediaTitle: "How does the NIDAA device work?",
    mediaTag: "Real‑time accident detection 24/7",
    mediaCaption:
      "Once installed, the device operates automatically with no extra actions required from the driver.",
    mediaFooter:
      "You can later replace this image with your own product image or awareness video frame.",
    orderTitle: "Request the NIDAA device",
    orderSubtitle:
      "Fill in your vehicle information to register it in the platform and link it with the NIDAA device.",
    segmentLabel: "Usage type",
    segmentPlaceholder: "Select vehicle category",
    segmentPublic: "Public vehicles",
    segmentBus: "Buses",
    vehicleType: "Vehicle type",
    plateNumber: "Plate number",
    chassisNumber: "Chassis (VIN)",
    phone: "Contact phone number",
    driverName: "Vehicle owner / driver name",
    civilId: "Civil ID",
    submitOrder: "Submit device request",
    orderHelper:
      "After submission, the NIDAA team will contact you to verify the data and schedule installation.",
    orderSummaryTitle: "Key benefits of NIDAA",
    orderSummaryItems: [
      "Automatic emergency notification with precise GPS location.",
      "Accident severity classification in less than one second.",
      "Stored vehicle and driver data for faster coordination.",
      "Advanced dashboard for operators to track incidents and vehicles.",
    ],
    supportTitle: "Technical support & customer care",
    supportSubtitle:
      "The NIDAA team is available to assist with installation, integration, and any technical questions.",
    supportChannels: {
      phoneLabel: "Support phone",
      phoneValue: "+968 0000 0000",
      emailLabel: "Support email",
      emailValue: "support@nidaa.sa",
      portalLabel: "Ticketing portal",
      portalValue: "Open a support ticket",
    },
    supportFormTitle: "Contact the NIDAA team",
    supportFormPlaceholder: "Describe your issue or question briefly...",
    supportSubmit: "Send to support",
    supportNote:
      "You can change the contact numbers and email later to match your production data.",
    footerRights: "All rights reserved for NIDAA.",
    footerSystem: "Advanced control dashboard for emergency centers.",
    langArabic: "Arabic",
    langEnglish: "English",
    themeLight: "Light",
    themeDark: "Dark",
    toastOrder:
      "Order captured successfully for demo purposes. Connect it later to your real backend.",
  },
};

export default function HomePage() {
  const router = useRouter();
  const [language, setLanguage] = useState<Language>("ar");
  const [theme, setTheme] = useState<Theme>("light");
  const [order, setOrder] = useState<OrderFormState>(initialOrder);

  const t = copy[language];

  const handleLoginSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    router.push("/admin");
  };

  const handleOrderChange =
    (field: keyof OrderFormState) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      setOrder((prev) => ({
        ...prev,
        [field]: event.target.value,
      }));
    };

  const handleOrderSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    // Demo only – no backend. You can replace with API call.
    if (typeof window !== "undefined") {
      window.alert(t.toastOrder);
    }
    setOrder(initialOrder);
  };

  const year = new Date().getFullYear();

  return (
    <div
      className={`page ${theme} ${
        language === "ar" ? "rtl" : "ltr"
      }`}
    >
      <header className="top-bar">
        <div className="top-bar-left">
          <div className="logo-chip">
            <img
              src="/nidaa-logo.jpeg"
              alt="NIDAA logo"
            />
            <div className="logo-chip-text">
              <span>نداء | NIDAA</span>
              <span>منصّة ذكية لبلاغات الحوادث</span>
            </div>
          </div>
          <form
            className="inline-login-form"
            onSubmit={handleLoginSubmit}
          >
            <span className="chip-label">
              {t.loginHint}
            </span>
            <input
              className="inline-input"
              type="email"
              placeholder={t.loginEmailPlaceholder}
              required
            />
            <button
              type="submit"
              className="btn-primary"
            >
              <span>{t.loginButton}</span>
              <span className="icon-small">↗</span>
            </button>
          </form>
        </div>

        <div className="top-bar-right">
          <div className="toggle-group">
            <button
              type="button"
              className={`toggle-button ${
                language === "ar" ? "active" : ""
              }`}
              onClick={() => setLanguage("ar")}
            >
              {t.langArabic}
            </button>
            <button
              type="button"
              className={`toggle-button ${
                language === "en" ? "active" : ""
              }`}
              onClick={() => setLanguage("en")}
            >
              {t.langEnglish}
            </button>
          </div>
          <div className="toggle-group">
            <button
              type="button"
              className={`toggle-button ${
                theme === "light" ? "active" : ""
              }`}
              onClick={() => setTheme("light")}
            >
              {t.themeLight}
            </button>
            <button
              type="button"
              className={`toggle-button ${
                theme === "dark" ? "active" : ""
              }`}
              onClick={() => setTheme("dark")}
            >
              {t.themeDark}
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="hero">
          <article className="hero-card">
            <div className="hero-header">
              <div className="hero-brand">
                <img
                  src="/nidaa-logo.jpeg"
                  className="hero-logo"
                  alt="NIDAA logo"
                />
                <div className="hero-title-block">
                  <h1>{t.heroTitle}</h1>
                  <h2>{t.heroSubtitle}</h2>
                </div>
              </div>
              <div className="hero-badge">
                <span className="hero-badge-dot" />
                <span>{t.heroBadge}</span>
              </div>
            </div>
            <div className="hero-body">
              <p>{t.heroText}</p>
              <div className="hero-metrics">
                {t.metrics.map((metric) => (
                  <span
                    className="metric-pill"
                    key={metric}
                  >
                    {metric}
                  </span>
                ))}
              </div>
            </div>
          </article>

          <article className="media-card">
            <div className="media-header">
              <div className="media-title">
                {t.mediaTitle}
              </div>
              <div className="media-tag">
                {t.mediaTag}
              </div>
            </div>
            <div className="media-visual">
              <img
                src="/nidaa-logo.jpeg"
                alt="NIDAA device visual"
              />
              <div className="media-overlay" />
              <div className="media-caption">
                <span>{t.mediaCaption}</span>
                <span className="media-badge">
                  NIDAA Concept
                </span>
              </div>
            </div>
            <p className="media-footer">
              {t.mediaFooter}
            </p>
          </article>
        </section>

        {/* Order */}
        <section className="section">
          <div className="section-header">
            <div className="section-title-block">
              <h3>{t.orderTitle}</h3>
              <p>{t.orderSubtitle}</p>
            </div>
            <div className="section-chip-row">
              <span className="badge-outline">
                GPS + Collision Detection
              </span>
              <span className="badge-outline">
                Public fleets & buses
              </span>
            </div>
          </div>

          <div className="card order-grid">
            <form onSubmit={handleOrderSubmit}>
              <div className="form-grid">
                <div className="form-control">
                  <label htmlFor="segment">
                    {t.segmentLabel}
                  </label>
                  <select
                    id="segment"
                    value={order.segment}
                    onChange={handleOrderChange("segment")}
                  >
                    <option value="">
                      {t.segmentPlaceholder}
                    </option>
                    <option value="public">
                      {t.segmentPublic}
                    </option>
                    <option value="bus">
                      {t.segmentBus}
                    </option>
                  </select>
                </div>

                <div className="form-control">
                  <label htmlFor="vehicleType">
                    {t.vehicleType}
                  </label>
                  <input
                    id="vehicleType"
                    value={order.vehicleType}
                    onChange={handleOrderChange("vehicleType")}
                    placeholder={t.vehicleType}
                    required
                  />
                </div>

                <div className="form-control">
                  <label htmlFor="plateNumber">
                    {t.plateNumber}
                  </label>
                  <input
                    id="plateNumber"
                    value={order.plateNumber}
                    onChange={handleOrderChange("plateNumber")}
                    placeholder={t.plateNumber}
                    required
                  />
                </div>

                <div className="form-control">
                  <label htmlFor="chassisNumber">
                    {t.chassisNumber}
                  </label>
                  <input
                    id="chassisNumber"
                    value={order.chassisNumber}
                    onChange={handleOrderChange("chassisNumber")}
                    placeholder={t.chassisNumber}
                    required
                  />
                </div>

                <div className="form-control">
                  <label htmlFor="phone">
                    {t.phone}
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={order.phone}
                    onChange={handleOrderChange("phone")}
                    placeholder={t.phone}
                    required
                  />
                </div>

                <div className="form-control">
                  <label htmlFor="driverName">
                    {t.driverName}
                  </label>
                  <input
                    id="driverName"
                    value={order.driverName}
                    onChange={handleOrderChange("driverName")}
                    placeholder={t.driverName}
                    required
                  />
                </div>

                <div className="form-control">
                  <label htmlFor="civilId">
                    {t.civilId}
                  </label>
                  <input
                    id="civilId"
                    value={order.civilId}
                    onChange={handleOrderChange("civilId")}
                    placeholder={t.civilId}
                    required
                  />
                </div>
              </div>

              <div
                style={{
                  marginTop: 14,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 10,
                  flexWrap: "wrap",
                }}
              >
                <p className="helper-text">
                  {t.orderHelper}
                </p>
                <button
                  type="submit"
                  className="btn-primary"
                >
                  {t.submitOrder}
                </button>
              </div>
            </form>

            <div className="order-summary">
              <h4>{t.orderSummaryTitle}</h4>
              <ul>
                {t.orderSummaryItems.map(
                  (item: string) => (
                    <li key={item}>{item}</li>
                  )
                )}
              </ul>
            </div>
          </div>
        </section>

        {/* Support */}
        <section className="section">
          <div className="section-header">
            <div className="section-title-block">
              <h3>{t.supportTitle}</h3>
              <p>{t.supportSubtitle}</p>
            </div>
          </div>

          <div className="card support-layout">
            <div>
              <div className="support-item">
                <div className="support-icon">
                  ☎
                </div>
                <div>
                  <div className="support-label">
                    {t.supportChannels.phoneLabel}
                  </div>
                  <div>
                    {
                      t.supportChannels
                        .phoneValue
                    }
                  </div>
                </div>
              </div>

              <div className="support-item">
                <div className="support-icon">
                  ✉
                </div>
                <div>
                  <div className="support-label">
                    {t.supportChannels.emailLabel}
                  </div>
                  <div>
                    {
                      t.supportChannels
                        .emailValue
                    }
                  </div>
                </div>
              </div>

              <div className="support-item">
                <div className="support-icon">
                  ⚙
                </div>
                <div>
                  <div className="support-label">
                    {t.supportChannels.portalLabel}
                  </div>
                  <div>
                    {
                      t.supportChannels
                        .portalValue
                    }
                  </div>
                </div>
              </div>

              <p className="helper-text" style={{ marginTop: 12 }}>
                {t.supportNote}
              </p>
            </div>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                if (typeof window !== "undefined") {
                  window.alert(
                    "تم إرسال طلب الدعم (تجريبي). يمكنك ربط هذا النموذج لاحقًا بنظام التذاكر.",
                  );
                }
              }}
            >
              <div className="form-control">
                <label htmlFor="supportMessage">
                  {t.supportFormTitle}
                </label>
                <textarea
                  id="supportMessage"
                  rows={4}
                  placeholder={
                    t.supportFormPlaceholder
                  }
                />
              </div>
              <div style={{ marginTop: 10 }}>
                <button
                  type="submit"
                  className="btn-ghost"
                >
                  {t.supportSubmit}
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>
          © {year} {t.footerRights}
        </span>
        <span>{t.footerSystem}</span>
      </footer>
    </div>
  );
}
