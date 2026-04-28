import { notFound } from "next/navigation";
import type { Metadata } from "next";
import DocumentLayout from "@/components/DocumentLayout";
import { getDictionary, hasLocale } from "../../dictionaries";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/dokumenty/regulamin-aws-cwi">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return { title: dict.metadata.cwiTermsTitle };
}

export default async function RegulaminAwsCwi({
  params,
}: PageProps<"/[lang]/dokumenty/regulamin-aws-cwi">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const item = dict.documents.items.find((d) => d.slug === "regulamin-aws-cwi");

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
