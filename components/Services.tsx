import React from 'react';
import { useLanguage } from '../LanguageContext';
import { Brain, GraduationCap, CheckCircle2, Mail, Send, Youtube, Linkedin, ArrowRight } from 'lucide-react';

const icons = {
  Brain,
  GraduationCap,
  Scroll: Brain
};

export const Services: React.FC = () => {
  const { content, language } = useLanguage();

  const email = content.personal?.email;
  const socials = content.about?.socials || [];

  const telegram = socials.find((s) => s.label.toLowerCase().includes('telegram'))?.href;
  const youtube = socials.find((s) => s.label.toLowerCase().includes('youtube'))?.href;
  const linkedin = socials.find((s) => s.label.toLowerCase().includes('linkedin'))?.href;

  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-academic-900 mb-4">
            {content.ui.headers.services} 
          </h2>
          <div className="w-16 h-1 bg-academic-800 mx-auto opacity-20"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {content.services.map((service) => {
            const Icon = icons[service.iconName as keyof typeof icons] || Brain;
            
            return (
              <div key={service.id} className="group border border-academic-200 p-8 hover:border-academic-400 transition-colors bg-academic-50/50">
                <div className="mb-6 inline-flex items-center justify-center w-12 h-12 bg-academic-100 rounded-sm text-academic-800 group-hover:bg-academic-800 group-hover:text-white transition-colors">
                  <Icon size={24} strokeWidth={1.5} />
                </div>
                
                <h3 className="text-2xl font-serif font-bold text-academic-900 mb-2">
                  {service.title}
                </h3>
                
                <p className="text-sm font-medium text-academic-500 mb-6 uppercase tracking-wide">
                   {service.targetAudience}
                </p>
                
                <p className="text-academic-600 mb-8 leading-relaxed">
                  {service.description}
                </p>
                
                {/* ВОТ ЗДЕСЬ БЫЛА ОШИБКА, ТЕПЕРЬ ИСПРАВЛЕНО: */}
                <ul className="space-y-3 mb-8">
                  {service.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-academic-700">
                      <CheckCircle2 size={18} className="mt-1 text-academic-400 shrink-0" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>

                {service.id === 'school' && (
                  <div className="mb-6">
                    <a
                      href={language === 'en' ? '/mentorship_en.html' : '/mentorship.html'}
                      className="inline-flex items-center gap-2 text-sm font-medium text-academic-900 underline underline-offset-4 decoration-academic-400 hover:decoration-academic-900 transition-colors"
                    >
                      <span>{language === 'en' ? 'Learn more about mentorship' : 'Подробнее о наставничестве'}</span>
                      <ArrowRight size={16} />
                    </a>
                  </div>
                )}
                
                <div className="flex flex-col gap-3">
                  <span className="text-xs font-semibold uppercase tracking-wide text-academic-500">
                    {service.cta}
                  </span>
                  <div className="flex flex-wrap items-center gap-4">
                    {email && (
                      <a
                        href={`mailto:${email}`}
                        className="flex items-center gap-2 text-sm text-academic-700 hover:text-academic-900 transition-colors"
                      >
                        <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-academic-900 text-white">
                          <Mail size={16} />
                        </span>
                        <span className="underline underline-offset-2 decoration-academic-400">
                          Email
                        </span>
                      </a>
                    )}
                    {telegram && (
                      <a
                        href={telegram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-academic-700 hover:text-academic-900 transition-colors"
                      >
                        <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#229ED9] text-white">
                          <Send size={16} />
                        </span>
                        <span className="underline underline-offset-2 decoration-academic-400">
                          Telegram
                        </span>
                      </a>
                    )}
                    {youtube && (
                      <a
                        href={youtube}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-academic-700 hover:text-academic-900 transition-colors"
                      >
                        <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#FF0000] text-white">
                          <Youtube size={16} />
                        </span>
                        <span className="underline underline-offset-2 decoration-academic-400">
                          YouTube
                        </span>
                      </a>
                    )}
                    {linkedin && (
                      <a
                        href={linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-academic-700 hover:text-academic-900 transition-colors"
                      >
                        <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#0A66C2] text-white">
                          <Linkedin size={16} />
                        </span>
                        <span className="underline underline-offset-2 decoration-academic-400">
                          LinkedIn
                        </span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
