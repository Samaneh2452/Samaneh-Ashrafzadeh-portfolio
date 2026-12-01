import { useState } from 'react';
import { ArrowDownLeft, Globe } from 'lucide-react';
import { PROFILE_INFO, SUMMARY_METRICS } from '../data/portfolio';

export function Hero() {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="about" className="mx-auto max-w-6xl px-4 pt-10 pb-14 sm:px-6 lg:px-8 lg:pt-16 lg:pb-20">
      {/* Split-screen Hero */}
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Right Column (RTL first): Typographic Hierarchy */}
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <p className="text-sm font-medium text-blue-600">
              {PROFILE_INFO.roleTitle}
            </p>

            <h1 className="mt-4 text-3xl font-bold leading-snug tracking-tight text-zinc-950 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.25]">
              {PROFILE_INFO.heroHeadline}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-600">
              {PROFILE_INFO.aboutLead}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 pt-4">
            <a
              href="#portfolio"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-zinc-950 px-6 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-zinc-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <span>مشاهده نمونه‌کارها</span>
              <ArrowDownLeft className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#skills"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-zinc-300 bg-white px-5 py-3 text-sm font-medium text-zinc-900 transition-colors duration-150 hover:bg-zinc-100 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              مهارت‌های کلیدی
            </a>
          </div>
        </div>

        {/* Left Column (RTL second): Matching-height Visual Container */}
        <div className="lg:col-span-5">
          <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 lg:min-h-[420px]">
            {!imageError ? (
              <img
                src={PROFILE_INFO.heroImage}
                alt={PROFILE_INFO.heroImageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-100 via-zinc-50 to-blue-50 p-8 text-center">
                <Globe className="h-10 w-10 text-zinc-400" aria-hidden="true" />
                <p className="mt-4 text-sm font-medium text-zinc-700">
                  طراحی وبسایت وردپرس و سئو تخصصی
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Full-width 4-Column Summary Strip below split */}
      <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-200 sm:grid-cols-2 lg:grid-cols-4">
        {SUMMARY_METRICS.map((metric) => (
          <div key={metric.label} className="bg-white p-6">
            <div className="text-2xl font-bold tracking-tight text-zinc-950 tabular-nums">
              {metric.value}
            </div>
            <div className="mt-1.5 text-sm font-semibold text-zinc-900">
              {metric.label}
            </div>
            <p className="mt-1 text-xs leading-6 text-zinc-500">
              {metric.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
