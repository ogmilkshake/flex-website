import { notFound } from "next/navigation";
import type { Metadata } from "next";
import DocumentLayout from "@/components/DocumentLayout";
import { getDictionary, hasLocale } from "../../dictionaries";
import { buildAlternates } from "../../route-map";
import { privacyContent } from "../_data/privacy";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/dokumenty/polityka-prywatnosci">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    title: dict.metadata.privacyDocTitle,
    alternates: buildAlternates(lang, { kind: "doc", key: "privacy" }),
  };
}

export default async function Polityka({
  params,
}: PageProps<"/[lang]/dokumenty/polityka-prywatnosci">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const item = dict.documents.items.find((d) => d.slug === "polityka-prywatnosci");
  const content = privacyContent[lang] ?? privacyContent.en ?? [];
  const isFallback = !privacyContent[lang];
  const notice = isFallback ? dict.common.polishVersionNotice : undefined;

  return (
    <DocumentLayout
      lang={lang}
      kicker={dict.documents.kicker}
      title={item?.title ?? ""}
      backLabel={dict.documents.h1}
      notice={notice}
    >
      {content.map((section, i) => (
        <section key={i}>
          <h2>{section.heading}</h2>
          <div dangerouslySetInnerHTML={{ __html: section.html }} />
        </section>
      ))}
    </DocumentLayout>
  );
}
