"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { defaultLocale, locales, type Locale } from "./i18n-config";

const messages: Record<Locale, { heading: string; body: string; back: string }> = {
  pl: { heading: "Strona nie została znaleziona", body: "Adres może być nieprawidłowy lub strona została przeniesiona.", back: "Wróć na stronę główną" },
  en: { heading: "Page not found", body: "The address may be invalid or the page has been moved.", back: "Back to homepage" },
  de: { heading: "Seite nicht gefunden", body: "Die Adresse ist möglicherweise ungültig oder die Seite wurde verschoben.", back: "Zurück zur Startseite" },
  fr: { heading: "Page introuvable", body: "L'adresse est peut-être incorrecte ou la page a été déplacée.", back: "Retour à l'accueil" },
  es: { heading: "Página no encontrada", body: "La dirección puede ser incorrecta o la página se ha movido.", back: "Volver al inicio" },
  it: { heading: "Pagina non trovata", body: "L'indirizzo potrebbe essere errato o la pagina è stata spostata.", back: "Torna alla home" },
  pt: { heading: "Página não encontrada", body: "O endereço pode estar incorreto ou a página foi movida.", back: "Voltar ao início" },
  nl: { heading: "Pagina niet gevonden", body: "Het adres is mogelijk ongeldig of de pagina is verplaatst.", back: "Terug naar de homepage" },
  sv: { heading: "Sidan hittades inte", body: "Adressen kan vara felaktig eller så har sidan flyttats.", back: "Tillbaka till startsidan" },
  cs: { heading: "Stránka nenalezena", body: "Adresa může být neplatná nebo byla stránka přesunuta.", back: "Zpět na hlavní stránku" },
  hu: { heading: "Az oldal nem található", body: "A cím lehet érvénytelen, vagy az oldalt áthelyezték.", back: "Vissza a főoldalra" },
  uk: { heading: "Сторінку не знайдено", body: "Адреса може бути недійсною, або сторінку було переміщено.", back: "На головну" },
  ru: { heading: "Страница не найдена", body: "Адрес может быть неверным или страница была перемещена.", back: "На главную" },
  tr: { heading: "Sayfa bulunamadı", body: "Adres geçersiz olabilir veya sayfa taşınmış olabilir.", back: "Ana sayfaya dön" },
  ar: { heading: "الصفحة غير موجودة", body: "قد يكون العنوان غير صحيح أو تم نقل الصفحة.", back: "العودة إلى الصفحة الرئيسية" },
  zh: { heading: "页面未找到", body: "地址可能无效，或者页面已被移动。", back: "返回首页" },
  hi: { heading: "पेज नहीं मिला", body: "पता अमान्य हो सकता है या पेज को स्थानांतरित कर दिया गया है।", back: "होमपेज पर वापस जाएं" },
  ne: { heading: "पृष्ठ फेला परेन", body: "ठेगाना अमान्य हुन सक्छ वा पृष्ठ सारिएको छ।", back: "गृहपृष्ठमा फर्कनुहोस्" },
  fil: { heading: "Hindi nahanap ang pahina", body: "Maaaring mali ang address o inilipat na ang pahina.", back: "Bumalik sa home page" },
  sl: { heading: "Stran ni najdena", body: "Naslov je morda neveljaven ali pa je bila stran premaknjena.", back: "Nazaj na domačo stran" },
};

function detectLang(pathname: string): Locale {
  const first = pathname.split("/").filter(Boolean)[0];
  if (first && (locales as readonly string[]).includes(first)) {
    return first as Locale;
  }
  return defaultLocale;
}

export default function NotFound() {
  const pathname = usePathname();
  const lang = detectLang(pathname);
  const m = messages[lang];

  return (
    <section>
      <div className="mx-auto max-w-3xl px-6 pt-32 pb-32 text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-[#4b4b4b] mb-6">404</p>
        <h1 className="text-[40px] md:text-[64px] leading-[0.95] font-bold tracking-tight">
          {m.heading}
        </h1>
        <p className="mt-8 text-lg text-[#4b4b4b] leading-relaxed">
          {m.body}
        </p>
        <Link
          href={`/${lang}`}
          className="mt-10 inline-flex items-center justify-center h-14 px-8 rounded-full bg-black text-white font-semibold hover:bg-black/85 transition-colors"
        >
          {m.back}
        </Link>
      </div>
    </section>
  );
}
