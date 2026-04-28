import { notFound } from "next/navigation";
import type { Metadata } from "next";
import DocumentLayout from "@/components/DocumentLayout";
import { getDictionary, hasLocale } from "../../dictionaries";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/dokumenty/regulamin-uslug-szkoleniowych">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return { title: dict.metadata.trainingTermsTitle };
}

export default async function RegulaminUslugSzkoleniowych({
  params,
}: PageProps<"/[lang]/dokumenty/regulamin-uslug-szkoleniowych">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const item = dict.documents.items.find((d) => d.slug === "regulamin-uslug-szkoleniowych");

  return (
    <DocumentLayout
      lang={lang}
      kicker={dict.documents.kicker}
      title={item?.title ?? ""}
      backLabel={dict.documents.h1}
    >
      <p>{dict.common.comingSoonInline}</p>
    </DocumentLayout>
  );
}
