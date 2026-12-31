import MeetP from "../../meet-p/page";

export function generateStaticParams() {
  return [{ lang: "fa" }, { lang: "en" }];
}

export default function LocalizedMeetP() {
  return <MeetP />;
}
