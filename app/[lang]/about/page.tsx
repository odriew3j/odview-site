import About from "../../about/page";

export function generateStaticParams() {
  return [{ lang: "fa" }, { lang: "en" }];
}

export default function LocalizedAbout() {
  return <About />;
}
