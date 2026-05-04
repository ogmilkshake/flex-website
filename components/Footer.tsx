import Link from "next/link";
import Image from "next/image";
import AppStoreButtons from "./AppStoreButtons";
import type { Locale } from "@/app/[lang]/i18n-config";
import { localizedHref } from "@/app/[lang]/route-map";

type FooterDict = {
  footer: {
    tagline: string;
    navTitle: string;
    downloadTitle: string;
    home: string;
    about: string;
    download: string;
    faq: string;
    events: string;
    rights: string;
    companyTitle: string;
    aboutCompany: string;
    companyData: string;
    documents: string;
  };
  nav: { logoAria: string };
  common: {
    appStoreLabel: string;
    appStoreName: string;
    appStoreAria: string;
    googlePlayName: string;
    googlePlayAria: string;
  };
};

export default function Footer({ lang, dict }: { lang: Locale; dict: FooterDict }) {
  const f = dict.footer;
  return (
    <footer className="bg-black text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href={`/${lang}`} className="inline-flex items-center" aria-label={dict.nav.logoAria}>
            <Image
              src="/logo/flexwelder.avif"
              alt="FlexWelder"
              width={140}
              height={40}
              className="h-8 w-auto invert -ms-2"
            />
          </Link>
          <p className="mt-6 text-white/70 text-[15px] leading-relaxed max-w-xs">
            {f.tagline}
          </p>
        </div>

        <div>
          <h3 className="text-sm uppercase tracking-wider text-white/50 mb-4">
            {f.navTitle}
          </h3>
          <ul className="space-y-3 text-[15px]">
            <li><Link href={`/${lang}`} className="hover:text-white/70">{f.home}</Link></li>
            <li><Link href={localizedHref(lang, "aboutApp")} className="hover:text-white/70">{f.about}</Link></li>
            <li><Link href={localizedHref(lang, "download")} className="hover:text-white/70">{f.download}</Link></li>
            <li><Link href={localizedHref(lang, "events")} className="hover:text-white/70">{f.events}</Link></li>
            <li><Link href={localizedHref(lang, "faq")} className="hover:text-white/70">{f.faq}</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm uppercase tracking-wider text-white/50 mb-4">
            {f.companyTitle}
          </h3>
          <ul className="space-y-3 text-[15px]">
            <li><Link href={localizedHref(lang, "aboutUs")} className="hover:text-white/70">{f.aboutCompany}</Link></li>
            <li><Link href={localizedHref(lang, "companyData")} className="hover:text-white/70">{f.companyData}</Link></li>
            <li><Link href={localizedHref(lang, "documents")} className="hover:text-white/70">{f.documents}</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm uppercase tracking-wider text-white/50 mb-4">
            {f.downloadTitle}
          </h3>
          <div className="inline-flex flex-col">
          <AppStoreButtons dict={dict.common} variant="dark" stack />
          <div className="mt-6 flex items-center justify-center gap-4">
            <a
              href="https://www.youtube.com/@FlexWelderHub"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 text-white/70 hover:text-white hover:border-white/40 transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/company/flexwelder/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 text-white/70 hover:text-white hover:border-white/40 transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
              </svg>
            </a>
            <a
              href="https://www.facebook.com/people/Flexwelder/61559670960791/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 text-white/70 hover:text-white hover:border-white/40 transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M24 12a12 12 0 1 0-13.88 11.85v-8.38h-3.05V12h3.05V9.36c0-3 1.79-4.67 4.53-4.67 1.31 0 2.69.24 2.69.24v2.95h-1.51c-1.49 0-1.96.93-1.96 1.87V12h3.33l-.53 3.47h-2.8v8.38A12 12 0 0 0 24 12z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/flexwelder/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 text-white/70 hover:text-white hover:border-white/40 transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.86 5.86 0 0 0-2.13 1.38A5.86 5.86 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91a5.86 5.86 0 0 0 1.38 2.13 5.86 5.86 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.86 5.86 0 0 0 2.13-1.38 5.86 5.86 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.86 5.86 0 0 0-1.38-2.13A5.86 5.86 0 0 0 19.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z" />
              </svg>
            </a>
          </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-6 text-sm text-white/50">
          © {new Date().getFullYear()} FlexWelder Passport. {f.rights}
        </div>
      </div>
    </footer>
  );
}
