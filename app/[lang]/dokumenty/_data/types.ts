import type { Locale } from "@/app/[lang]/i18n-config";

export type Section = { heading: string; html: string };
export type DocContent = Section[];
export type ContentMap = Partial<Record<Locale, DocContent>>;
