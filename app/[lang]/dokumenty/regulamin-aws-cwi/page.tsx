import { notFound } from "next/navigation";
import type { Metadata } from "next";
import DocumentLayout from "@/components/DocumentLayout";
import { getDictionary, hasLocale } from "../../dictionaries";
import { buildAlternates } from "../../route-map";
import { cwiContent } from "../_data/cwi";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/dokumenty/regulamin-aws-cwi">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    title: dict.metadata.cwiTermsTitle,
    alternates: buildAlternates(lang, { kind: "doc", key: "cwi" }),
  };
}

export default async function RegulaminAwsCwi({
  params,
}: PageProps<"/[lang]/dokumenty/regulamin-aws-cwi">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const item = dict.documents.items.find((d) => d.slug === "regulamin-aws-cwi");
  const content = cwiContent[lang] ?? cwiContent.en ?? [];
  const isFallback = !cwiContent[lang];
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
