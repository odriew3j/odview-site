"use client";

import { LegalPage } from "@/components/legal";

export default function Privacy() {
  return (
    <LegalPage
      title={{ fa: "سیاست حریم خصوصی میت‌پی", en: "Meet-P Privacy Policy" }}
      updated={{
        fa: "آخرین به‌روزرسانی: ۲۹ دسامبر ۲۰۲۶",
        en: "Last updated: 29 December 2026",
      }}
      intro={{
        fa: "میت‌پی (Meet-P) برنامه جلسه آنلاینی از ODView است که برای درس شبکه‌های کامپیوتری دانشگاه ساخته شد و حالا به‌صورت عمومی ارائه می‌شود. این صفحه توضیح می‌دهد چه داده‌ای فرستاده می‌شود، چه چیزی ذخیره می‌شود و چه کاری انجام نمی‌دهیم.",
        en: "Meet-P is an online meeting app by ODView, originally built for a university Computer Networks course and now offered publicly. This page explains what data is sent, what is stored, and what we do not do.",
      }}
      sections={[
        {
          heading: { fa: "چه چیزی فرستاده می‌شود", en: "What is sent" },
          body: [
            {
              fa: "نام نمایشی، کد اتاق و پیام‌های چت شما، و — فقط وقتی خودتان روشن کنید — صدای میکروفون، تصویر دوربین یا صفحه نمایش‌تان به سرور جلسه فرستاده می‌شود و برای دیگر افراد همان اتاق بازپخش می‌گردد.",
              en: "Your display name, room code and chat messages and, only while you turn them on, your microphone audio, camera video or screen are sent to the meeting server and relayed to the other people in your room.",
            },
          ],
        },
        {
          heading: { fa: "چه چیزی ذخیره می‌شود", en: "What is stored" },
          body: [
            {
              fa: "سرور پیش‌فرض چت و رسانه را ذخیره نمی‌کند. نام‌های نمایشی و کدهای اتاق در گزارش سرور ثبت می‌شوند. مانند هر سرویس اینترنتی، سرور و ارائه‌دهندگان شبکه آن می‌توانند نشانی IP شما را ببینند. دیگر شرکت‌کنندگان می‌توانند آنچه را می‌بینند یا می‌شنوند ضبط کنند. اگر نشانی سرور دیگری وارد کنید، گرداننده آن سرور تعیین می‌کند چه چیزی ذخیره شود.",
              en: "The default server does not store chat or media. It logs display names and room codes. Like any internet service, the server and its network providers can see your IP address. Other participants can record what they see or hear. If you enter a different server address, that server's operator decides what is stored.",
            },
            {
              fa: "برنامه نشانی سرور و نام نمایشی شما را روی دستگاه خودتان نگه می‌دارد و با حذف برنامه پاک می‌شوند.",
              en: "The app keeps your server address and display name on your device. Uninstalling the app removes them.",
            },
          ],
        },
        {
          heading: { fa: "کارهایی که نمی‌کنیم", en: "What we do not do" },
          body: [
            {
              fa: "تبلیغ، ابزار تحلیلی و ردیابی، و فروش داده نداریم. حساب کاربری هم لازم نیست.",
              en: "No ads, no analytics or tracking, and no selling of data. No account is required either.",
            },
          ],
        },
        {
          heading: { fa: "امنیت، ایمنی و تماس", en: "Security, safety and contact" },
          body: [
            {
              fa: "نسخه انتشار برنامه فقط با اتصال رمزنگاری‌شده wss کار می‌کند. رمزنگاری تا سرور است و سرتاسری نیست. می‌توانید افراد را بی‌صدا یا پنهان کنید و با ایمیل گزارش دهید. برای گزارش مشکل یا درخواست حذف داده‌های گزارش سرور، به support@odview.ir ایمیل بزنید.",
              en: "The release app connects only over encrypted wss. Encryption protects data in transit to the server; it is not end-to-end. You can mute or hide participants and report them by email. To report a problem or ask for log data to be deleted, write to support@odview.ir.",
            },
          ],
        },
      ]}
    />
  );
}
