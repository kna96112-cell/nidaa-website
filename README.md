
# NIDAA | نداء – موقع تجريبي (TypeScript + Next.js)

هذا المشروع عبارة عن نموذج أولي لموقع نداء:

- صفحة عامة للزوار تحتوي على:
  - تسجيل الدخول للمسؤولين في أعلى الصفحة.
  - تعريف تسويقي عن مشروع نداء.
  - نموذج طلب جهاز نداء للمركبات العامة والحافلات.
  - قسم للدعم الفني ووسائل التواصل.

- صفحة لوحة تحكم (للمسؤولين فقط) على المسار `/admin`:
  - عرض طلبات الأجهزة مع بيانات المركبات والسائقين.
  - عرض البلاغات الأساسية (شدة الحادث والموقع).
  - عرض البلاغات الثانوية (تعطل المركبة مع السبب).
  - خريطة تفاعلية (OpenStreetMap) لعرض مواقع المركبات المسجلة.

> الكود مكتوب بـ **TypeScript** باستخدام **Next.js App Router** وملف `page.tsx`.

---

## التشغيل محليًا

### 1. تثبيت الاعتمادات

داخل مجلد المشروع:

```bash
npm install
```

### 2. تشغيل بيئة التطوير

```bash
npm run dev
```

ثم افتح المتصفح على:

- http://localhost:3000  → الصفحة العامة.
- http://localhost:3000/admin → صفحة لوحة التحكم.

يمكنك تعديل النصوص، أرقام التواصل، وربط النماذج بقاعدة بيانات أو واجهات API حسب احتياجك.

---

## NIDAA demo website (TypeScript + Next.js)

This is a prototype for the **NIDAA** website:

- Public landing page:
  - Admin login entry at the top.
  - Marketing description for the NIDAA project.
  - Device request form for public vehicles and buses.
  - Technical support and contact section.

- Admin dashboard page at `/admin`:
  - Device orders list with vehicle & driver info.
  - Primary accident alerts with severity and location.
  - Secondary breakdown alerts (tires, battery, radiator, fuel, stuck).
  - Simple interactive map (OpenStreetMap embed) showing vehicle locations.

The codebase uses **TypeScript** with **Next.js App Router** (`app/page.tsx` and `app/admin/page.tsx`).

Feel free to replace the demo data with real backend integrations.
