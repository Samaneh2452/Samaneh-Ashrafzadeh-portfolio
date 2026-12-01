import { useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PortfolioSection } from './components/PortfolioSection';
import { ProjectModal } from './components/ProjectModal';
import { SkillsSection } from './components/SkillsSection';
import { PortfolioProject } from './data/portfolio';

const MARQUEE_ITEMS = [
  'طراحی سایت وردپرس',
  'فروشگاه اینترنتی ووکامرس',
  'پیاده‌سازی با المنتور',
  'سئو داخلی و تکنیکال',
  'سئو محلی (Local SEO)',
  'تولید محتوای سئو شده',
  'بهینه‌سازی سرعت بارگذاری',
];

export default function App() {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(
    null
  );

  return (
    <div id="top" className="min-h-screen bg-zinc-50 text-zinc-950">
      <Header />

      <main>
        <Hero />

        {/* Subtle Architectural Marquee Divider */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-y border-zinc-200 bg-white py-3.5"
        >
          <div className="animate-marquee-rtl flex items-center gap-8 text-xs font-medium text-zinc-500 whitespace-nowrap">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span key={`${item}-${idx}`} className="inline-flex items-center gap-8">
                <span>{item}</span>
                <span className="text-zinc-300">·</span>
              </span>
            ))}
          </div>
        </div>

        <SkillsSection />

        <PortfolioSection onSelectProject={setSelectedProject} />

        <ContactSection />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
