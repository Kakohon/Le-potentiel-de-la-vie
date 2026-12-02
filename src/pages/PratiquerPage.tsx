import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp, ExternalLink, ArrowRight } from 'lucide-react';
import { FAQ_ITEMS } from '../data/content';

export const PratiquerPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-10 sm:py-14 space-y-12">
      <header className="space-y-4">
        <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-900">
          Parcours 2 · Commencer ici
        </span>
        <h1 className="font-serif-heading text-3xl sm:text-4xl font-bold text-stone-900">
          Commencer la pratique concrètement
        </h1>
        <p className="text-lg text-stone-600 leading-relaxed">
          Un guide simple et bienveillant pour faire vos premiers pas, à votre rythme et sans pression.
        </p>
      </header>

      <div className="space-y-6">
        <section className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 space-y-3">
          <h2 className="font-serif-heading text-2xl font-semibold text-stone-900">
            1. Les premiers pas : la simplicité avant tout
          </h2>
          <p className="text-stone-700 leading-relaxed">
            Vous n’avez besoin d’aucun objet particulier ni de connaissances préalables pour essayer.
            Asseyez-vous confortablement dans un endroit calme, le dos droit, les yeux ouverts, et prenez un moment
            pour respirer posément.
          </p>
        </section>

        <section className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 space-y-3">
          <h2 className="font-serif-heading text-2xl font-semibold text-stone-900">
            2. Le daimoku (Nam-myoho-renge-kyo)
          </h2>
          <p className="text-stone-700 leading-relaxed">
            Le <strong>daimoku</strong> consiste à réciter <em>Nam-myoho-renge-kyo</em> à voix haute, sur un rythme naturel
            et régulier (comme le galop d’un cheval ou une respiration posée, ni trop lent ni précipité).
            Vous pouvez commencer par 3 à 5 minutes le matin ou le soir, en pensant simplement à ce que vous souhaitez
            clarifier ou transformer dans votre journée.
          </p>
        </section>

        <section className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 space-y-3">
          <h2 className="font-serif-heading text-2xl font-semibold text-stone-900">
            3. Le gongyo
          </h2>
          <p className="text-stone-700 leading-relaxed">
            En plus du daimoku, la pratique quotidienne traditionnelle comprend le <strong>gongyo</strong> : la récitation
            de deux courts extraits du <em>Sûtra du Lotus</em> (les chapitres <em>Hoben</em> et <em>Juryo</em>).
            Pour les textes liturgiques exacts, leur prononciation et leur accompagnement, nous vous invitons à consulter
            les supports officiels de la SGI de votre pays.
          </p>
          <a
            href="https://www.sokaglobal.org"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-800 hover:underline"
          >
            Consulter les ressources officielles SGI
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </section>

        <section className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 space-y-3">
          <h2 className="font-serif-heading text-2xl font-semibold text-stone-900">
            4. L’espace de pratique et les réunions
          </h2>
          <p className="text-stone-700 leading-relaxed">
            Chez soi, un endroit propre et calme suffit. Il est aussi très aidant de participer de temps en temps
            à une <strong>réunion de discussion</strong> locale ou en ligne : on y échange librement autour d’expériences
            humaines, sans jugement ni obligation d’adhésion.
          </p>
        </section>

        <section className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 space-y-3">
          <h2 className="font-serif-heading text-2xl font-semibold text-stone-900">
            5. Doutes et régularité : avancer sans culpabilité
          </h2>
          <p className="text-stone-700 leading-relaxed">
            Il est tout à fait normal d’avoir des doutes, de manquer de temps certains jours ou de ne pas savoir
            quoi ressentir au début. La régularité se construit avec douceur. Si vous sautez un jour, reprenez simplement
            le lendemain, sans vous reprocher quoi que ce soit.
          </p>
        </section>
      </div>

      {/* FAQ Section */}
      <section id="faq" className="space-y-6 pt-4">
        <h2 className="font-serif-heading text-2xl sm:text-3xl font-semibold text-stone-900">
          Questions fréquentes
        </h2>
        <div className="space-y-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openFaq === item.id;
            return (
              <div
                key={item.id}
                className="rounded-xl border border-stone-200 bg-white overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : item.id)}
                  className="w-full flex items-center justify-between gap-4 p-5 text-left font-medium text-stone-900 hover:bg-stone-50 transition-colors"
                  aria-expanded={isOpen}
                >
                  <span>{item.question}</span>
                  {isOpen ? (
                    <ChevronUp className="h-5 w-5 text-emerald-700 shrink-0" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-stone-400 shrink-0" aria-hidden="true" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-stone-600 leading-relaxed border-t border-stone-100 pt-3">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="font-serif-heading text-xl font-semibold text-stone-900">
            Vous souhaitez poser une question ou rencontrer un groupe local ?
          </h3>
          <p className="text-sm text-stone-600 mt-1">
            Notre équipe vous répond avec écoute et confidentialité.
          </p>
        </div>
        <Link
          to="/rencontrer#contact"
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-800 px-5 py-3 text-sm font-medium text-white hover:bg-emerald-900 transition-colors shrink-0"
        >
          Nous contacter
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
};
