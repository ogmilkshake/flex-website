type Dict = {
  appStoreLabel: string;
  appStoreName: string;
  appStoreAria: string;
  googlePlayName: string;
  googlePlayAria: string;
};

type Props = {
  dict: Dict;
  variant?: "light" | "dark";
  stack?: boolean;
};

export default function AppStoreButtons({ dict, variant = "light", stack = false }: Props) {
  const base =
    "inline-flex items-center gap-3 h-14 px-5 rounded-2xl border transition-colors";
  const styles =
    variant === "dark"
      ? "border-white/20 bg-white/5 hover:bg-white/10 text-white"
      : "border-black/15 bg-white hover:bg-[#f3f3f3] text-black";
  const layout = stack ? "flex flex-col gap-3" : "flex flex-col sm:flex-row gap-3";

  return (
    <div className={layout}>
      <a
        href="https://apps.apple.com/pl/app/flexwelder-passport/id6745142245"
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} ${styles}`}
        aria-label={dict.appStoreAria}
      >
        <svg viewBox="0 0 384 512" className="w-7 h-7" fill="currentColor" aria-hidden>
          <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/>
        </svg>
        <span className="flex flex-col items-start leading-tight">
          <span className="text-[11px] opacity-70">{dict.appStoreLabel}</span>
          <span className="text-base font-semibold">{dict.appStoreName}</span>
        </span>
      </a>

      <a
        href="https://play.google.com/store/apps/details?id=com.flexwelder.passport&hl=PL"
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} ${styles}`}
        aria-label={dict.googlePlayAria}
      >
        <svg viewBox="0 0 512 512" className="w-7 h-7" aria-hidden>
          <path fill="#4285F4" d="M325.3 234.3 104.6 13l280.8 161.2-60.1 60.1z"/>
          <path fill="#34A853" d="M104.6 499 325.3 277.7l60.1 60.1L104.6 499z"/>
          <path fill="#FBBC04" d="m480 256-94.6 81.8-60.1-60.1 154.7-21.7z"/>
          <path fill="#EA4335" d="m104.6 13 220.7 221.3-220.7 264.7z"/>
        </svg>
        <span className="flex flex-col items-start leading-tight">
          <span className="text-[11px] opacity-70">{dict.appStoreLabel}</span>
          <span className="text-base font-semibold">{dict.googlePlayName}</span>
        </span>
      </a>
    </div>
  );
}
