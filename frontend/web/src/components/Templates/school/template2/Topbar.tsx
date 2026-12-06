import { Icon } from "./ui";
import { IMAGES, student } from "./data";

export default function Topbar({ onMenu, onBell }: { onMenu: () => void; onBell: () => void }) {
  return (
    <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-[#e3ddcf] bg-[#f6f3ec]/90 px-4 py-3 backdrop-blur md:px-8">
      <button className="grid h-10 w-10 place-items-center rounded-xl border border-[#e3ddcf] bg-white lg:hidden" onClick={onMenu} aria-label="Open menu">
        <Icon name="menu" />
      </button>

      <label className="relative hidden max-w-md flex-1 sm:block">
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#5c6b62]"><Icon name="search" size={18} /></span>
        <input type="search" placeholder="Search subjects, notices, homework" className="w-full rounded-xl border border-[#e3ddcf] bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#14382b] focus:ring-2 focus:ring-[#14382b]/15" />
      </label>

      <div className="ml-auto flex items-center gap-3">
        <button onClick={onBell} className="relative grid h-10 w-10 place-items-center rounded-xl border border-[#e3ddcf] bg-white" aria-label="Notices">
          <Icon name="bell" />
          <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-[#e4572e]" />
        </button>
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={IMAGES.avatar} alt={student.name} width={200} height={200} className="h-10 w-10 rounded-full object-cover" />
          <div className="hidden text-sm leading-tight md:block">
            <div className="font-semibold">{student.name}</div>
            <div className="text-[#5c6b62]">Class {student.class}</div>
          </div>
        </div>
      </div>
    </header>
  );
}
