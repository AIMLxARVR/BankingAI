
import React, { useEffect, useState } from 'react';

const sections = [
  { id: 'overview', label: 'Executive Overview' },
  { id: 'financial-impact', label: 'Financial Impact' },
  { id: 'legislation', label: 'AI Legislation Support' },
  { id: 'solutions-services', label: 'Solutions & Services' },
  { id: 'operational-ai', label: 'Operational AI Flow' },
  { id: 'payments', label: 'Payments & Trade' },
  { id: 'cyber-security', label: 'Deep Tech & Security' },
  { id: 'roadmap', label: '3-Year Roadmap' },
  { id: 'glossary', label: 'Glossary' }
];

export const Navigation: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('overview');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="hidden lg:block sticky top-8 w-64 pr-8 border-r border-slate-200 h-fit max-h-[calc(100vh-4rem)] overflow-y-auto">
      <div className="space-y-1">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Board Navigation</p>
        {sections.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            onClick={() => setActiveSection(section.id)}
            className={`block py-2 px-3 text-sm transition-all rounded-lg border-l-2 ${
              activeSection === section.id
                ? 'text-blue-700 border-blue-700 bg-blue-50 font-bold'
                : 'text-slate-600 border-transparent hover:text-blue-600 hover:bg-slate-50'
            }`}
          >
            {section.label}
          </a>
        ))}
      </div>
    </nav>
  );
};
