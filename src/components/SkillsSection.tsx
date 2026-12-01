import { Check } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolio';

export function SkillsSection() {
  return (
    <section id="skills" className="border-t border-zinc-200 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-blue-600">تخصص‌ها و توانمندی‌ها</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
            مهارت‌های کلیدی در طراحی، سئو و محتوا
          </h2>
          <p className="mt-3 text-base leading-7 text-zinc-600">
            ترکیب مهندسی پیاده‌سازی در وردپرس و ووکامرس با استراتژی سئو و تولید محتوا برای ساخت وبسایت‌هایی که علاوه بر ظاهر مدرن، در نتایج گوگل دیده شوند.
          </p>
        </div>

        {/* Clean Editorial List with Hairline Dividers */}
        <div className="mt-12 divide-y divide-zinc-200 border-y border-zinc-200">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.number}
              className="grid grid-cols-1 gap-6 py-10 lg:grid-cols-12 lg:gap-10"
            >
              {/* Index & Title */}
              <div className="lg:col-span-5">
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-sm font-medium text-blue-600 tabular-nums">
                    {group.number}.
                  </span>
                  <div>
                    <h3 className="text-xl font-bold text-zinc-950">
                      {group.title}
                    </h3>
                    <p
                      dir="ltr"
                      className="mt-1 text-right font-mono text-xs text-zinc-500"
                    >
                      {group.subtitle}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-7 text-zinc-600">
                  {group.description}
                </p>
              </div>

              {/* Concrete Deliverables List */}
              <div className="lg:col-span-7">
                <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-7 text-zinc-800"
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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
