import Works from "../../works/page";

export function generateStaticParams() {
  return [{ lang: "fa" }, { lang: "en" }];
}

export default function LocalizedWorks() {
  return <Works />;
}
