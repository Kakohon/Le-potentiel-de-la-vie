import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { TESTIMONIES } from '../data/content';

export const TemoignagesPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-10 sm:py-14 space-y-10">
      <header className="space-y-4">
        <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-900">
          Expériences humaines
        </span>
        <h1 className="font-serif-heading text-3xl sm:text-4xl font-bold text-stone-900">
          Témoignages
        </h1>
        <p className="text-lg text-stone-600 leading-relaxed">
          Des récits authentiques, sobres et relus avec leurs auteurs, pour partager comment la pratique
          accompagne les épreuves et les victoires discrètes du quotidien.
        </p>
      </header>

      <div className="rounded-xl border border-stone-200 bg-stone-100/70 p-4 sm:p-5 flex items-start gap-3 text-sm text-stone-700">
        <ShieldCheck className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          <strong>Engagement éditorial :</strong> chaque témoignage est publié avec l’accord écrit de son auteur
          (avec possibilité d’anonymat). Ces récits reflètent des parcours personnels : la pratique ne garantit
          jamais de résultat automatique et ne remplace en aucun cas un suivi médical, psychologique, juridique ou financier.
        </p>
      </div>

      <div className="space-y-8">
        {TESTIMONIES.map((t) => (
          <article
            key={t.id}
            id={t.id}
            className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 space-y-5 scroll-mt-24"
          >
            <div className="border-b border-stone-100 pb-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium mb-2">
                <span className="rounded-full bg-amber-100 text-amber-900 px-2.5 py-0.5">
                  {t.theme}
                </span>
                <span className="text-stone-500">· {t.author}</span>
                <span className="text-stone-500">· {t.date}</span>
              </div>
              <h2 className="font-serif-heading text-2xl font-semibold text-stone-900">
                {t.title}
              </h2>
            </div>

            <div className="space-y-4 text-stone-700 leading-relaxed">
              <div>
                <h3 className="text-sm font-semibold text-stone-900 mb-1">
                  1. Quelle était la situation ?
                </h3>
                <p>{t.situation}</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-stone-900 mb-1">
                  2. Qu’ai-je compris ou transformé en moi ?
                </h3>
                <p>{t.understanding}</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-stone-900 mb-1">
                  3. Quelles actions ai-je entreprises ?
                </h3>
                <p>{t.actions}</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-stone-900 mb-1">
                  4. Qu’est-ce qui a changé dans ma manière de vivre ?
                </h3>
                <p>{t.change}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
