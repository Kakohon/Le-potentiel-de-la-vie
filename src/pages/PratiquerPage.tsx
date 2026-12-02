import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp, ExternalLink, ArrowRight, BookOpenCheck, Trash2 } from 'lucide-react';
import { FAQ_ITEMS } from '../data/content';

interface JournalEntry {
  id: string;
  date: string;
  gratitude: string;
  situation: string;
  action: string;
}

export const PratiquerPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<string | null>(FAQ_ITEMS[0].id);
  const [entries, setEntries] = useState<JournalEntry[]>(() => {
    try {
      const saved = localStorage.getItem('potentiel_vie_journal');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [gratitude, setGratitude] = useState('');
  const [situation, setSituation] = useState('');
  const [action, setAction] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem('potentiel_vie_journal', JSON.stringify(entries));
    } catch {
      // ignore storage errors
    }
  }, [entries]);

  const handleAddEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gratitude.trim() && !situation.trim() && !action.trim()) return;
    const newEntry: JournalEntry = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString('fr-FR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
      gratitude: gratitude.trim(),
      situation: situation.trim(),
      action: action.trim(),
    };
    setEntries([newEntry, ...entries]);
    setGratitude('');
    setSituation('');
    setAction('');
  };

  const handleDeleteEntry = (id: string) => {
    setEntries(entries.filter((entry) => entry.id !== id));
  };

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

        {/* Guide du Daimoku */}
        <section id="daimoku" className="scroll-mt-24 rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 space-y-4">
          <h2 className="font-serif-heading text-2xl font-semibold text-stone-900">
            2. Guide du daimoku (Nam-myoho-renge-kyo)
          </h2>
          <p className="text-stone-700 leading-relaxed">
            Le <strong>daimoku</strong> consiste à réciter <em>Nam-myoho-renge-kyo</em> à voix haute, sur un rythme naturel
            et régulier (ni trop lent ni précipité). Commencez par 3 à 5 minutes le matin ou le soir.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="rounded-xl bg-rose-50/60 border border-rose-200/70 p-4">
              <h3 className="font-semibold text-stone-900 text-sm mb-1.5">Ce que ce n’est pas</h3>
              <ul className="list-disc pl-4 space-y-1 text-sm text-stone-700">
                <li>Une formule magique ou une superstition.</li>
                <li>Une prière automatique qui garantit un résultat sans action.</li>
                <li>Une obligation rigide source de culpabilité.</li>
              </ul>
            </div>
            <div className="rounded-xl bg-emerald-50/70 border border-emerald-200/70 p-4">
              <h3 className="font-semibold text-stone-900 text-sm mb-1.5">Ce que cela peut devenir</h3>
              <ul className="list-disc pl-4 space-y-1 text-sm text-stone-700">
                <li>Un moment d’éveil, de courage et de clarté intérieure.</li>
                <li>Une façon de prier sincèrement pour soi et pour autrui.</li>
                <li>Un point d’appui relié à l’étude, au dialogue et à l’action.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Guide du Gongyo */}
        <section id="gongyo" className="scroll-mt-24 rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 space-y-3">
          <h2 className="font-serif-heading text-2xl font-semibold text-stone-900">
            3. Guide progressif du Gongyo
          </h2>
          <p className="text-stone-700 leading-relaxed">
            En plus du daimoku, la pratique quotidienne traditionnelle comprend le <strong>gongyo</strong> : la récitation
            de deux courts extraits du <em>Sûtra du Lotus</em> (les chapitres <em>Hoben</em> et <em>Juryo</em>).
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-stone-700 text-sm sm:text-base">
            <li><strong>Comment commencer :</strong> apprenez progressivement, sans chercher la perfection dès le premier jour.</li>
            <li><strong>Éviter la récitation mécanique :</strong> prenez un instant avant de commencer pour poser votre intention.</li>
            <li><strong>En période de fatigue ou de deuil :</strong> respectez votre énergie ; quelques minutes de daimoku sincère suffisent.</li>
          </ul>
          <p className="text-sm text-stone-600 pt-1">
            Pour les textes liturgiques exacts et leur prononciation, référez-vous toujours aux supports officiels de la SGI :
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
            4. L’espace de pratique, les réunions et la régularité
          </h2>
          <p className="text-stone-700 leading-relaxed">
            Chez soi, un endroit propre et calme suffit. Il est aussi très aidant de participer de temps en temps
            à une <strong>réunion de discussion</strong> locale ou en ligne. Et si vous manquez un jour, reprenez
            simplement le lendemain, sans vous reprocher quoi que ce soit.
          </p>
        </section>
      </div>

      {/* Journal de pratique personnel */}
      <section id="journal" className="scroll-mt-24 rounded-2xl border border-emerald-200 bg-white p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-2.5">
          <BookOpenCheck className="h-6 w-6 text-emerald-700" aria-hidden="true" />
          <div>
            <h2 className="font-serif-heading text-2xl font-semibold text-stone-900">
              Mon journal de pratique personnel
            </h2>
            <p className="text-xs sm:text-sm text-stone-500">
              Vos notes restent uniquement sur votre appareil (stockage local du navigateur).
            </p>
          </div>
        </div>

        <form onSubmit={handleAddEntry} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="j-gratitude" className="block text-sm font-medium text-stone-800 mb-1">
                Gratitude du jour
              </label>
              <input
                id="j-gratitude"
                type="text"
                value={gratitude}
                onChange={(e) => setGratitude(e.target.value)}
                placeholder="Ex. : Un échange chaleureux avec un ami"
                className="w-full rounded-xl border border-stone-300 px-3.5 py-2 text-sm text-stone-900 focus:border-emerald-700 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="j-situation" className="block text-sm font-medium text-stone-800 mb-1">
                Situation ou état de vie observé
              </label>
              <input
                id="j-situation"
                type="text"
                value={situation}
                onChange={(e) => setSituation(e.target.value)}
                placeholder="Ex. : Un peu d’inquiétude avant un examen"
                className="w-full rounded-xl border border-stone-300 px-3.5 py-2 text-sm text-stone-900 focus:border-emerald-700 focus:outline-none"
              />
            </div>
          </div>
          <div>
            <label htmlFor="j-action" className="block text-sm font-medium text-stone-800 mb-1">
              Action concrète ou progrès constaté
            </label>
            <input
              id="j-action"
              type="text"
              value={action}
              onChange={(e) => setAction(e.target.value)}
              placeholder="Ex. : 10 min de daimoku ce matin, puis révision calme"
              className="w-full rounded-xl border border-stone-300 px-3.5 py-2 text-sm text-stone-900 focus:border-emerald-700 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="rounded-xl bg-emerald-800 px-4 py-2.5 text-sm font-medium text-white hover:bg-emerald-900 transition-colors"
          >
            Enregistrer dans mon journal
          </button>
        </form>

        {entries.length > 0 && (
          <div className="space-y-3 pt-4 border-t border-stone-100">
            <h3 className="text-sm font-semibold text-stone-800">Mes notes récentes</h3>
            {entries.map((entry) => (
              <div
                key={entry.id}
                className="rounded-xl border border-stone-200 bg-[#FAF8F5] p-4 flex items-start justify-between gap-4"
              >
                <div className="space-y-1 text-sm">
                  <p className="text-xs font-medium text-emerald-800">{entry.date}</p>
                  {entry.gratitude && <p><strong>Gratitude :</strong> {entry.gratitude}</p>}
                  {entry.situation && <p><strong>Situation :</strong> {entry.situation}</p>}
                  {entry.action && <p><strong>Action :</strong> {entry.action}</p>}
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteEntry(entry.id)}
                  className="text-stone-400 hover:text-rose-700 p-1"
                  aria-label="Supprimer cette note"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* FAQ Section */}
      <section id="faq" className="space-y-6 pt-4 scroll-mt-24">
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
