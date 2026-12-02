import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import {
  DAILY_ARTICLES,
  TESTIMONIES,
  STUDY_RESOURCES,
  GLOSSARY,
  FAQ_ITEMS,
} from '../data/content';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface SearchResult {
  title: string;
  category: string;
  excerpt: string;
  to: string;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const results = useMemo<SearchResult[]>(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];

    const items: SearchResult[] = [];

    DAILY_ARTICLES.forEach((a) => {
      if (
        a.title.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q) ||
        a.principle.toLowerCase().includes(q)
      ) {
        items.push({
          title: a.title,
          category: 'Vivre au quotidien',
          excerpt: a.summary,
          to: `/vivre#${a.id}`,
        });
      }
    });

    TESTIMONIES.forEach((t) => {
      if (
        t.title.toLowerCase().includes(q) ||
        t.situation.toLowerCase().includes(q) ||
        t.theme.toLowerCase().includes(q)
      ) {
        items.push({
          title: t.title,
          category: 'Témoignages',
          excerpt: t.situation.slice(0, 120) + '…',
          to: `/temoignages#${t.id}`,
        });
      }
    });

    STUDY_RESOURCES.forEach((s) => {
      if (
        s.title.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q) ||
        s.author.toLowerCase().includes(q)
      ) {
        items.push({
          title: s.title,
          category: `Étudier · ${s.sourceType}`,
          excerpt: s.summary,
          to: '/etudier',
        });
      }
    });

    GLOSSARY.forEach((g) => {
      if (
        g.term.toLowerCase().includes(q) ||
        g.definition.toLowerCase().includes(q)
      ) {
        items.push({
          title: g.term,
          category: 'Glossaire',
          excerpt: g.definition,
          to: '/etudier#glossaire',
        });
      }
    });

    FAQ_ITEMS.forEach((f) => {
      if (
        f.question.toLowerCase().includes(q) ||
        f.answer.toLowerCase().includes(q)
      ) {
        items.push({
          title: f.question,
          category: 'Questions fréquentes',
          excerpt: f.answer.slice(0, 120) + '…',
          to: '/pratiquer#faq',
        });
      }
    });

    return items.slice(0, 8);
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-stone-900/50 backdrop-blur-xs p-4 pt-16 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Recherche interne"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-white shadow-xl border border-stone-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-stone-200 px-4 py-3">
          <Search className="h-5 w-5 text-emerald-700 shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher un principe, un témoignage, une question…"
            className="w-full bg-transparent text-stone-800 placeholder-stone-400 focus:outline-none text-base"
            aria-label="Champ de recherche"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-stone-500 hover:bg-stone-100 hover:text-stone-800"
            aria-label="Fermer la recherche"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-4">
          {query.trim().length < 2 ? (
            <p className="text-sm text-stone-500 text-center py-6">
              Tapez au moins 2 caractères pour rechercher (ex. : daimoku, courage, santé, Nichiren…).
            </p>
          ) : results.length === 0 ? (
            <p className="text-sm text-stone-500 text-center py-6">
              Aucun résultat trouvé pour « {query} ». Vous pouvez aussi{' '}
              <Link
                to="/rencontrer#contact"
                onClick={onClose}
                className="text-emerald-700 underline hover:text-emerald-800"
              >
                poser votre question directement
              </Link>
              .
            </p>
          ) : (
            <ul className="divide-y divide-stone-100">
              {results.map((item, idx) => (
                <li key={idx}>
                  <Link
                    to={item.to}
                    onClick={onClose}
                    className="flex items-start justify-between gap-4 rounded-xl p-3 hover:bg-emerald-50/60 transition-colors"
                  >
                    <div>
                      <span className="inline-block text-xs font-medium text-emerald-800 bg-emerald-100/80 px-2 py-0.5 rounded-full mb-1">
                        {item.category}
                      </span>
                      <h3 className="font-medium text-stone-900">{item.title}</h3>
                      <p className="text-sm text-stone-600 line-clamp-2 mt-0.5">
                        {item.excerpt}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-stone-400 shrink-0 mt-2" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};
