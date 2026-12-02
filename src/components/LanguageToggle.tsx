import { Languages } from 'lucide-react';
import type { Language } from '../types/letcheck';

interface LanguageToggleProps {
  label: string;
  language: Language;
  onChange: (lang: Language) => void;
}

export function LanguageToggle({
  label,
  language,
  onChange,
}: LanguageToggleProps) {
  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex items-center gap-1 p-1 rounded-xl bg-white/10 border border-white/10"
    >
      <span className="px-2 text-slate-300 inline-flex items-center">
        <Languages className="w-4 h-4" aria-hidden="true" />
      </span>
      <button
        type="button"
        onClick={() => onChange('en')}
        aria-pressed={language === 'en'}
        aria-label="English"
        title="English"
        className={`px-3 py-1.5 min-h-[34px] rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
          language === 'en'
            ? 'bg-white text-slate-950'
            : 'text-slate-200 hover:text-white'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => onChange('om')}
        aria-pressed={language === 'om'}
        aria-label="Afaan Oromoo"
        title="Afaan Oromoo"
        className={`px-3 py-1.5 min-h-[34px] rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
          language === 'om'
            ? 'bg-white text-slate-950'
            : 'text-slate-200 hover:text-white'
        }`}
      >
        Or
      </button>
    </div>
  );
}
