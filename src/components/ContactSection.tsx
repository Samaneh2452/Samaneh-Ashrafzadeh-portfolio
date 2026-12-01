import { FormEvent, useState } from 'react';
import { Check, Copy, Mail, Send } from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolio';

const SERVICE_TYPES = [
  'طراحی سایت شرکتی / سازمانی (WordPress)',
  'راه‌اندازی فروشگاه اینترنتی (WooCommerce)',
  'سئو داخلی، تکنیکال و محلی (Local SEO)',
  'تدوین استراتژی و تولید محتوای سئو شده',
];

export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [name, setName] = useState('');
  const [selectedService, setSelectedService] = useState(SERVICE_TYPES[0]);
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      // Clipboard fallback not needed if blocked, mailto remains available
    }
  };

  const buildBriefText = () => {
    const sender = name.trim() || 'کارفرما / متقاضی همکاری';
    const details = message.trim() || 'لطفاً زمان‌بندی و هزینه تقریبی را ارسال بفرمایید.';
    return `سلام\nنام: ${sender}\nموضوع درخواست: ${selectedService}\nتوضیحات پروژه:\n${details}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`درخواست همکاری: ${selectedService}`);
    const body = encodeURIComponent(buildBriefText());
    window.location.href = `mailto:${PROFILE_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildBriefText());
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2500);
    } catch {
      // No-op if clipboard unavailable
    }
  };

  return (
    <section id="contact" className="border-t border-zinc-200 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Contact Information Column */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-blue-600">ارتباط و سفارش پروژه</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
              آماده همکاری در پروژه بعدی شما
            </h2>
            <p className="mt-4 text-base leading-8 text-zinc-600">
              اگر قصد راه‌اندازی وبسایت وردپرسی، فروشگاه اینترنتی ووکامرس یا بهبود رتبه سایت خود در گوگل را دارید، می‌توانید از طریق ایمیل یا فرم روبرو جزئیات پروژه را ارسال کنید.
            </p>

            <div className="mt-8 border-t border-zinc-200 pt-6">
              <div className="text-xs font-medium text-zinc-500">آدرس ایمیل مستقیم</div>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE_INFO.email}`}
                  dir="ltr"
                  className="inline-flex items-center gap-2 font-mono text-sm font-medium text-zinc-950 transition-colors hover:text-blue-600"
                >
                  <Mail className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                  <span>{PROFILE_INFO.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                      <span>کپی شد</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>کپی ایمیل</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Inquiry Builder */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-zinc-900"
                  >
                    نام و نام خانوادگی
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="مثلاً: علی محمدی"
                    className="mt-2 block w-full rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="block text-sm font-medium text-zinc-900"
                  >
                    نوع خدمت مورد نیاز
                  </label>
                  <select
                    id="contact-service"
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="mt-2 block w-full rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm text-zinc-950 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                  >
                    {SERVICE_TYPES.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-6">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-zinc-900"
                >
                  توضیحات مختصر پروژه یا آدرس سایت فعلی
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="درباره موضوع کسب‌وکار، امکانات مورد نیاز یا اهداف سئو بنویسید..."
                  className="mt-2 block w-full rounded-lg border border-zinc-300 bg-white px-4 py-3 text-sm leading-7 text-zinc-950 placeholder:text-zinc-400 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>ارسال درخواست با ایمیل</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-100 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  {copiedBrief ? (
                    <>
                      <Check className="h-4 w-4 text-blue-600" aria-hidden="true" />
                      <span>متن پیام کپی شد</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>کپی متن درخواست</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
