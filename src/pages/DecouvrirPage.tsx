import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, HeartHandshake, Scale, Globe } from 'lucide-react';

export const DecouvrirPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-10 sm:py-14 space-y-12">
      <header className="space-y-4">
        <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-900">
          Parcours 1 · Je découvre
        </span>
        <h1 className="font-serif-heading text-3xl sm:text-4xl font-bold text-stone-900">
          Découvrir le bouddhisme de Nichiren
        </h1>
        <p className="text-lg text-stone-600 leading-relaxed">
          Une présentation claire et sans jargon des principes essentiels du bouddhisme de Nichiren,
          tels qu’ils sont pratiqués dans la tradition de la SGI.
        </p>
      </header>

      <div className="space-y-8">
        <section className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 space-y-3">
          <h2 className="font-serif-heading text-2xl font-semibold text-stone-900">
            Qui est Nichiren ?
          </h2>
          <p className="text-stone-700 leading-relaxed">
            Nichiren (1222–1282) est un moine et penseur bouddhiste japonais du XIII<sup>e</sup> siècle.
            Face aux souffrances de son époque — famines, épidémies, conflits —, il a étudié
            l’ensemble des textes bouddhiques pour comprendre comment permettre à chaque personne,
            sans distinction de statut ou de savoir, de révéler sa dignité et sa force intérieure.
          </p>
          <p className="text-stone-700 leading-relaxed">
            Il a identifié le <em>Sûtra du Lotus</em> comme l’enseignement le plus universel, car il affirme
            que chaque être humain possède en lui la nature de bouddha.
          </p>
        </section>

        <section className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 space-y-3">
          <h2 className="font-serif-heading text-2xl font-semibold text-stone-900">
            Que signifie Nam-myoho-renge-kyo ?
          </h2>
          <p className="text-stone-700 leading-relaxed">
            <strong>Nam-myoho-renge-kyo</strong> est la phrase récitée dans cette pratique. On peut la comprendre ainsi :
          </p>
          <ul className="list-disc pl-5 space-y-2 text-stone-700">
            <li>
              <strong>Nam</strong> : consacrer sa vie, s’accorder avec.
            </li>
            <li>
              <strong>Myoho</strong> (la Loi mystique) : la réalité profonde de la vie, à la fois visible et invisible, en constante transformation.
            </li>
            <li>
              <strong>Renge</strong> (la fleur de lotus) : le symbole de la simultanéité de la cause et de l’effet, et de la beauté qui éclot même dans des eaux troubles.
            </li>
            <li>
              <strong>Kyo</strong> (le sûtra) : le fil conducteur, l’enseignement qui relie tous les êtres.
            </li>
          </ul>
        </section>

        <section className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 space-y-3">
          <div className="flex items-center gap-2.5 text-emerald-800">
            <Sparkles className="h-5 w-5" aria-hidden="true" />
            <h2 className="font-serif-heading text-2xl font-semibold text-stone-900">
              L’état de bouddha et la Loi mystique
            </h2>
          </div>
          <p className="text-stone-700 leading-relaxed">
            Dans cette tradition, un « bouddha » n’est pas un dieu extérieur à nous. L’<strong>état de bouddha</strong> désigne
            un potentiel présent en chacun : la capacité de faire preuve de sagesse, de courage, de compassion
            et de vitalité face aux réalités de l’existence.
          </p>
          <p className="text-stone-700 leading-relaxed">
            La « Loi mystique » désigne simplement le rythme fondamental de la vie — ce qui relie notre monde intérieur
            à notre environnement, et qui rend possible le changement à tout moment.
          </p>
        </section>

        <section className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 space-y-3">
          <div className="flex items-center gap-2.5 text-emerald-800">
            <Scale className="h-5 w-5" aria-hidden="true" />
            <h2 className="font-serif-heading text-2xl font-semibold text-stone-900">
              La loi de cause et d’effet, sans culpabilisation
            </h2>
          </div>
          <p className="text-stone-700 leading-relaxed">
            La loi de cause et d’effet signifie que nos pensées, nos paroles et nos actes laissent une empreinte
            et façonnent notre avenir. Ce principe est souvent mal compris : <strong>il ne sert jamais à juger ou à culpabiliser</strong> une personne
            qui traverse une maladie, une perte ou une épreuve.
          </p>
          <p className="text-stone-700 leading-relaxed">
            Au contraire, il est profondément libérateur : quelles que soient les circonstances présentes, nous pouvons
            poser dès aujourd’hui de nouvelles causes — même modestes — pour ouvrir un chemin différent demain.
          </p>
        </section>

        <section className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 space-y-3">
          <div className="flex items-center gap-2.5 text-emerald-800">
            <Globe className="h-5 w-5" aria-hidden="true" />
            <h2 className="font-serif-heading text-2xl font-semibold text-stone-900">
              La SGI et le sens du kosen-rufu
            </h2>
          </div>
          <p className="text-stone-700 leading-relaxed">
            La <strong>Soka Gakkai International (SGI)</strong> est un mouvement bouddhiste laïque présent dans plus de 190 pays et territoires,
            fondé sur les valeurs de paix, de culture et d’éducation.
          </p>
          <p className="text-stone-700 leading-relaxed">
            Le terme <strong>kosen-rufu</strong> désigne l’aspiration à diffuser largement ces principes d’humanisme, de respect
            de la dignité humaine et de dialogue pacifique dans la société, en commençant par notre propre entourage.
          </p>
        </section>

        <section className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 space-y-3">
          <div className="flex items-center gap-2.5 text-emerald-800">
            <HeartHandshake className="h-5 w-5" aria-hidden="true" />
            <h2 className="font-serif-heading text-2xl font-semibold text-stone-900">
              Un regard respectueux envers les autres traditions
            </h2>
          </div>
          <p className="text-stone-700 leading-relaxed">
            Le bouddhisme de Nichiren s’inscrit dans le respect de toutes les traditions spirituelles, philosophiques et laïques.
            Chacun est libre de son cheminement. Découvrir cette pratique ne demande pas de renier son histoire, sa culture ou ses valeurs
            d’ouverture.
          </p>
        </section>
      </div>

      <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="font-serif-heading text-xl font-semibold text-stone-900">
            Envie de voir comment cela se vit concrètement ?
          </h3>
          <p className="text-sm text-stone-600 mt-1">
            Découvrez les premiers pas simples pour essayer la pratique à votre rythme.
          </p>
        </div>
        <Link
          to="/pratiquer"
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-800 px-5 py-3 text-sm font-medium text-white hover:bg-emerald-900 transition-colors shrink-0"
        >
          Je commence
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
};
