import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Руководство по безопасности паролей: защита аккаунтов в 2026",
  description: "Как создавать надёжные пароли и защищать аккаунты от взлома. Бесплатный генератор паролей и лучшие практики безопасности.",
};

export default function Page() {
  const s = {
    page: { maxWidth: 720, margin: "0 auto", padding: "32px 20px 60px" } as const,
    h1: { fontSize: 26, fontWeight: 700, color: "#1C1917", marginBottom: 8, lineHeight: 1.3 } as const,
    meta: { fontSize: 13, color: "#A8A29E", marginBottom: 28 } as const,
    h2: { fontSize: 19, fontWeight: 600, color: "#1C1917", marginTop: 32, marginBottom: 10 } as const,
    p: { fontSize: 15, color: "#44403C", lineHeight: 1.8, marginBottom: 14 } as const,
    cta: { display: "inline-block", background: "#0D9488", color: "#fff", borderRadius: 8, padding: "12px 24px", fontSize: 15, fontWeight: 600, textDecoration: "none", marginTop: 8, marginBottom: 8 } as const,
  };

  return (
    <>
      <Header />
      <main style={s.page}>
        <Link href="/blog" style={{ fontSize: 13, color: "#0D9488", textDecoration: "none", marginBottom: 16, display: "block" }}>← Вернуться в Блог</Link>
        <h1 style={s.h1}>Руководство по безопасности паролей: защита аккаунтов в 2026</h1>
        <p style={s.meta}>Декабрь 2026 · 7 мин чтения</p>

        <h2 style={s.h2}>Почему большинство паролей ненадёжны</h2>
        <p style={s.p}>Самые распространённые пароли в 2026 — &quot;123456&quot;, &quot;password&quot; и &quot;qwerty&quot;. Они взламываются за секунду. Даже &quot;P@ssw0rd!&quot; падает за минуты под атакой по словарю с подстановками.</p>

        <h2 style={s.h2}>Что делает пароль надёжным</h2>
        <p style={s.p}>Три свойства: длина (минимум 16 символов), случайность (никаких словарных слов) и уникальность (никогда не используется повторно). <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>Password Generator</Link> создаёт такие пароли мгновенно.</p>

        <h2 style={s.h2}>Менеджеры паролей и двухфакторная аутентификация</h2>
        <p style={s.p}>Никто не запомнит 100 уникальных 16-символьных паролей. Менеджеры паролей (Bitwarden бесплатно) хранят пароли в зашифрованном хранилище и автозаполняют при входе. Включите двухфакторную аутентификацию везде — особенно для почты, банков и соцсетей.</p>

        <h2 style={s.h2}>Что делать после утечки данных</h2>
        <p style={s.p}>Немедленно смените пароль через <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>Password Generator</Link>. Если использовали тот же пароль на других сайтах — смените везде. Включите 2FA. Проверьте haveibeenpwned.com. Шифруйте конфиденциальный текст с помощью <Link href="/tools/text-encryption" style={{ color: "#0D9488" }}>Text Encryption</Link>.</p>


        <Link href="/tools/password-generator" style={s.cta}>Создать надёжный пароль →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
