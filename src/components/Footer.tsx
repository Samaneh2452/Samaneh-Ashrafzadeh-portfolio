import { PROFILE_INFO } from '../data/portfolio';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-200 bg-zinc-50 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <div className="text-sm font-bold text-zinc-950">
            {PROFILE_INFO.brandName}
          </div>
          <p className="mt-1 text-xs text-zinc-500">
            طراح سایت وردپرس (WordPress & WooCommerce) · متخصص سئو و تولید محتوا
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-zinc-600">
          <a href="#about" className="hover:text-zinc-950">
            درباره من
          </a>
          <a href="#skills" className="hover:text-zinc-950">
            مهارت‌ها
          </a>
          <a href="#portfolio" className="hover:text-zinc-950">
            نمونه‌کارها
          </a>
          <a href="#contact" className="hover:text-zinc-950">
            تماس
          </a>
          <span className="font-mono text-zinc-400 tabular-nums">
            © {currentYear}
          </span>
        </div>
      </div>
    </footer>
  );
}
