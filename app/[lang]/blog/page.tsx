import Blog from "../../blog/page";

export function generateStaticParams() {
  return [{ lang: "fa" }, { lang: "en" }];
}

export default function LocalizedBlog() {
  return <Blog />;
}
