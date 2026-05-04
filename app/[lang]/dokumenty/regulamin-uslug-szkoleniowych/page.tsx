import { notFound } from "next/navigation";
import type { Metadata } from "next";
import DocumentLayout from "@/components/DocumentLayout";
import { getDictionary, hasLocale } from "../../dictionaries";
import { buildAlternates } from "../../route-map";
import { trainingContent } from "../_data/training";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/dokumenty/regulamin-uslug-szkoleniowych">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    title: dict.metadata.trainingTermsTitle,
    alternates: buildAlternates(lang, { kind: "doc", key: "training" }),
  };
}

export default async function RegulaminUslugSzkoleniowych({
  params,
}: PageProps<"/[lang]/dokumenty/regulamin-uslug-szkoleniowych">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const item = dict.documents.items.find((d) => d.slug === "regulamin-uslug-szkoleniowych");
  const content = trainingContent[lang] ?? trainingContent.en ?? [];
  const isFallback = !trainingContent[lang] && lang !== "en";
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
          {section.heading && <h2>{section.heading}</h2>}
          <div dangerouslySetInnerHTML={{ __html: section.html }} />
        </section>
      ))}
    </DocumentLayout>
  );
}
