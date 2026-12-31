import Terms from "../../terms/page";

export function generateStaticParams() {
  return [{ lang: "fa" }, { lang: "en" }];
}

export default function LocalizedTerms() {
  return <Terms />;
}
