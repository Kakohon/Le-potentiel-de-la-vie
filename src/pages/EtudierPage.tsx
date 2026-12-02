import React from 'react';
import { ExternalLink, BookMarked } from 'lucide-react';
import { STUDY_RESOURCES, GLOSSARY } from '../data/content';

export const EtudierPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-10 sm:py-14 space-y-12">
      <header className="space-y-4">
        <span className="inline-block rounded-full bg-stone-200 px-3 py-1 text-xs font-medium text-stone-800">
          Parcours 3 · J’approfondis
        </span>
        <h1 className="font-serif-heading text-3xl sm:text-4xl font-bold text-stone-900">
          Étudier et vérifier les sources
        </h1>
        <p className="text-lg text-stone-600 leading-relaxed">
          Des textes, conférences, dossiers et un glossaire pour approfondir votre compréhension
          en distinguant clairement les sources officielles, les écrits de Nichiren et les commentaires éditoriaux.
        </p>
      </header>

      <section className="space-y-5">
        <h2 className="font-serif-heading text-2xl font-semibold text-stone-900">
          Textes et ressources de référence
        </h2>
        <div className="space-y-4">
          {STUDY_RESOURCES.map((res) => (
            <article
              key={res.id}
              className="rounded-2xl border border-stone-200 bg-white p-6 space-y-2.5"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
                <span className="rounded-full bg-emerald-100 text-emerald-900 px-2.5 py-0.5">
                  {res.sourceType}
                </span>
                <span className="text-stone-500">· {res.date}</span>
              </div>
              <h3 className="font-serif-heading text-xl font-semibold text-stone-900">
                {res.title}
              </h3>
              <p className="text-sm text-stone-500">
                <strong>Auteur :</strong> {res.author} · <strong>Référence :</strong> {res.reference}
              </p>
              <p className="text-stone-700 leading-relaxed">{res.summary}</p>
              {res.link && (
                <a
                  href={res.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-800 hover:underline pt-1"
                >
                  Consulter la source officielle
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </article>
          ))}
        </div>
      </section>

      <section id="glossaire" className="space-y-5 scroll-mt-24">
        <div className="flex items-center gap-2.5">
          <BookMarked className="h-6 w-6 text-emerald-700" aria-hidden="true" />
          <h2 className="font-serif-heading text-2xl font-semibold text-stone-900">
            Glossaire essentiel
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {GLOSSARY.map((item) => (
            <div
              key={item.term}
              className="rounded-xl border border-stone-200 bg-white p-5 space-y-1.5"
            >
              <h3 className="font-semibold text-stone-900">{item.term}</h3>
              <p className="text-sm text-stone-600 leading-relaxed">{item.definition}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
