import { useEffect, useState } from 'react';
import { Check, ExternalLink, Layers, X } from 'lucide-react';
import { PortfolioProject } from '../data/portfolio';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/75 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-zinc-200 bg-white/95 px-6 py-4 backdrop-blur-xs">
          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <span className="font-medium text-blue-600">
              {project.categoryLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span dir="ltr" className="font-mono text-zinc-800">
              {project.domain}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="بستن پنجره"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Media Visual */}
        {project.imageSrc && !imageError ? (
          <div className="aspect-[16/9] w-full overflow-hidden border-b border-zinc-200 bg-zinc-100">
            <img
              src={project.imageSrc}
              alt={project.imageAlt || project.title}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover"
            />
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center border-b border-zinc-200 bg-zinc-50 px-6 py-12 text-center">
            <Layers className="h-9 w-9 text-zinc-400" aria-hidden="true" />
            <p dir="ltr" className="mt-3 font-mono text-sm font-medium text-zinc-700">
              {project.domain}
            </p>
          </div>
        )}

        {/* Modal Body */}
        <div className="p-6 sm:p-8">
          <h3
            id="modal-project-title"
            className="text-2xl font-bold text-zinc-950"
          >
            {project.title}
          </h3>
          <p className="mt-2 text-sm font-medium text-zinc-500">
            حوزه فعالیت: {project.industry}
          </p>

          <p className="mt-5 text-base leading-8 text-zinc-700">
            {project.summary}
          </p>

          <div className="mt-8 border-t border-zinc-200 pt-6">
            <h4 className="text-sm font-bold text-zinc-950">
              اقدامات و دستاوردهای کلیدی پروژه
            </h4>
            <ul className="mt-4 space-y-3">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-7 text-zinc-700"
                >
                  <Check
                    className="mt-1.5 h-4 w-4 shrink-0 text-blue-600"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200 pt-6">
            <div className="text-xs text-zinc-500">
              فناوری و ابزارها:{' '}
              <span dir="ltr" className="font-mono font-medium text-zinc-800">
                {project.stack}
              </span>
            </div>

            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <span>مشاهده وبسایت آنلاین</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
