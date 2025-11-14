import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NIDAA | نداء",
  description:
    "NIDAA | نداء - جهاز ذكي لرصد الحوادث فور وقوعها وإرسال بلاغ آلي لجهات الطوارئ لتسريع الاستجابة وإنقاذ الأرواح.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
