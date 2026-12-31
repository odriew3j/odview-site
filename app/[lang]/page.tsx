import Home from "../page";

export function generateStaticParams() {
  return [{ lang: "fa" }, { lang: "en" }];
}

export default function LocalizedHome() {
  return <Home />;
}
