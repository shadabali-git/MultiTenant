import { Card, PageTitle } from "./ui";
import { notices } from "./data";

export default function Notices() {
  return (
    <>
      <PageTitle title="Notices" sub="Announcements from the school office." />
      <div className="space-y-4">
        {notices.map((n) => (
          <Card key={n.id}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-xl font-semibold">{n.title}</h2>
              <span className="rounded-full bg-[#fdf0d3] px-3 py-1 text-xs font-semibold text-[#7a5300]">{n.tag}</span>
            </div>
            <p className="mt-1 text-sm text-[#5c6b62]">{n.date}</p>
            <p className="mt-3 leading-relaxed">{n.text}</p>
          </Card>
        ))}
      </div>
    </>
  );
}
