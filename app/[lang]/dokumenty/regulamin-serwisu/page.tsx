import { notFound } from "next/navigation";
import type { Metadata } from "next";
import DocumentLayout from "@/components/DocumentLayout";
import { getDictionary, hasLocale } from "../../dictionaries";
import { buildAlternates } from "../../route-map";
import { serviceContent } from "../_data/service";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/dokumenty/regulamin-serwisu">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    title: dict.metadata.serviceTermsTitle,
    alternates: buildAlternates(lang, { kind: "doc", key: "terms" }),
  };
}

export default async function RegulaminSerwisu({
  params,
}: PageProps<"/[lang]/dokumenty/regulamin-serwisu">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const item = dict.documents.items.find((d) => d.slug === "regulamin-serwisu");
  const content = serviceContent[lang] ?? serviceContent.en ?? [];
  const isFallback = !serviceContent[lang];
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
