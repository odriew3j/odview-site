import Privacy from "../../privacy/page";

export function generateStaticParams() {
  return [{ lang: "fa" }, { lang: "en" }];
}

export default function LocalizedPrivacy() {
  return <Privacy />;
}
