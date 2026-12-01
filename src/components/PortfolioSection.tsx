import { useState } from 'react';
import { ArrowUpLeft, ExternalLink, Layers } from 'lucide-react';
import {
  FEATURED_PROJECTS,
  PortfolioProject,
  ProjectCategory,
  SECONDARY_PROJECTS,
} from '../data/portfolio';

interface PortfolioSectionProps {
  onSelectProject: (project: PortfolioProject) => void;
}

const FILTER_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'همه نمونه‌کارها' },
  { id: 'ecommerce', label: 'فروشگاهی (WooCommerce)' },
  { id: 'corporate', label: 'شرکتی و بازرگانی' },
  { id: 'service', label: 'خدماتی و سئو محلی' },
];

export function PortfolioSection({ onSelectProject }: PortfolioSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProjects =
    activeFilter === 'all'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((project) => project.category === activeFilter);

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="portfolio" className="border-t border-zinc-200 bg-zinc-50 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Interactive Segmented Filter */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-600">
              نمونه‌کارهای فعال و قابل بررسی
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
              پروژه‌های طراحی شده و در حال فعالیت
            </h2>
            <p className="mt-3 text-base leading-7 text-zinc-600">
              برای بررسی جزئیات اجرایی هر پروژه روی کارت آن کلیک کنید یا مستقیماً وبسایت آنلاین را مشاهده نمایید.
            </p>
          </div>

          {/* Functional Segmented Filter Buttons */}
          <div
            role="tablist"
            aria-label="فیلتر دسته‌بندی نمونه‌کارها"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-zinc-200 bg-white p-1.5"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                    isActive
                      ? 'bg-zinc-950 text-white'
                      : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Portfolio Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {filteredProjects.map((project, index) => {
            const isHeroFeature = activeFilter === 'all' && index === 0;
            const imgFailed = failedImages[project.id];

            return (
              <article
                key={project.id}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-colors duration-150 hover:border-zinc-300 ${
                  isHeroFeature ? 'md:col-span-2 lg:grid lg:grid-cols-12' : ''
                }`}
              >
                {/* Media Container */}
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`مشاهده جزئیات پروژه ${project.title}`}
                  className={`relative block w-full overflow-hidden bg-zinc-100 text-right focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-blue-600 ${
                    isHeroFeature
                      ? 'aspect-[4/3] lg:col-span-6 lg:aspect-auto lg:h-full'
                      : 'aspect-[4/3]'
                  }`}
                >
                  {project.imageSrc && !imgFailed ? (
                    <img
                      src={project.imageSrc}
                      alt={project.imageAlt || project.title}
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError(project.id)}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-100 to-zinc-200/70 p-6 text-center">
                      <Layers className="h-8 w-8 text-zinc-400" aria-hidden="true" />
                      <span className="mt-3 font-mono text-xs text-zinc-600">
                        {project.domain}
                      </span>
                    </div>
                  )}
                </button>

                {/* Content Body */}
                <div
                  className={`flex flex-1 flex-col justify-between p-6 sm:p-8 ${
                    isHeroFeature ? 'lg:col-span-6' : ''
                  }`}
                >
                  <div>
                    {/* Unboxed Metadata Line (Zero-Pill Discipline) */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                      <span className="font-medium text-blue-600">
                        {project.categoryLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span dir="ltr" className="font-mono text-zinc-700">
                        {project.domain}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span dir="ltr" className="font-mono">
                        {project.stack}
                      </span>
                    </div>

                    <h3 className="mt-3 text-xl font-bold text-zinc-950">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="text-right transition-colors hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                      >
                        {project.title}
                      </button>
                    </h3>

                    <p className="mt-2 text-xs font-medium text-zinc-500">
                      حوزه فعالیت: {project.industry}
                    </p>

                    <p className="mt-4 text-sm leading-7 text-zinc-600">
                      {project.summary}
                    </p>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-100 pt-5">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-zinc-950 transition-colors hover:text-blue-600 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                    >
                      <span>بررسی جزئیات پروژه</span>
                      <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-zinc-200 px-3.5 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                    >
                      <span dir="ltr" className="font-mono">
                        {project.domain}
                      </span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Secondary Projects: Clean Architectural Typographic Cards (Slots 6-7) */}
        <div className="mt-14 border-t border-zinc-200 pt-12">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="text-lg font-bold text-zinc-950">
              سایر پروژه‌های طراحی و اجرا شده
            </h3>
            <p className="text-sm text-zinc-500">
              پروژه‌های تکمیل‌شده و فعال در بستر وردپرس
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {SECONDARY_PROJECTS.map((project, idx) => (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 transition-colors duration-150 hover:border-zinc-300 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-xs text-zinc-500">
                      <span className="font-mono tabular-nums text-zinc-400">
                        0{idx + 6}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span dir="ltr" className="font-mono text-blue-600">
                        {project.domain}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span dir="ltr" className="font-mono">
                        {project.stack}
                      </span>
                    </div>

                    {/* Subtle Architectural SVG Motif */}
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 28 28"
                      fill="none"
                      aria-hidden="true"
                      className="shrink-0 text-zinc-300"
                    >
                      <rect
                        x="1.5"
                        y="1.5"
                        width="25"
                        height="25"
                        rx="5"
                        stroke="currentColor"
                        strokeWidth="1.25"
                      />
                      <path
                        d="M8 14H20M14 8V20"
                        stroke="currentColor"
                        strokeWidth="1.25"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>

                  <h4 className="mt-4 text-lg font-bold text-zinc-950">
                    {project.title}
                  </h4>
                  <p className="mt-1 text-xs font-medium text-zinc-500">
                    {project.industry}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-zinc-600">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-4 border-t border-zinc-100 pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-zinc-950 transition-colors hover:text-blue-600 whitespace-nowrap shrink-0"
                  >
                    <span>جزئیات پروژه</span>
                    <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-zinc-600 transition-colors hover:text-zinc-950 whitespace-nowrap shrink-0"
                  >
                    <span>بازدید از سایت</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
