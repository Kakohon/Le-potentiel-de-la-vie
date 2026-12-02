import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircleHeart } from 'lucide-react';
import { DAILY_ARTICLES } from '../data/content';

export const VivrePage: React.FC = () => {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-10 sm:py-14 space-y-12">
      <header className="space-y-4">
        <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-900">
          Vie quotidienne
        </span>
        <h1 className="font-serif-heading text-3xl sm:text-4xl font-bold text-stone-900">
          Vivre au quotidien
        </h1>
        <p className="text-lg text-stone-600 leading-relaxed">
          Relier les principes bouddhiques aux défis concrets de la vie : courage, relations,
          travail, santé et paix intérieure.
        </p>
      </header>

      <div className="space-y-10">
        {DAILY_ARTICLES.map((article) => (
          <article
            key={article.id}
            id={article.id}
            className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 space-y-6 scroll-mt-24"
          >
            <div className="border-b border-stone-100 pb-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium mb-2">
                <span className="rounded-full bg-emerald-100 text-emerald-900 px-2.5 py-0.5">
                  {article.category}
                </span>
                <span className="text-stone-500">· {article.readTime}</span>
                <span className="text-stone-500">· {article.date}</span>
                <span className="text-stone-500">· Par {article.author}</span>
              </div>
              <h2 className="font-serif-heading text-2xl sm:text-3xl font-semibold text-stone-900">
                {article.title}
              </h2>
            </div>

            <div className="space-y-5 text-stone-700 leading-relaxed">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-emerald-800 mb-1">
                  1. Situation humaine
                </h3>
                <p>{article.situation}</p>
              </div>

              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-emerald-800 mb-1">
                  2. Principe bouddhique
                </h3>
                <p className="font-medium text-stone-800">{article.principle}</p>
              </div>

              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-emerald-800 mb-1">
                  3. Explication simple
                </h3>
                <p>{article.explanation}</p>
              </div>

              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-emerald-800 mb-1">
                  4. Expérience ou exemple
                </h3>
                <p>{article.example}</p>
              </div>

              <div className="rounded-xl bg-emerald-50/70 border border-emerald-200/70 p-4">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-emerald-900 mb-1">
                  5. Suggestion de pratique ou de réflexion
                </h3>
                <p className="text-stone-800">{article.practiceSuggestion}</p>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-stone-100">
                <p className="text-sm text-stone-600 italic">{article.dialogueInvitation}</p>
                <Link
                  to="/rencontrer#contact"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-800 hover:underline shrink-0"
                >
                  <MessageCircleHeart className="h-4 w-4" aria-hidden="true" />
                  Dialoguer
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
