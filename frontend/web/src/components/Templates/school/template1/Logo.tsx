export default function Logo() {
  return (
    <a href="#" className="flex items-center gap-2 font-bold text-lg">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-700 text-white">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M22 10 12 5 2 10l10 5 10-5Z" />
          <path d="M6 12v5c3 2 9 2 12 0v-5" />
        </svg>
      </span>
      <span>BlueWave <span className="text-blue-700">School</span></span>
    </a>
  );
}
