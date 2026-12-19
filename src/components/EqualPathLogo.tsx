export function EqualPathLogo({ light = false }: { light?: boolean }) {
  return (
    <div className="inline-flex items-center gap-2.5">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-equalpath-gradient shadow-md shadow-purple-900/20">
        <svg
          viewBox="0 0 32 32"
          className="h-6 w-6 text-white"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M7 22C7 15.5 11.5 10 16 10C20.5 10 25 15.5 25 22"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M11 22C11 17.8 13.2 14.5 16 14.5C18.8 14.5 21 17.8 21 22"
            stroke="#DBEAFE"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="16" cy="7.5" r="2.2" fill="#EDE9FE" />
        </svg>
      </div>
      <div className="flex flex-col leading-tight">
        <span
          className={`font-display text-lg font-extrabold tracking-tight ${
            light ? 'text-white' : 'text-slate-900'
          }`}
        >
          Equal<span className={light ? 'text-purple-200' : 'text-purple-700'}>Path</span>
        </span>
        <span
          className={`text-[10px] font-medium tracking-wide uppercase ${
            light ? 'text-purple-200/90' : 'text-slate-500'
          }`}
        >
          No Gender Limits
        </span>
      </div>
    </div>
  );
}
