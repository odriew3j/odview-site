"use client";

import { LegalPage } from "@/components/legal";

export default function Terms() {
  return (
    <LegalPage
      title={{ fa: "شرایط استفاده", en: "Terms of Use" }}
      updated={{
        fa: "آخرین به‌روزرسانی: ۲۹ دسامبر ۲۰۲۶",
        en: "Last updated: 29 December 2026",
      }}
      intro={{
        fa: "این شرایط برای استفاده از وب‌سایت ODView و سرویس جلسه آنلاین میت‌پی (Meet-P) است. با استفاده از آن‌ها، این شرایط را می‌پذیرید.",
        en: "These terms cover the ODView website and the Meet-P online meeting service. By using them, you accept these terms.",
      }}
      sections={[
        {
          heading: { fa: "استفاده مجاز", en: "Acceptable use" },
          body: [
            {
              fa: "میت‌پی برای جلسه، آموزش و گفت‌وگوی مشروع است. استفاده برای آزار و اذیت، محتوای غیرقانونی، نقض حقوق دیگران، اسپم یا آسیب‌زدن به سرویس و کاربران دیگر ممنوع است. کد اتاق را فقط با افرادی به اشتراک بگذارید که می‌خواهید در جلسه باشند.",
              en: "Meet-P is for meetings, teaching and lawful conversation. Using it for harassment, illegal content, violating others' rights, spam, or harming the service or other users is not allowed. Share your room code only with people you want in the meeting.",
            },
          ],
        },
        {
          heading: { fa: "مسئولیت محتوای شما", en: "Your content, your responsibility" },
          body: [
            {
              fa: "هرچه در جلسه می‌گویید، نشان می‌دهید یا به اشتراک می‌گذارید مسئولیت خودتان است. دیگر شرکت‌کنندگان ممکن است جلسه را ضبط کنند؛ چیزی را که نمی‌خواهید ضبط شود به اشتراک نگذارید. برای ضبط جلسه دیگران، رضایتشان را بگیرید.",
              en: "Whatever you say, show or share in a meeting is your responsibility. Other participants may record the meeting, so do not share anything you would not want recorded. Get others' consent before recording them.",
            },
          ],
        },
        {
          heading: { fa: "دسترسی به سرویس", en: "Service availability" },
          body: [
            {
              fa: "سرویس «همان‌طور که هست» ارائه می‌شود و ممکن است گاهی در دسترس نباشد یا تغییر کند. برای جلسه‌های حیاتی، همیشه یک راه جایگزین داشته باشید. ممکن است دسترسی کاربری را که این شرایط را نقض کند محدود یا قطع کنیم.",
              en: "The service is provided “as is” and may occasionally be unavailable or change. For critical meetings, always have a backup plan. We may limit or cut off access for users who break these terms.",
            },
          ],
        },
        {
          heading: { fa: "حریم خصوصی و تماس", en: "Privacy and contact" },
          body: [
            {
              fa: "نحوه برخورد با داده‌ها در صفحه حریم خصوصی توضیح داده شده است. برای گزارش تخلف، مشکل یا هر پرسشی درباره این شرایط، به support@odview.ir ایمیل بزنید.",
              en: "How data is handled is explained on the privacy page. To report abuse, a problem, or ask anything about these terms, email support@odview.ir.",
            },
          ],
        },
      ]}
    />
  );
}
