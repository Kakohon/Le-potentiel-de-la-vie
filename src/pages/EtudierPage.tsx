import React, { useState } from 'react';
import { ExternalLink, BookMarked, Layers, HelpCircle, CheckCircle2 } from 'lucide-react';
import { STUDY_RESOURCES, GLOSSARY } from '../data/content';

const DEEP_CONCEPTS = [
  {
    title: 'Les Dix Mondes (Jikkai)',
    summary:
      'Les dix états de vie que chaque être humain peut expérimenter à tout moment : de la souffrance (enfer, avidité, animalité, colère) jusqu’à la sérénité, l’apprentissage, la compassion et l’état de bouddha.',
  },
  {
    title: 'Les Dix Tels (Junyoze)',
    summary:
      'Dix aspects qui décrivent comment chaque phénomène se manifeste (apparence, nature, entité, pouvoir, influence, cause interne, relation, effet latent, effet manifeste et leur cohérence du début à la fin).',
  },
  {
    title: 'Ichinen Sanzen (Trois mille mondes en un instant de vie)',
    summary:
      'Principe formulé par Zhiyi à partir du Sûtra du Lotus : un seul instant de notre conscience contient toutes les potentialités de la vie et influence notre environnement.',
  },
  {
    title: 'Les Neuf Consciences',
    summary:
      'Analyse bouddhique de la conscience humaine : des cinq sens jusqu’à la neuvième conscience (amala), source pure et fondamentale de la vie, révélée par la pratique de Nam-myoho-renge-kyo.',
  },
  {
    title: 'Les présidents de la SGI',
    summary:
      'Tsunesaburo Makiguchi (fondateur, éducateur), Josei Toda (reconstructeur après-guerre) et Daisaku Ikeda (développement mondial de la SGI, dialogue pour la paix, la culture et l’éducation).',
  },
];

const QUIZ_QUESTIONS = [
  {
    q: 'Que symbolise la fleur de lotus (Renge) dans Nam-myoho-renge-kyo ?',
    options: [
      'La simultanéité de la cause et de l’effet et la pureté qui éclot dans les difficultés',
      'Une obligation de méditer en silence toute la journée',
      'Une promesse de richesse matérielle immédiate',
    ],
    correct: 0,
  },
  {
    q: 'Dans le bouddhisme de Nichiren, où se trouve l’état de bouddha ?',
    options: [
      'Uniquement dans un lieu sacré lointain',
      'À l’état potentiel en chaque être humain',
      'Réservé aux moines érudits',
    ],
    correct: 1,
  },
];

export const EtudierPage: React.FC = () => {
  const [answers, setAnswers] = useState<Record<number, number>>({});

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
          Des textes, conférences, concepts profonds et un glossaire pour approfondir votre compréhension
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

      {/* Concepts profonds */}
      <section id="concepts" className="space-y-5 scroll-mt-24">
        <div className="flex items-center gap-2.5">
          <Layers className="h-6 w-6 text-emerald-700" aria-hidden="true" />
          <h2 className="font-serif-heading text-2xl font-semibold text-stone-900">
            Concepts profonds à explorer
          </h2>
        </div>
        <div className="space-y-3">
          {DEEP_CONCEPTS.map((c) => (
            <div
              key={c.title}
              className="rounded-xl border border-stone-200 bg-white p-5 space-y-1.5"
            >
              <h3 className="font-serif-heading text-lg font-semibold text-stone-900">{c.title}</h3>
              <p className="text-sm sm:text-base text-stone-600 leading-relaxed">{c.summary}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Quiz rapide */}
      <section className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-2.5">
          <HelpCircle className="h-6 w-6 text-emerald-700" aria-hidden="true" />
          <h2 className="font-serif-heading text-2xl font-semibold text-stone-900">
            Vérifier sa compréhension (Quiz rapide)
          </h2>
        </div>
        <div className="space-y-6">
          {QUIZ_QUESTIONS.map((item, qIdx) => {
            const selected = answers[qIdx];
            return (
              <div key={qIdx} className="space-y-2.5">
                <p className="font-medium text-stone-900">{item.q}</p>
                <div className="space-y-2">
                  {item.options.map((opt, oIdx) => {
                    const isSelected = selected === oIdx;
                    const isCorrect = oIdx === item.correct;
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        onClick={() => setAnswers({ ...answers, [qIdx]: oIdx })}
                        className={`w-full text-left rounded-xl border px-4 py-2.5 text-sm transition-colors flex items-center justify-between gap-2 ${
                          isSelected
                            ? isCorrect
                              ? 'border-emerald-600 bg-emerald-100 text-emerald-950 font-medium'
                              : 'border-rose-300 bg-rose-50 text-rose-900'
                            : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50'
                        }`}
                      >
                        <span>{opt}</span>
                        {isSelected && isCorrect && (
                          <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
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
